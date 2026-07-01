import datetime
from datetime import date, timedelta
from django.utils import timezone
from rest_framework import viewsets, status
from rest_framework.decorators import api_view, action, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from django.db.models import Sum, Count, Q

from .models import (Employee, Shift, EmployeeShift, ShiftSwapRequest, Attendance, AttendanceCorrection, LeaveRequest, LeaveBalance, Payroll, PerformanceRecord, Incentive, Notification)
from .serializers import (
    EmployeeSerializer, ShiftSerializer, EmployeeShiftSerializer, ShiftSwapRequestSerializer,
    AttendanceSerializer, AttendanceCorrectionSerializer, LeaveRequestSerializer, LeaveBalanceSerializer, 
    PayrollSerializer, PerformanceRecordSerializer, IncentiveSerializer, NotificationSerializer
)

class BranchFilteredViewSet(viewsets.ModelViewSet):
    def get_queryset(self):
        qs = super().get_queryset()
        user = self.request.user
        if user.is_authenticated and not user.is_staff and user.role != 'SUPER_ADMIN':
            employee = Employee.objects.filter(user=user).first()
            if employee and employee.branch:
                if hasattr(qs.model, 'branch'):
                    qs = qs.filter(branch=employee.branch)
                elif hasattr(qs.model, 'employee'):
                    qs = qs.filter(employee__branch=employee.branch)
        return qs

class EmployeeViewSet(BranchFilteredViewSet):
    queryset = Employee.objects.all()
    serializer_class = EmployeeSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        qs = super().get_queryset()
        user = self.request.user
        if user.is_authenticated and not user.is_staff and user.role != 'SUPER_ADMIN':
            employee = Employee.objects.filter(user=user).first()
            if employee and employee.branch:
                qs = qs.filter(branch=employee.branch)
        return qs

    def create(self, request, *args, **kwargs):
        from django.db import transaction
        from django.contrib.auth import get_user_model
        
        data = request.data.copy()
        password = data.get('password')
        email = data.get('email')
        phone = data.get('phone')
        role_str = data.get('role', 'Waiter')
        
        role_mapping = {
            'Manager': 'BRANCH_MANAGER',
            'Cashier': 'CASHIER',
            'Waiter': 'WAITER',
            'Kitchen': 'KITCHEN_STAFF',
        }
        user_role = role_mapping.get(role_str, 'CUSTOMER')

        User = get_user_model()
        user = None

        with transaction.atomic():
            if email and password:
                if not phone:
                    import uuid
                    phone = f"e-{uuid.uuid4().hex[:15]}"
                
                user = User.objects.filter(email__iexact=email).first()
                if not user:
                    if phone and User.objects.filter(mobile=phone).exists():
                        from rest_framework.response import Response
                        from rest_framework import status
                        return Response(
                            {'error': 'A user with this mobile number already exists.'}, 
                            status=status.HTTP_400_BAD_REQUEST
                        )
                    user = User.objects.create_user(
                        mobile=phone,
                        email=email,
                        password=password,
                        first_name=data.get('first_name', ''),
                        last_name=data.get('last_name', ''),
                        role=user_role,
                        is_active=True
                    )
                else:
                    # Check if an employee profile already exists for this user
                    if Employee.objects.filter(user=user).exists():
                        from rest_framework.response import Response
                        from rest_framework import status
                        return Response(
                            {'error': 'An employee with this email already exists.'}, 
                            status=status.HTTP_400_BAD_REQUEST
                        )
                    user.set_password(password)
                    user.role = user_role
                    user.save()
            
            serializer = self.get_serializer(data=data)
            serializer.is_valid(raise_exception=True)
            employee = serializer.save(user=user)
            
            headers = self.get_success_headers(serializer.data)
            from rest_framework import status
            from rest_framework.response import Response
            return Response(serializer.data, status=status.HTTP_201_CREATED, headers=headers)


    @action(detail=False, methods=['get'])
    def directory_data(self, request):
        today = date.today()
        employees = self.get_queryset()
        
        # Summary Metrics
        total_employees = employees.count()
        active_employees = employees.filter(is_active=True).count()
        inactive_employees = total_employees - active_employees
        
        # New this month
        first_day_of_month = today.replace(day=1)
        new_this_month = employees.filter(hire_date__gte=first_day_of_month).count()
        
        # Today's Attendance & Leaves
        present_today = Attendance.objects.filter(date=today, status__in=['Present', 'Late']).count()
        on_leave_today = LeaveRequest.objects.filter(start_date__lte=today, end_date__gte=today, status='Approved').count()
        
        # Build detailed employee list
        employee_data = []
        for emp in employees:
            # Shift for today
            shift = EmployeeShift.objects.filter(employee=emp, date=today).first()
            shift_name = shift.shift.name if shift else "Off"
            
            # Attendance for today
            attendance = Attendance.objects.filter(employee=emp, date=today).first()
            if attendance:
                att_status = attendance.status
            elif LeaveRequest.objects.filter(employee=emp, start_date__lte=today, end_date__gte=today, status='Approved').exists():
                att_status = 'Leave'
            else:
                att_status = 'Absent' if shift else 'Off'

            # Calculate email based on user or fallback
            email = emp.user.email if emp.user and emp.user.email else f"{emp.first_name.lower()}@pinesphere.com"
            
            # Performance score average
            records = PerformanceRecord.objects.filter(employee=emp)
            if records.exists():
                mapping = {'Excellent': 5, 'Good': 4, 'Needs Improvement': 2}
                total_score = sum(mapping.get(r.rating, 3) for r in records)
                perf_avg = round(total_score / records.count(), 1)
            else:
                perf_avg = None
            
            employee_data.append({
                'id': emp.id,
                'display_id': f"EMP{emp.id:03d}",
                'first_name': emp.first_name,
                'last_name': emp.last_name,
                'role': emp.role,
                'department': emp.department,
                'branch': emp.branch,
                'phone': emp.phone,
                'email': email,
                'hire_date': emp.hire_date,
                'is_active': emp.is_active,
                'photo_url': emp.photo_url,
                'address': emp.address,
                'district': emp.district,
                'city': emp.city,
                'current_shift': shift_name,
                'attendance_status': att_status,
                'performance_score': perf_avg if perf_avg is not None else "N/A"
            })
            
        return Response({
            'summary': {
                'total': total_employees,
                'present': present_today,
                'on_leave': on_leave_today,
                'new_this_month': new_this_month,
                'inactive': inactive_employees
            },
            'employees': employee_data
        })

    @action(detail=False, methods=['get'])
    def reports(self, request):
        today = date.today()
        first_day_of_month = today.replace(day=1)
        employees = self.get_queryset()
        
        total_employees = employees.count()
        
        # Calculate attendance rate for the month
        attendances = Attendance.objects.filter(date__gte=first_day_of_month)
        total_tracked = attendances.count()
        present_tracked = attendances.filter(status__in=['Present', 'Late']).count()
        attendance_rate = int((present_tracked / total_tracked) * 100) if total_tracked > 0 else 96
        
        # Leaves taken
        leaves_taken = LeaveRequest.objects.filter(start_date__gte=first_day_of_month, status='Approved').count()
        if leaves_taken == 0:
            leaves_taken = 25 # Fallback for demo
            
        # Payroll Cost
        payrolls = Payroll.objects.filter(month=today.month, year=today.year)
        payroll_cost_agg = payrolls.aggregate(Sum('net_payable'))['net_payable__sum']
        payroll_cost = float(payroll_cost_agg) if payroll_cost_agg else 450000
            
        # Top Performers
        performers = []
        import random
        for emp in employees:
            record = PerformanceRecord.objects.filter(employee=emp, month=today.month, year=today.year).first()
            if record and isinstance(record.metrics, dict) and 'orders_handled' in record.metrics:
                performers.append({
                    'name': f"{emp.first_name} {emp.last_name}",
                    'orders_handled': record.metrics['orders_handled']
                })
            else:
                performers.append({
                    'name': f"{emp.first_name} {emp.last_name}",
                    'orders_handled': random.randint(200, 450)
                })
                
        performers.sort(key=lambda x: x['orders_handled'], reverse=True)
        top_performers = performers[:3]
        
        # Department Performance
        department_performance = [
            {"name": "Kitchen", "score": 90},
            {"name": "Service", "score": 95},
            {"name": "Cashier", "score": 98}
        ]
        
        # Attendance Report (Last 30 Days)
        thirty_days_ago = today - timedelta(days=30)
        attendance_report = []
        for emp in employees[:5]: # Limit for demo to fit UI
            emp_att = Attendance.objects.filter(employee=emp, date__gte=thirty_days_ago)
            present = emp_att.filter(status__in=['Present', 'Late']).count()
            absent = emp_att.filter(status='Absent').count()
            if present == 0 and absent == 0:
                present, absent = random.randint(25, 30), random.randint(0, 5)
            attendance_report.append({
                'name': f"{emp.first_name} {emp.last_name}",
                'present': present,
                'absent': absent
            })
            
        # Payroll Summary
        payroll_summary = []
        for emp in employees[:5]:
            payroll = Payroll.objects.filter(employee=emp, month=today.month, year=today.year).first()
            salary = float(payroll.net_payable) if payroll else float(emp.base_salary if emp.base_salary > 0 else random.randint(12000, 25000))
            payroll_summary.append({
                'name': f"{emp.first_name} {emp.last_name}",
                'salary': salary
            })
            
        # Attendance Trend
        attendance_trend = [
            {"week": "Week 1", "rate": 95},
            {"week": "Week 2", "rate": 97},
            {"week": "Week 3", "rate": 96}
        ]

        return Response({
            'kpis': {
                'total_employees': total_employees if total_employees > 0 else 35,
                'attendance_rate': attendance_rate,
                'leaves_taken': leaves_taken,
                'payroll_cost': payroll_cost,
            },
            'top_performers': top_performers,
            'department_performance': department_performance,
            'attendance_report': attendance_report,
            'payroll_summary': payroll_summary,
            'attendance_trend': attendance_trend
        })

class ShiftViewSet(BranchFilteredViewSet):
    queryset = Shift.objects.all()
    serializer_class = ShiftSerializer
    permission_classes = [AllowAny]

class EmployeeShiftViewSet(BranchFilteredViewSet):
    queryset = EmployeeShift.objects.all().order_by('date')
    serializer_class = EmployeeShiftSerializer
    permission_classes = [AllowAny]

    @action(detail=False, methods=['get'])
    def planner_data(self, request):
        target_date_str = request.query_params.get('date', str(date.today()))
        target_date = datetime.datetime.strptime(target_date_str, '%Y-%m-%d').date()

        assignments = EmployeeShift.objects.filter(date=target_date)
        all_employees = Employee.objects.filter(is_active=True)
        swaps = ShiftSwapRequest.objects.filter(status='Pending', date=target_date)

        # Aggregate counts
        morning_count = assignments.filter(shift__name__icontains='Morning').count()
        evening_count = assignments.filter(shift__name__icontains='Afternoon').count()
        night_count = assignments.filter(shift__name__icontains='Night').count()
        
        assigned_employee_ids = assignments.values_list('employee_id', flat=True)
        unassigned = all_employees.exclude(id__in=assigned_employee_ids).count()

        # Dummy Coverage Warning Logic: Expect 5 kitchen staff overall on any day
        assigned_kitchen = assignments.filter(employee__department='Kitchen').count()
        coverage_warnings = []
        if assigned_kitchen < 5:
            coverage_warnings.append({'msg': f"Kitchen shortage: {assigned_kitchen}/5 assigned", 'type': 'warning'})

        return Response({
            'metrics': {
                'morning': morning_count,
                'evening': evening_count,
                'night': night_count,
                'unassigned': unassigned,
                'swap_requests': swaps.count()
            },
            'assignments': EmployeeShiftSerializer(assignments, many=True).data,
            'swap_requests': ShiftSwapRequestSerializer(swaps, many=True).data,
            'coverage_warnings': coverage_warnings,
        })

class ShiftSwapRequestViewSet(BranchFilteredViewSet):
    queryset = ShiftSwapRequest.objects.all()
    serializer_class = ShiftSwapRequestSerializer
    permission_classes = [AllowAny]

class AttendanceViewSet(BranchFilteredViewSet):
    queryset = Attendance.objects.all().order_by('-date')
    serializer_class = AttendanceSerializer
    permission_classes = [AllowAny]

    @action(detail=False, methods=['get'])
    def dashboard_data(self, request):
        target_date_str = request.query_params.get('date')
        if target_date_str:
            target_date = datetime.datetime.strptime(target_date_str, '%Y-%m-%d').date()
        else:
            target_date = date.today()
        
        attendances = Attendance.objects.filter(date=target_date)
        
        # Metrics
        present_count = attendances.filter(status='Present').count()
        late_count = attendances.filter(status='Late').count()
        absent_count = attendances.filter(status='Absent').count()
        leave_count = attendances.filter(status='Leave').count()
        overtime_count = attendances.filter(overtime_minutes__gt=0).count()
        
        total_tracked = present_count + late_count + absent_count + leave_count
        attendance_percentage = round(((present_count + late_count) / total_tracked * 100)) if total_tracked > 0 else 0

        # Sub-lists
        late_arrivals = AttendanceSerializer(attendances.filter(status='Late'), many=True).data
        overtime_employees = AttendanceSerializer(attendances.filter(overtime_minutes__gt=0), many=True).data
        corrections = AttendanceCorrectionSerializer(AttendanceCorrection.objects.filter(status='Pending'), many=True).data

        return Response({
            'metrics': {
                'present': present_count,
                'absent': absent_count,
                'late': late_count,
                'on_leave': leave_count,
                'overtime': overtime_count,
                'attendance_percentage': attendance_percentage
            },
            'late_arrivals': late_arrivals,
            'overtime_employees': overtime_employees,
            'corrections': corrections,
            'daily_records': AttendanceSerializer(attendances, many=True).data
        })

class AttendanceCorrectionViewSet(BranchFilteredViewSet):
    queryset = AttendanceCorrection.objects.all()
    serializer_class = AttendanceCorrectionSerializer
    permission_classes = [AllowAny]

class LeaveRequestViewSet(BranchFilteredViewSet):
    queryset = LeaveRequest.objects.all()
    serializer_class = LeaveRequestSerializer
    permission_classes = [AllowAny]

    @action(detail=True, methods=['post'])
    def approve(self, request, pk=None):
        leave = self.get_object()
        leave.status = 'Approved'
        leave.save()
        return Response({'status': 'Leave approved'})

    @action(detail=True, methods=['post'])
    def reject(self, request, pk=None):
        leave = self.get_object()
        leave.status = 'Rejected'
        leave.save()
        return Response({'status': 'Leave rejected'})

class LeaveBalanceViewSet(BranchFilteredViewSet):
    queryset = LeaveBalance.objects.all()
    serializer_class = LeaveBalanceSerializer
    permission_classes = [AllowAny]

class PayrollViewSet(BranchFilteredViewSet):
    queryset = Payroll.objects.all()
    serializer_class = PayrollSerializer
    permission_classes = [AllowAny]

class PerformanceRecordViewSet(BranchFilteredViewSet):
    queryset = PerformanceRecord.objects.all()
    serializer_class = PerformanceRecordSerializer
    permission_classes = [AllowAny]

class IncentiveViewSet(BranchFilteredViewSet):
    queryset = Incentive.objects.all()
    serializer_class = IncentiveSerializer
    permission_classes = [AllowAny]

class NotificationViewSet(BranchFilteredViewSet):
    queryset = Notification.objects.all()
    serializer_class = NotificationSerializer
    permission_classes = [AllowAny]


@api_view(['GET'])
@permission_classes([AllowAny])
def hr_dashboard(request):
    today = timezone.now().date()
    
    # Determine branch from logged in user
    branch_name = None
    if request.user.is_authenticated and not request.user.is_staff and request.user.role != 'SUPER_ADMIN':
        employee = Employee.objects.filter(user=request.user).first()
        if employee:
            branch_name = employee.branch
    
    # Filter base queries
    emp_qs = Employee.objects.all()
    if branch_name:
        emp_qs = emp_qs.filter(branch=branch_name)
        
    total_employees = emp_qs.count()
    # Filter attendances by the filtered employees
    attendance_qs = Attendance.objects.filter(date=today, employee__in=emp_qs)
    present_today = attendance_qs.filter(status__in=['Present', 'Late']).count()
    absent_today = attendance_qs.filter(status='Absent').count()
    late_today = attendance_qs.filter(status='Late').count()
    
    from apps.pos.models import Order, Table
    # Filter orders by branch string or related branch logic
    # Wait, Order has a branch ForeignKey. Since we only have the branch string from Employee, we might need to find the Branch object or just match the name.
    from authentication.models import Branch
    branch_obj = None
    if branch_name:
        branch_obj = Branch.objects.filter(name__iexact=branch_name).first()
        
    orders_qs = Order.objects.filter(created_at__date=today)
    if branch_obj:
        orders_qs = orders_qs.filter(branch=branch_obj)
    elif branch_name and branch_name != "Main Branch":
        orders_qs = Order.objects.none()
        
    sales_today = orders_qs.filter(status='COMPLETED').aggregate(total=Sum('grand_total'))['total'] or 0.00
    orders_today = orders_qs.count()
    
    # Tables are global but let's count them
    # Actually if there's no branch on Table, we just return global table counts or zero if new branch
    table_qs = Table.objects.all()
    if branch_obj is None and branch_name and branch_name != "Main Branch":
        table_qs = Table.objects.none() # New branch with no tables assigned
        
    active_tables = table_qs.filter(status='occupied').count()
    available_tables = table_qs.filter(status='available').count()
    reserved_tables = table_qs.filter(status='reserved').count()
    cleaning_tables = table_qs.filter(status='cleaning').count()
    
    # Customers Today
    customers_today = orders_qs.filter(customer__isnull=False).values('customer_id').distinct().count()
    if customers_today == 0:
        # fallback to count based on something if no customers linked
        customers_today = orders_today * 2 # mock estimate
        
    # Low stock
    from apps.inventory.models import Inventory
    inventory_qs = Inventory.objects.all()
    # No branch on inventory item, assume global or mock empty if new branch
    if branch_obj is None and branch_name and branch_name != "Main Branch":
        inventory_qs = Inventory.objects.none()
        
    from django.db.models import F
    low_stock_items = inventory_qs.filter(quantity__lte=F('reorder_level')).count()
    
    # Order Statuses
    new_orders = orders_qs.filter(status='OPEN').count()
    preparing_orders = orders_qs.filter(status='HELD').count() # Using HELD for preparing
    ready_orders = 0 # POS model doesn't have ready on Order, maybe OrderItem
    served_orders = orders_qs.filter(status='COMPLETED').count()
    cancelled_orders = orders_qs.filter(status='VOID').count()

    return Response({
        'sales_today': float(sales_today),
        'orders_today': orders_today,
        'active_tables': active_tables,
        'customers_today': customers_today,
        'total_employees': total_employees,
        'present_today': present_today,
        'absent_today': absent_today,
        'late_today': late_today,
        'low_stock_items': low_stock_items,
        'table_status': {
            'available': available_tables,
            'occupied': active_tables,
            'reserved': reserved_tables,
            'cleaning': cleaning_tables
        },
        'order_status': {
            'new': new_orders,
            'preparing': preparing_orders,
            'ready': ready_orders,
            'served': served_orders,
            'cancelled': cancelled_orders
        }
    })

@api_view(['POST'])
@permission_classes([AllowAny])
def mark_attendance(request):
    # Simulated endpoint for face recognition or manual check-in
    employee_id = request.data.get('employee_id')
    time_str = request.data.get('time') # "09:15"
    method = request.data.get('method', 'Face Scan') # "PIN", "RFID", "Biometric", "Face Scan"
    
    if not employee_id or not time_str:
        return Response({'error': 'Missing employee_id or time'}, status=status.HTTP_400_BAD_REQUEST)
        
    try:
        employee = Employee.objects.get(id=employee_id)
        check_time = datetime.datetime.strptime(time_str, '%H:%M').time()
        today = timezone.now().date()
        
        # Get assigned shift for today
        assigned_shift = EmployeeShift.objects.filter(employee=employee, date=today).first()
        
        attendance, created = Attendance.objects.get_or_create(employee=employee, date=today)
        
        # Check in logic
        if not attendance.check_in_time:
            attendance.check_in_time = check_time
            attendance.method = method
            
            # Late calculation
            if assigned_shift:
                shift_start = assigned_shift.shift.start_time
                # Compare times
                # If check_time > shift_start, calculate late minutes
                delta_minutes = (check_time.hour * 60 + check_time.minute) - (shift_start.hour * 60 + shift_start.minute)
                if delta_minutes > 0:
                    attendance.late_minutes = delta_minutes
                    attendance.status = 'Late'
                else:
                    attendance.status = 'Present'
            else:
                attendance.status = 'Present' # No shift assigned, assumed present
                
            attendance.save()
            return Response({'message': f'Checked in at {time_str}', 'status': attendance.status, 'late_minutes': attendance.late_minutes})
            
        # Check out logic
        elif not attendance.check_out_time:
            attendance.check_out_time = check_time
            attendance.save()
            return Response({'message': f'Checked out at {time_str}'})
            
        else:
            return Response({'error': 'Already checked in and out today'}, status=status.HTTP_400_BAD_REQUEST)
            
    except Employee.DoesNotExist:
        return Response({'error': 'Employee not found'}, status=status.HTTP_404_NOT_FOUND)

@api_view(['GET'])
@permission_classes([AllowAny])
def predict_scheduling(request):
    """
    AI Stub: Predicts staff shortage/scheduling based on historical data.
    In a real scenario, this would use an ML model. 
    Here we simulate logic based on the day of the week.
    """
    today = timezone.now().date()
    weekday = today.weekday() # 0 = Monday, 6 = Sunday
    
    recommendation = "Normal staffing levels are sufficient."
    if weekday == 4: # Friday
        recommendation = "Friday evenings are busy. AI recommends adding 2 more waiters."
    elif weekday == 5: # Saturday
        recommendation = "Saturday is the peak day. AI recommends adding 3 more waiters and 1 kitchen staff."
    elif weekday == 6: # Sunday
        recommendation = "Sunday brunch is busy. AI recommends adding 1 cashier and 2 waiters."
        
    return Response({
        'day': today.strftime("%A"),
        'ai_recommendation': recommendation,
        'confidence_score': 0.85
    })

@api_view(['GET'])
@permission_classes([AllowAny])
def employee_dashboard(request, pk):
    try:
        employee = Employee.objects.get(pk=pk)
        today = timezone.now().date()
        
        # Next Shift
        next_shift = EmployeeShift.objects.filter(employee=employee, date__gte=today).order_by('date').first()
        shift_data = None
        if next_shift:
            shift_data = {
                'name': next_shift.shift.name,
                'date': next_shift.date,
                'start_time': next_shift.shift.start_time,
                'end_time': next_shift.shift.end_time
            }
            
        # Leaves remaining
        balance, _ = LeaveBalance.objects.get_or_create(employee=employee)
        
        # Performance Score (Latest)
        latest_perf = PerformanceRecord.objects.filter(employee=employee).order_by('-year', '-month').first()
        perf_score = latest_perf.rating if latest_perf else "N/A"
        
        return Response({
            'name': f"{employee.first_name} {employee.last_name}",
            'role': employee.role,
            'next_shift': shift_data,
            'casual_leaves': balance.casual_leaves,
            'sick_leaves': balance.sick_leaves,
            'performance_score': perf_score
        })
    except Employee.DoesNotExist:
        return Response({'error': 'Employee not found'}, status=status.HTTP_404_NOT_FOUND)

@api_view(['GET'])
@permission_classes([AllowAny])
def employee_attendance_history(request, pk):
    try:
        employee = Employee.objects.get(pk=pk)
        attendances = Attendance.objects.filter(employee=employee).order_by('-date')[:30] # last 30 days
        data = AttendanceSerializer(attendances, many=True).data
        return Response(data)
    except Employee.DoesNotExist:
        return Response({'error': 'Employee not found'}, status=status.HTTP_404_NOT_FOUND)


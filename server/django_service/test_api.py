from apps.hr.models import Employee, Attendance, LeaveRequest, EmployeeShift, PerformanceRecord
from datetime import date
today = date.today()
employees = Employee.objects.all()

total_employees = employees.count()
active_employees = employees.filter(is_active=True).count()
inactive_employees = total_employees - active_employees

first_day_of_month = today.replace(day=1)
new_this_month = employees.filter(hire_date__gte=first_day_of_month).count()

present_today = Attendance.objects.filter(date=today, status__in=['Present', 'Late']).count()
on_leave_today = LeaveRequest.objects.filter(start_date__lte=today, end_date__gte=today, status='Approved').count()

employee_data = []
for emp in employees:
    shift = EmployeeShift.objects.filter(employee=emp, date=today).first()
    shift_name = shift.shift.name if shift else "Off"
    
    attendance = Attendance.objects.filter(employee=emp, date=today).first()
    if attendance:
        att_status = attendance.status
    elif LeaveRequest.objects.filter(employee=emp, start_date__lte=today, end_date__gte=today, status='Approved').exists():
        att_status = 'Leave'
    else:
        att_status = 'Absent' if shift else 'Off'

    # This could throw an exception if emp.user is missing but used in a certain way?
    try:
        email = emp.user.email if emp.user and emp.user.email else f"{emp.first_name.lower()}@pinesphere.com"
    except Exception as e:
        print(f"Error getting email: {e}")
        email = "error"
    
    records = PerformanceRecord.objects.filter(employee=emp)
    if records.exists():
        mapping = {'Excellent': 5, 'Good': 4, 'Needs Improvement': 2}
        total_score = sum(mapping.get(r.rating, 3) for r in records)
        perf_avg = round(total_score / records.count(), 1)
    else:
        perf_avg = None
    
    employee_data.append({
        'id': emp.id,
        'email': email,
    })

print("Success. Data size:", len(employee_data))

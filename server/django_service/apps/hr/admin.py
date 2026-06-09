from django.contrib import admin
from .models import (
    Employee,
    Shift,
    EmployeeShift,
    ShiftSwapRequest,
    Attendance,
    AttendanceCorrection,
    LeaveRequest,
    LeaveBalance,
    Payroll,
    PerformanceRecord,
    Incentive,
    Notification,
)

@admin.register(Employee)
class EmployeeAdmin(admin.ModelAdmin):
    list_display = ('first_name', 'last_name', 'role', 'department', 'branch', 'is_active')
    search_fields = ('first_name', 'last_name', 'role', 'phone')
    list_filter = ('role', 'department', 'branch', 'is_active')

@admin.register(Shift)
class ShiftAdmin(admin.ModelAdmin):
    list_display = ('name', 'start_time', 'end_time')

@admin.register(EmployeeShift)
class EmployeeShiftAdmin(admin.ModelAdmin):
    list_display = ('employee', 'shift', 'date')
    list_filter = ('date', 'shift')

@admin.register(ShiftSwapRequest)
class ShiftSwapRequestAdmin(admin.ModelAdmin):
    list_display = ('employee', 'current_shift', 'requested_shift', 'date', 'status')
    list_filter = ('status', 'date')

@admin.register(Attendance)
class AttendanceAdmin(admin.ModelAdmin):
    list_display = ('employee', 'date', 'check_in_time', 'check_out_time', 'status')
    list_filter = ('status', 'date', 'method')

@admin.register(AttendanceCorrection)
class AttendanceCorrectionAdmin(admin.ModelAdmin):
    list_display = ('employee', 'date', 'status')
    list_filter = ('status', 'date')

@admin.register(LeaveRequest)
class LeaveRequestAdmin(admin.ModelAdmin):
    list_display = ('employee', 'leave_type', 'start_date', 'end_date', 'status')
    list_filter = ('status', 'leave_type')

@admin.register(LeaveBalance)
class LeaveBalanceAdmin(admin.ModelAdmin):
    list_display = ('employee', 'casual_leaves', 'sick_leaves', 'paid_leaves')

@admin.register(Payroll)
class PayrollAdmin(admin.ModelAdmin):
    list_display = ('employee', 'month', 'year', 'net_payable', 'status')
    list_filter = ('status', 'month', 'year')

@admin.register(PerformanceRecord)
class PerformanceRecordAdmin(admin.ModelAdmin):
    list_display = ('employee', 'month', 'year', 'rating')
    list_filter = ('rating', 'month', 'year')

@admin.register(Incentive)
class IncentiveAdmin(admin.ModelAdmin):
    list_display = ('employee', 'type', 'amount', 'date_awarded')
    list_filter = ('type', 'date_awarded')

@admin.register(Notification)
class NotificationAdmin(admin.ModelAdmin):
    list_display = ('type', 'employee', 'is_read', 'created_at')
    list_filter = ('type', 'is_read')

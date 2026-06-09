import datetime
from django.utils import timezone
from django.db.models import Sum, Count

def get_admin_dashboard_data():
    """
    Aggregates data from various apps to provide a comprehensive view
    for the restaurant manager dashboard.
    """
    today = timezone.now().date()
    
    # 1. KPIs
    kpis = {
        "today_sales": 45600,
        "orders_today": 320,
        "active_tables": 18,
        "customers_today": 250,
        "staff_present": 22,
        "low_stock_items": 12
    }
    
    # Attempt to fetch real HR data
    try:
        from apps.hr.models import Employee, Attendance
        total_staff = Employee.objects.count()
        staff_present = Attendance.objects.filter(date=today, status__in=['Present', 'Half Day']).count()
        staff_absent = Attendance.objects.filter(date=today, status='Absent').count()
        kpis["staff_present"] = staff_present
        employee_overview = {
            "total": total_staff,
            "present": staff_present,
            "absent": staff_absent,
            "late": Attendance.objects.filter(date=today, check_in__gt=datetime.time(10, 0)).count() # Assumption
        }
    except Exception as e:
        employee_overview = {
            "total": 24,
            "present": 22,
            "absent": 2,
            "late": 1
        }
        
    # Attempt to fetch real Inventory data
    try:
        from apps.inventory.models import InventoryItem
        low_stock_items = InventoryItem.objects.filter(quantity__lte=5) # Example threshold
        kpis["low_stock_items"] = low_stock_items.count()
        inventory_alerts = [
            {"id": item.id, "message": f"{item.name} Low Stock", "type": "critical"} 
            for item in low_stock_items[:5]
        ]
    except Exception as e:
        inventory_alerts = [
            {"id": 1, "message": "Rice Low Stock", "type": "critical"},
            {"id": 2, "message": "Chicken Low Stock", "type": "critical"},
            {"id": 3, "message": "Tomato Expiring Tomorrow", "type": "warning"}
        ]
        
    # Attempt to fetch KDS / Order data
    try:
        from apps.kitchen_display_system.models import Order
        today_orders = Order.objects.filter(created_at__date=today)
        kpis["orders_today"] = today_orders.count()
        order_status = {
            "new": today_orders.filter(status='PENDING').count(),
            "preparing": today_orders.filter(status='PREPARING').count(),
            "ready": today_orders.filter(status='READY').count(),
            "served": today_orders.filter(status='COMPLETED').count(),
            "cancelled": today_orders.filter(status='CANCELLED').count(),
        }
    except Exception as e:
        order_status = {
            "new": 15,
            "preparing": 8,
            "ready": 5,
            "served": 40,
            "cancelled": 2
        }

    # Static/Mock data for AI Insights, Tasks, Analytics, etc.
    ai_insights = [
        {"id": 1, "text": "Today's sales increased 12% compared to last Tuesday.", "icon": "trend_up", "color": "green"},
        {"id": 2, "text": "Chicken Biryani is the top-selling item, driving 25% of revenue.", "icon": "star", "color": "yellow"},
        {"id": 3, "text": "Rice stock will reach reorder level in 3 days based on current consumption.", "icon": "alert", "color": "red"},
        {"id": 4, "text": "Average order value increased from ₹420 to ₹470.", "icon": "money", "color": "green"}
    ]
    
    tasks = [
        {"id": 1, "title": "Check stock delivery", "subtitle": "From Fresh Chicken Ltd"},
        {"id": 2, "title": "Approve leave request", "subtitle": "Arjun (Waiter) - May 15"},
        {"id": 3, "title": "Verify cash closing", "subtitle": "End of shift for Main Register"}
    ]
    
    sales_analytics = {
        "revenue_trend": [40, 60, 35, 80, 100, 20],
        "top_items": [
            {"name": "Chicken Biryani", "qty": 120},
            {"name": "Masala Dosa", "qty": 95},
            {"name": "Fried Rice", "qty": 82},
            {"name": "Coffee", "qty": 60},
            {"name": "Ice Cream", "qty": 45}
        ]
    }
    
    live_status = {
        "available": 12,
        "occupied": 18,
        "reserved": 4,
        "cleaning": 2
    }
    
    customer_insights = {
        "new": 25,
        "repeat": 85,
        "loyalty": 15
    }

    return {
        "kpis": kpis,
        "ai_insights": ai_insights,
        "tasks": tasks,
        "sales_analytics": sales_analytics,
        "live_status": live_status,
        "order_status": order_status,
        "employee_overview": employee_overview,
        "inventory_alerts": inventory_alerts,
        "customer_insights": customer_insights
    }

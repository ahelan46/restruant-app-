from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from .models import Table, Reservation, CustomerFeedback
from .serializers import CustomerFeedbackSerializer
from rest_framework import viewsets
from apps.orders.models import Order, OrderItem
from django.utils import timezone
from datetime import timedelta

class OperationsDashboardView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        today = timezone.now().date()
        
        # 1. Table Status
        tables = Table.objects.all()
        table_data = []
        counts = {'available': 0, 'occupied': 0, 'reserved': 0, 'cleaning': 0}
        for t in tables:
            counts[t.status] += 1
            table_data.append({
                'id': t.id,
                'table_number': t.table_number,
                'status': t.status.upper(),
                'capacity': t.capacity
            })

        # 2. Live Orders (Pending, Preparing, Ready)
        active_orders = Order.objects.filter(status__in=['pending', 'preparing', 'ready'])
        order_data = []
        for o in active_orders:
            order_data.append({
                'id': o.order_number,
                'table': o.notes if o.notes else "Takeaway", # Simple workaround
                'customer': o.customer_name,
                'amount': f"₹{o.total_amount}",
                'status': o.status.capitalize(),
                'time': f"{(timezone.now() - o.created_at).seconds // 60}m"
            })

        # 3. Kitchen Queue (from OrderItems)
        active_items = OrderItem.objects.filter(status__in=['pending', 'preparing', 'ready'])
        kitchen_data = {
            'new': [],
            'preparing': [],
            'ready': []
        }
        for item in active_items:
            data = {
                'id': f"#{item.id.hex[:4]}",
                'name': item.item_name,
                'qty': item.quantity,
                'time': f"{(timezone.now() - item.created_at).seconds // 60}m"
            }
            if item.status == 'pending':
                kitchen_data['new'].append(data)
            elif item.status == 'preparing':
                kitchen_data['preparing'].append(data)
            elif item.status == 'ready':
                kitchen_data['ready'].append(data)

        # 4. Reservations (Today)
        reservations = Reservation.objects.filter(reservation_time__date=today).order_by('reservation_time')
        reservation_data = []
        for r in reservations:
            reservation_data.append({
                'id': r.id,
                'name': r.customer_name,
                'pax': f"{r.pax} GUESTS",
                'time': r.reservation_time.strftime('%I:%M %p'),
                'status': r.status.capitalize()
            })

        # 5. Top KPIs
        kpis = {
            'orders_today': Order.objects.filter(created_at__date=today).count(),
            'active_orders': active_orders.count(),
            'occupied_tables': counts['occupied'],
            'avg_wait_time': "15 Min"
        }

        return Response({
            'kpis': kpis,
            'tables': {
                'list': table_data,
                'counts': counts
            },
            'orders': order_data,
            'kitchen': kitchen_data,
            'reservations': reservation_data
        })

class AdminDashboardView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        # Mock data combined with some real metrics if possible
        today = timezone.now().date()
        active_tables = Table.objects.filter(status='occupied').count()
        orders_today = Order.objects.filter(created_at__date=today).count()
        
        data = {
            "kpis": {
                "today_sales": 145000,
                "orders_today": orders_today if orders_today > 0 else 342,
                "active_tables": active_tables if active_tables > 0 else 18,
                "customers_today": 850,
                "staff_present": 24,
                "low_stock_items": 5
            },
            "ai_insights": [
                { "id": 1, "text": "High demand for Cold Coffee today. Consider suggesting it with meals.", "icon": "TrendingUp", "color": "green" },
                { "id": 2, "text": "Staff shortage expected during dinner shift (7 PM - 10 PM).", "icon": "AlertTriangle", "color": "orange" }
            ],
            "tasks": [
                { "id": 1, "title": "Approve Weekly Roster", "subtitle": "Pending HR approval" },
                { "id": 2, "title": "Order Fresh Produce", "subtitle": "Low stock alert" }
            ],
            "sales_analytics": {
                "revenue_trend": [12000, 15000, 14000, 18000, 22000, 20000, 25000],
                "top_items": [
                    { "name": "Chicken Biryani", "qty": 145 },
                    { "name": "Paneer Butter Masala", "qty": 98 }
                ]
            },
            "live_status": {
                "available": Table.objects.filter(status='available').count() or 12,
                "occupied": Table.objects.filter(status='occupied').count() or 18,
                "reserved": Table.objects.filter(status='reserved').count() or 5,
                "cleaning": Table.objects.filter(status='cleaning').count() or 3
            },
            "order_status": {
                "new": Order.objects.filter(status='pending').count() or 8,
                "preparing": Order.objects.filter(status='preparing').count() or 15,
                "ready": Order.objects.filter(status='ready').count() or 5,
                "served": Order.objects.filter(status='served').count() or 310,
                "cancelled": Order.objects.filter(status='cancelled').count() or 4
            },
            "employee_overview": {
                "total": 30,
                "present": 24,
                "absent": 2,
                "late": 4
            },
            "inventory_alerts": [
                { "id": 1, "message": "Tomato puree running low (5kg left)", "type": "critical" },
                { "id": 2, "message": "Cheese block expires in 2 days", "type": "warning" }
            ],
            "customer_insights": {
                "new": 120,
                "repeat": 180,
                "loyalty": 42
            }
        }
        return Response(data)

class CustomerFeedbackViewSet(viewsets.ModelViewSet):
    queryset = CustomerFeedback.objects.all().order_by('-created_at')
    serializer_class = CustomerFeedbackSerializer
    permission_classes = [AllowAny]

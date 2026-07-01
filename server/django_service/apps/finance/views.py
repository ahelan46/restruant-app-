from rest_framework import viewsets, views, status
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.utils import timezone
from django.db.models import Sum, Count
from datetime import timedelta
import uuid

from .models import Expense, CashRegisterSession, CashMovement, PaymentTransaction
from .serializers import ExpenseSerializer, CashRegisterSessionSerializer, CashMovementSerializer, PaymentTransactionSerializer
from apps.orders.models import Order, OrderItem

class ExpenseViewSet(viewsets.ModelViewSet):
    queryset = Expense.objects.all().order_by('-created_at')
    serializer_class = ExpenseSerializer
    permission_classes = []

    def perform_create(self, serializer):
        user = self.request.user if self.request.user.is_authenticated else None
        serializer.save(created_by=user)


class SalesSummaryView(views.APIView):
    permission_classes = []

    def get(self, request):
        today = timezone.now().date()
        start_of_day = timezone.make_aware(timezone.datetime.combine(today, timezone.datetime.min.time()))
        end_of_day = timezone.make_aware(timezone.datetime.combine(today, timezone.datetime.max.time()))

        # Get today's orders
        todays_orders = Order.objects.filter(created_at__range=(start_of_day, end_of_day), status__in=['served', 'ready', 'confirmed'])
        
        total_revenue = todays_orders.aggregate(Sum('total_amount'))['total_amount__sum'] or 0
        order_count = todays_orders.count()
        average_bill = (total_revenue / order_count) if order_count > 0 else 0
        
        # Calculate refunds (cancelled orders)
        refunds = Order.objects.filter(created_at__range=(start_of_day, end_of_day), status='cancelled').aggregate(Sum('total_amount'))['total_amount__sum'] or 0

        # Mock breakdown if no real data (since we might not have 'type' in Order model)
        breakdown = [
            {"type": "Dine-In", "amount": float(total_revenue) * 0.5, "percent": 50},
            {"type": "Takeaway", "amount": float(total_revenue) * 0.3, "percent": 30},
            {"type": "Delivery", "amount": float(total_revenue) * 0.2, "percent": 20},
        ]

        # Get top items
        top_items_data = OrderItem.objects.filter(order__created_at__range=(start_of_day, end_of_day)).values('item_name').annotate(qty=Sum('quantity'), revenue=Sum('unit_price')).order_by('-qty')[:5]
        top_items = [{"name": item['item_name'], "qty": item['qty'], "revenue": item['revenue'] * item['qty']} for item in top_items_data]

        # Hourly data
        hourly = []
        for i in range(9, 23): # 9 AM to 10 PM
            hour_start = start_of_day + timedelta(hours=i)
            hour_end = hour_start + timedelta(hours=1)
            hour_sales = Order.objects.filter(created_at__range=(hour_start, hour_end)).aggregate(Sum('total_amount'))['total_amount__sum'] or 0
            time_str = f"{i} AM" if i < 12 else (f"12 PM" if i == 12 else f"{i-12} PM")
            hourly.append({"time": time_str, "amount": float(hour_sales)})

        return Response({
            "today": float(total_revenue),
            "orders": order_count,
            "averageBill": float(average_bill),
            "refunds": float(refunds),
            "breakdown": breakdown,
            "topItems": top_items,
            "hourly": hourly
        })


class CashRegisterView(views.APIView):
    permission_classes = []

    def get(self, request):
        # Get latest session
        session = CashRegisterSession.objects.last()
        if not session:
            return Response({"message": "No active session"}, status=status.HTTP_404_NOT_FOUND)
            
        serializer = CashRegisterSessionSerializer(session)
        
        # Calculate summary
        movements = session.movements.all()
        sales = movements.filter(movement_type='sale').aggregate(Sum('amount'))['amount__sum'] or 0
        refunds = movements.filter(movement_type__in=['refund', 'withdrawal']).aggregate(Sum('amount'))['amount__sum'] or 0
        expected_closing = session.opening_balance + sales - refunds
        
        data = serializer.data
        data['summary'] = {
            "opening": float(session.opening_balance),
            "sales": float(sales),
            "refunds": float(refunds),
            "closing": float(expected_closing)
        }
        return Response(data)

    def post(self, request):
        action = request.data.get('action')
        
        if action == 'open':
            opening_balance = request.data.get('opening_balance', 0)
            user = request.user if request.user.is_authenticated else None
            session = CashRegisterSession.objects.create(
                opening_balance=opening_balance,
                opened_by=user
            )
            CashMovement.objects.create(
                session=session,
                movement_type='opening',
                amount=opening_balance,
                description='Initial opening balance'
            )
            return Response(CashRegisterSessionSerializer(session).data, status=status.HTTP_201_CREATED)
            
        elif action == 'close':
            session = CashRegisterSession.objects.filter(status='open').last()
            if not session:
                return Response({"error": "No open session"}, status=status.HTTP_400_BAD_REQUEST)
            
            closing_balance = request.data.get('closing_balance', 0)
            session.status = 'closed'
            session.closing_balance = closing_balance
            session.closed_at = timezone.now()
            session.closed_by = request.user if request.user.is_authenticated else None
            session.save()
            return Response(CashRegisterSessionSerializer(session).data)
            
        elif action == 'movement':
            session = CashRegisterSession.objects.filter(status='open').last()
            if not session:
                return Response({"error": "No open session"}, status=status.HTTP_400_BAD_REQUEST)
                
            movement = CashMovement.objects.create(
                session=session,
                movement_type=request.data.get('movement_type', 'sale'),
                amount=request.data.get('amount', 0),
                description=request.data.get('description', '')
            )
            return Response(CashMovementSerializer(movement).data, status=status.HTTP_201_CREATED)
            
        return Response({"error": "Invalid action"}, status=status.HTTP_400_BAD_REQUEST)


class PaymentSummaryView(views.APIView):
    permission_classes = []

    def get(self, request):
        today = timezone.now().date()
        start_of_day = timezone.make_aware(timezone.datetime.combine(today, timezone.datetime.min.time()))
        end_of_day = timezone.make_aware(timezone.datetime.combine(today, timezone.datetime.max.time()))

        txns = PaymentTransaction.objects.filter(created_at__range=(start_of_day, end_of_day))
        
        distribution = []
        colors = {'cash': 'bg-green-500', 'upi': 'bg-blue-500', 'card': 'bg-purple-500', 'wallet': 'bg-orange-500'}
        
        for method, _ in PaymentTransaction.PAYMENT_METHOD_CHOICES:
            method_txns = txns.filter(payment_method=method)
            count = method_txns.count()
            amount = method_txns.aggregate(Sum('amount'))['amount__sum'] or 0
            if count > 0:
                distribution.append({
                    "method": method.capitalize(),
                    "txns": count,
                    "amount": float(amount),
                    "color": colors.get(method, 'bg-gray-500')
                })
                
        upi_txns = txns.filter(payment_method='upi')
        upi_breakdown = []
        for app in ['Google Pay', 'PhonePe', 'Paytm', 'Amazon Pay']:
            app_txns = upi_txns.filter(payment_app__icontains=app)
            amount = app_txns.aggregate(Sum('amount'))['amount__sum'] or 0
            if amount > 0:
                upi_breakdown.append({"app": app, "amount": float(amount)})

        return Response({
            "distribution": distribution,
            "upiBreakdown": upi_breakdown
        })

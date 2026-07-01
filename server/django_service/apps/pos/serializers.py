from rest_framework import serializers
from .models import Table, Reservation, CustomerFeedback, Order, OrderItem, Payment, Invoice, Waitlist, TableTransferLog, Discount
from apps.menu.serializers import MenuItemSerializer
from django.contrib.auth import get_user_model

User = get_user_model()

class TableSerializer(serializers.ModelSerializer):
    class Meta:
        model = Table
        fields = '__all__'

class ReservationSerializer(serializers.ModelSerializer):
    table_number = serializers.CharField(source='table.table_number', read_only=True)
    class Meta:
        model = Reservation
        fields = '__all__'

class WaitlistSerializer(serializers.ModelSerializer):
    wait_minutes = serializers.SerializerMethodField()

    class Meta:
        model = Waitlist
        fields = '__all__'

    def get_wait_minutes(self, obj):
        if obj.status == 'waiting':
            from django.utils import timezone
            elapsed = (timezone.now() - obj.created_at).seconds // 60
            return elapsed
        return 0

class TableTransferLogSerializer(serializers.ModelSerializer):
    from_table_number = serializers.CharField(source='from_table.table_number', read_only=True)
    to_table_number = serializers.CharField(source='to_table.table_number', read_only=True)

    class Meta:
        model = TableTransferLog
        fields = '__all__'

class CustomerFeedbackSerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomerFeedback
        fields = '__all__'

class OrderItemSerializer(serializers.ModelSerializer):
    menu_item_name = serializers.SerializerMethodField()
    
    class Meta:
        model = OrderItem
        fields = '__all__'
        read_only_fields = ['order']

    def get_menu_item_name(self, obj):
        if obj.notes and obj.notes.startswith('MOCK_ITEM:'):
            return obj.notes[10:].split(' | ')[0].strip()
        return obj.menu_item.name if obj.menu_item else "Unknown Item"

class PaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = '__all__'
        read_only_fields = ['order']

class InvoiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Invoice
        fields = '__all__'

class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, required=False)
    payments = PaymentSerializer(many=True, read_only=True)
    invoice = InvoiceSerializer(read_only=True)
    
    class Meta:
        model = Order
        fields = '__all__'
        read_only_fields = ['subtotal', 'tax_total', 'discount_total', 'grand_total']

class CustomerSerializer(serializers.ModelSerializer):
    loyalty_points = serializers.IntegerField(default=0, read_only=True)
    visits = serializers.IntegerField(default=0, read_only=True)
    tier = serializers.CharField(default='Bronze', read_only=True)
    
    class Meta:
        model = User
        fields = ['id', 'first_name', 'last_name', 'mobile', 'email', 'loyalty_points', 'visits', 'tier']

class DiscountSerializer(serializers.ModelSerializer):
    class Meta:
        model = Discount
        fields = '__all__'

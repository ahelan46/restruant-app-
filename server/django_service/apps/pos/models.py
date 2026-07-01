from django.db import models
from django.utils import timezone
import uuid
from authentication.models import Branch
from apps.menu.models import MenuItem
from django.contrib.auth import get_user_model

User = get_user_model()

class Table(models.Model):
    STATUS_CHOICES = [
        ('available', 'Available'),
        ('occupied', 'Occupied'),
        ('reserved', 'Reserved'),
        ('cleaning', 'Cleaning'),
        ('billing_pending', 'Billing Pending'),
    ]

    SHAPE_CHOICES = [
        ('rectangle', 'Rectangle'),
        ('circle', 'Circle'),
    ]
    
    table_number = models.CharField(max_length=10, unique=True)
    capacity = models.PositiveIntegerField(default=4)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='available')
    shape = models.CharField(max_length=20, choices=SHAPE_CHOICES, default='rectangle')
    
    # Floor layout position (for drag & drop)
    x_position = models.IntegerField(default=0)
    y_position = models.IntegerField(default=0)
    floor = models.CharField(max_length=50, default='Ground Floor')
    zone = models.CharField(max_length=50, default='Main Dining')  # e.g. Patio, Bar

    # Booking & Overtime fields
    is_ac = models.BooleanField(default=True)
    booking_duration = models.IntegerField(default=60, help_text="Default booking duration in minutes")
    overtime_rate_per_minute = models.DecimalField(max_digits=10, decimal_places=2, default=0.00, help_text="Amount charged per minute of overtime")

    current_order_id = models.CharField(max_length=50, blank=True, null=True)
    status_updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Table {self.table_number}"

class Reservation(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('confirmed', 'Confirmed'),
        ('seated', 'Seated'),
        ('cancelled', 'Cancelled'),
    ]
    
    customer_name = models.CharField(max_length=100)
    customer_phone = models.CharField(max_length=20, blank=True)
    email = models.EmailField(blank=True, null=True)
    pax = models.PositiveIntegerField(default=2)
    reservation_time = models.DateTimeField()
    occasion = models.CharField(max_length=50, blank=True, null=True)
    special_requests = models.TextField(blank=True, null=True)
    extras = models.JSONField(default=list, blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    table = models.ForeignKey(Table, null=True, blank=True, on_delete=models.SET_NULL)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Reservation for {self.customer_name} at {self.reservation_time}"


class Waitlist(models.Model):
    STATUS_CHOICES = [
        ('waiting', 'Waiting'),
        ('seated', 'Seated'),
        ('abandoned', 'Abandoned'),
    ]

    customer_name = models.CharField(max_length=100)
    customer_phone = models.CharField(max_length=20, blank=True)
    pax = models.PositiveIntegerField(default=2)
    quoted_wait_time = models.PositiveIntegerField(default=15)  # in minutes
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='waiting')
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    seated_at = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return f"Waitlist: {self.customer_name} ({self.pax} pax)"


class TableTransferLog(models.Model):
    order = models.ForeignKey('Order', on_delete=models.CASCADE, related_name='transfers', null=True, blank=True)
    from_table = models.ForeignKey(Table, on_delete=models.SET_NULL, null=True, related_name='transfers_out')
    to_table = models.ForeignKey(Table, on_delete=models.SET_NULL, null=True, related_name='transfers_in')
    transferred_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    timestamp = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Transfer from {self.from_table} to {self.to_table} at {self.timestamp}"

class CustomerFeedback(models.Model):
    order_id = models.CharField(max_length=50)
    customer_name = models.CharField(max_length=100, blank=True)
    rating = models.IntegerField(default=5)
    comments = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Feedback for {self.order_id} - {self.rating} stars"


class Order(models.Model):
    ORDER_TYPE_CHOICES = [
        ('DINE_IN', 'Dine-in'),
        ('TAKEAWAY', 'Takeaway'),
        ('DELIVERY', 'Delivery'),
    ]

    STATUS_CHOICES = [
        ('OPEN', 'Open'),
        ('HELD', 'Held'),
        ('PAID', 'Paid'),
        ('DELIVERED', 'Delivered'),
        ('COMPLETED', 'Completed'),
        ('VOID', 'Void'),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    branch = models.ForeignKey(Branch, on_delete=models.CASCADE, related_name="orders", null=True, blank=True)
    order_type = models.CharField(max_length=20, choices=ORDER_TYPE_CHOICES, default='DINE_IN')
    table = models.ForeignKey(Table, null=True, blank=True, on_delete=models.SET_NULL, related_name="orders")
    
    # Optional references
    customer = models.ForeignKey(User, related_name="customer_orders", null=True, blank=True, on_delete=models.SET_NULL)
    staff = models.ForeignKey(User, related_name="staff_orders", null=True, blank=True, on_delete=models.SET_NULL)
    
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='OPEN')
    
    # Delivery Info
    delivery_address = models.TextField(blank=True, null=True)
    delivery_fee = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    
    # Financials
    subtotal = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    tax_total = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    discount_total = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    grand_total = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Order {self.id} ({self.status})"


class OrderItem(models.Model):
    KOT_STATUS_CHOICES = [
        ('PENDING', 'Pending'),
        ('COOKING', 'Cooking'),
        ('READY', 'Ready'),
        ('SERVED', 'Served'),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    order = models.ForeignKey(Order, related_name="items", on_delete=models.CASCADE)
    menu_item = models.ForeignKey(MenuItem, on_delete=models.PROTECT)
    
    quantity = models.PositiveIntegerField(default=1)
    unit_price = models.DecimalField(max_digits=10, decimal_places=2)
    
    modifiers_json = models.JSONField(default=list, blank=True)
    notes = models.TextField(blank=True)
    
    kot_status = models.CharField(max_length=20, choices=KOT_STATUS_CHOICES, default='PENDING')
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"{self.quantity}x {self.menu_item.name} for Order {self.order.id}"


class Payment(models.Model):
    PAYMENT_METHOD_CHOICES = [
        ('CASH', 'Cash'),
        ('UPI', 'UPI'),
        ('CARD', 'Card'),
        ('WALLET', 'Wallet'),
        ('OTHER', 'Other'),
    ]
    
    PAYMENT_STATUS_CHOICES = [
        ('PENDING', 'Pending'),
        ('COMPLETED', 'Completed'),
        ('FAILED', 'Failed'),
        ('REFUNDED', 'Refunded'),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    order = models.ForeignKey(Order, related_name="payments", on_delete=models.CASCADE)
    
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    payment_method = models.CharField(max_length=20, choices=PAYMENT_METHOD_CHOICES)
    status = models.CharField(max_length=20, choices=PAYMENT_STATUS_CHOICES, default='COMPLETED')
    
    transaction_reference = models.CharField(max_length=100, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.payment_method} Payment {self.amount} for Order {self.order.id}"


class Invoice(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    order = models.OneToOneField(Order, related_name="invoice", on_delete=models.CASCADE)
    
    invoice_number = models.CharField(max_length=50, unique=True)
    pdf_url = models.URLField(blank=True, null=True)
    gst_breakdown_json = models.JSONField(default=dict, blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Invoice {self.invoice_number}"

class Discount(models.Model):
    DISCOUNT_TYPE_CHOICES = [
        ('PERCENTAGE', 'Percentage'),
        ('FLAT', 'Flat'),
        ('CUSTOM', 'Custom'),
    ]

    title = models.CharField(max_length=100)
    code = models.CharField(max_length=50, unique=True)
    description = models.TextField(blank=True)
    discount_type = models.CharField(max_length=20, choices=DISCOUNT_TYPE_CHOICES)
    value = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    requires_approval = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.title} ({self.code})"

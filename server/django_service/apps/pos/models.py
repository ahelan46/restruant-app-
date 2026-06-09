from django.db import models
from django.utils import timezone

class Table(models.Model):
    STATUS_CHOICES = [
        ('available', 'Available'),
        ('occupied', 'Occupied'),
        ('reserved', 'Reserved'),
        ('cleaning', 'Cleaning'),
    ]
    
    table_number = models.CharField(max_length=10, unique=True)
    capacity = models.PositiveIntegerField(default=4)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='available')
    current_order_id = models.CharField(max_length=50, blank=True, null=True) # E.g., ORD1001
    status_updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Table {self.table_number}"

class Reservation(models.Model):
    STATUS_CHOICES = [
        ('waiting', 'Waiting'),
        ('confirmed', 'Confirmed'),
        ('seated', 'Seated'),
        ('cancelled', 'Cancelled'),
    ]
    
    customer_name = models.CharField(max_length=100)
    customer_phone = models.CharField(max_length=20, blank=True)
    pax = models.PositiveIntegerField(default=2)
    reservation_time = models.DateTimeField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='waiting')
    table = models.ForeignKey(Table, null=True, blank=True, on_delete=models.SET_NULL)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Reservation for {self.customer_name} at {self.reservation_time}"

class CustomerFeedback(models.Model):
    order_id = models.CharField(max_length=50)
    customer_name = models.CharField(max_length=100, blank=True)
    rating = models.IntegerField(default=5)
    comments = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Feedback for {self.order_id} - {self.rating} stars"

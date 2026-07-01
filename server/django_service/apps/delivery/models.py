from django.db import models
from django.contrib.auth import get_user_model
import uuid
from apps.pos.models import Order

User = get_user_model()

class DeliveryPartner(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='delivery_profile')
    vehicle_type = models.CharField(max_length=50) # e.g., Bike, Scooter
    vehicle_number = models.CharField(max_length=50)
    driving_license = models.CharField(max_length=100, blank=True)
    status = models.CharField(max_length=20, default='OFFLINE', choices=[
        ('ONLINE', 'Online'),
        ('OFFLINE', 'Offline'),
        ('ON_DELIVERY', 'On Delivery'),
    ])
    rating = models.DecimalField(max_digits=3, decimal_places=2, default=5.00)
    total_deliveries = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.user.get_full_name()

class DeliveryOrder(models.Model):
    STATUS_CHOICES = [
        ('PENDING', 'Pending'),
        ('ACCEPTED', 'Accepted'),
        ('AT_RESTAURANT', 'At Restaurant'),
        ('PICKED_UP', 'Picked Up'),
        ('ON_THE_WAY', 'On The Way'),
        ('DELIVERED', 'Delivered'),
        ('CANCELLED', 'Cancelled'),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    order = models.OneToOneField(Order, on_delete=models.CASCADE, related_name='delivery_details')
    partner = models.ForeignKey(DeliveryPartner, on_delete=models.SET_NULL, null=True, blank=True, related_name='deliveries')
    
    pickup_location = models.CharField(max_length=255)
    drop_location = models.CharField(max_length=255)
    distance_km = models.DecimalField(max_digits=6, decimal_places=2)
    
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='PENDING')
    otp = models.CharField(max_length=6, blank=True)
    
    estimated_time_mins = models.IntegerField(default=30)
    base_pay = models.DecimalField(max_digits=8, decimal_places=2, default=0)
    tips = models.DecimalField(max_digits=8, decimal_places=2, default=0)
    
    accepted_at = models.DateTimeField(null=True, blank=True)
    picked_up_at = models.DateTimeField(null=True, blank=True)
    delivered_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

class DeliveryTracking(models.Model):
    delivery_order = models.ForeignKey(DeliveryOrder, on_delete=models.CASCADE, related_name='tracking')
    latitude = models.DecimalField(max_digits=9, decimal_places=6)
    longitude = models.DecimalField(max_digits=9, decimal_places=6)
    timestamp = models.DateTimeField(auto_now_add=True)

class DeliveryEarning(models.Model):
    partner = models.ForeignKey(DeliveryPartner, on_delete=models.CASCADE, related_name='earnings')
    delivery_order = models.OneToOneField(DeliveryOrder, on_delete=models.CASCADE, related_name='earning_details', null=True, blank=True)
    date = models.DateField(auto_now_add=True)
    base_pay = models.DecimalField(max_digits=8, decimal_places=2, default=0)
    tips = models.DecimalField(max_digits=8, decimal_places=2, default=0)
    bonus = models.DecimalField(max_digits=8, decimal_places=2, default=0)
    total_amount = models.DecimalField(max_digits=8, decimal_places=2, default=0)

class DeliveryAttendance(models.Model):
    partner = models.ForeignKey(DeliveryPartner, on_delete=models.CASCADE, related_name='attendance')
    login_time = models.DateTimeField(auto_now_add=True)
    logout_time = models.DateTimeField(null=True, blank=True)
    total_hours = models.DecimalField(max_digits=5, decimal_places=2, default=0)

class DeliveryRating(models.Model):
    delivery_order = models.OneToOneField(DeliveryOrder, on_delete=models.CASCADE, related_name='rating')
    partner = models.ForeignKey(DeliveryPartner, on_delete=models.CASCADE, related_name='ratings')
    customer_rating = models.IntegerField(default=5)
    feedback = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

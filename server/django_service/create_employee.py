import os
import django
import sys

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'auth_service.settings')
django.setup()

from authentication.models import User

email = 'employee@restaurant.com'
mobile = '1112223333'
password = 'Employee123!'

user = User.objects.filter(email=email).first()
if not user:
    user = User.objects.filter(mobile=mobile).first()

if not user:
    user = User.objects.create_user(
        mobile=mobile,
        email=email,
        first_name='General',
        last_name='Employee',
        password=password,
        role='WAITER',  # Using WAITER as an example employee role
        is_staff=True
    )
    print(f"Created {email} with password: {password}")
else:
    user.email = email
    user.set_password(password)
    user.role = 'WAITER'
    user.is_staff = True
    user.save()
    print(f"Updated {email} password to: {password}")

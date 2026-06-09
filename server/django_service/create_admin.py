import os
import django
import sys

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'auth_service.settings')
django.setup()

from authentication.models import User

email = 'admin@restaurant.com'
mobile = '1234567890'
password = 'Password123!'

user = User.objects.filter(email=email).first()
if not user:
    user = User.objects.filter(mobile=mobile).first()

if not user:
    user = User.objects.create_superuser(
        mobile=mobile,
        email=email,
        first_name='Admin',
        last_name='User',
        password=password
    )
    print(f"Created {email} with password: {password}")
else:
    user.email = email
    user.set_password(password)
    user.role = 'SUPER_ADMIN'
    user.is_staff = True
    user.save()
    print(f"Updated {email} password to: {password}")

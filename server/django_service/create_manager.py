import os
import django
import sys

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'auth_service.settings')
django.setup()

from authentication.models import User

email = 'manager@restaurant.com'
mobile = '0987654321'
password = 'Manager123!'

user = User.objects.filter(email=email).first()
if not user:
    user = User.objects.filter(mobile=mobile).first()

if not user:
    user = User.objects.create_user(
        mobile=mobile,
        email=email,
        first_name='Branch',
        last_name='Manager',
        password=password,
        role='BRANCH_MANAGER',
        is_staff=True
    )
    print(f"Created {email} with password: {password}")
else:
    user.email = email
    user.set_password(password)
    user.role = 'BRANCH_MANAGER'
    user.is_staff = True
    user.save()
    print(f"Updated {email} password to: {password}")

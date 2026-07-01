import os
import django

# Setup Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'auth_service.settings')
django.setup()

import random
from datetime import timedelta
from django.utils import timezone
from apps.inventory.models import Supplier, Inventory, PurchaseOrder

def seed_db():
    print("Deleting old seed data...")
    PurchaseOrder.objects.all().delete()
    Inventory.objects.all().delete()
    Supplier.objects.all().delete()

    print("Creating 50 Suppliers...")
    suppliers = []
    for i in range(1, 51):
        s = Supplier.objects.create(
            supplier_name=f"Supplier Co {i}",
            phone=f"+91 9876543{i:03d}",
            email=f"contact{i}@supplier.com",
            address=f"Warehouse {i}, Industrial Area"
        )
        suppliers.append(s)

    categories = ['Vegetables', 'Meat', 'Dairy', 'Beverages']
    units = ['Kg', 'Litre', 'Pieces']

    print("Creating 50 Inventory Items...")
    items = []
    for i in range(1, 51):
        cat = random.choice(categories)
        unit = random.choice(units)
        stock = random.randint(2, 100)
        reorder = random.randint(5, 20)
        
        item = Inventory.objects.create(
            item_name=f"Item {i} {cat}",
            sku=f"SKU-{10000+i}",
            category=cat,
            unit_type=unit,
            quantity=stock,
            purchase_price=random.uniform(10.0, 500.0),
            selling_price=random.uniform(15.0, 700.0),
            tax=random.uniform(0.0, 18.0),
            expiry_date=timezone.now().date() + timedelta(days=random.randint(5, 365)),
            reorder_level=reorder,
            supplier=random.choice(suppliers)
        )
        items.append(item)

    statuses = ['Pending', 'Received', 'Cancelled']
    
    print("Creating 50 Purchase Orders...")
    for i in range(1, 51):
        PurchaseOrder.objects.create(
            inventory_item=random.choice(items),
            quantity=random.randint(10, 100),
            total_amount=random.uniform(500.0, 5000.0),
            status=random.choice(statuses)
        )
        
    print("Successfully seeded 50 Suppliers, 50 Inventory items, and 50 Purchase Orders!")

if __name__ == "__main__":
    seed_db()

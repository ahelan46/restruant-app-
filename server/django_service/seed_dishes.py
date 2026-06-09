import os
import sys
import django
import json

# Set up Django environment
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'auth_service.settings')
django.setup()

from apps.authentication.models import Restaurant
from apps.menu.models import MenuItem, MenuCategory

def seed_dishes():
    # Get or create default restaurant
    restaurant = Restaurant.objects.first()
    if not restaurant:
        restaurant = Restaurant.objects.create(
            name="Default Restaurant", 
            address="Default", 
            phone="000", 
            email="admin@restaurant.com"
        )
        print("Created default restaurant.")

    # Read dishes from JSON
    json_path = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), 'client', 'app', 'lib', 'dishesData.json')
    with open(json_path, 'r', encoding='utf-8') as f:
        dishes_data = json.load(f)

    print(f"Loaded {len(dishes_data)} dishes from JSON.")

    # Clear existing to avoid duplicates
    MenuItem.objects.all().delete()
    MenuCategory.objects.all().delete()
    
    categories = {}

    for dish in dishes_data:
        cat_name = dish.get('category', 'Uncategorized')
        if cat_name not in categories:
            cat = MenuCategory.objects.create(
                restaurant=restaurant,
                name=cat_name,
                description=f"{cat_name} category"
            )
            categories[cat_name] = cat
            
        MenuItem.objects.create(
            restaurant=restaurant,
            category=categories[cat_name],
            name=dish['name'],
            description=dish.get('description', ''),
            base_price=float(dish.get('price', 0)),
            is_veg=dish.get('foodType', 'Veg') == 'Veg',
            is_active=dish.get('isAvailable', True)
        )

    print(f"Successfully seeded {MenuItem.objects.count()} dishes and {len(categories)} categories into the database!")

if __name__ == "__main__":
    seed_dishes()

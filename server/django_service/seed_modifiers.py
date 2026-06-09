import os
import sys
import django
import random

# Set up Django environment
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'auth_service.settings')
django.setup()

from apps.authentication.models import Restaurant
from apps.menu.models import ModifierGroup, ModifierOption, MenuItem

def seed_modifiers():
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

    # Get some menu items to attach modifiers to (up to 5 random ones per group)
    all_menu_items = list(MenuItem.objects.all())

    modifier_templates = [
        {
            "name": "Spice Level",
            "description": "Choose your preferred spice level",
            "is_required": True,
            "min_selections": 1,
            "max_selections": 1,
            "options": [
                {"name": "Mild", "price": 0.00},
                {"name": "Medium", "price": 0.00},
                {"name": "Spicy", "price": 0.00},
                {"name": "Extra Spicy", "price": 10.00},
            ]
        },
        {
            "name": "Pizza Crust Type",
            "description": "Select the base for your pizza",
            "is_required": True,
            "min_selections": 1,
            "max_selections": 1,
            "options": [
                {"name": "Thin Crust", "price": 0.00},
                {"name": "Pan Tossed", "price": 0.00},
                {"name": "Cheese Burst", "price": 85.00},
                {"name": "Wheat Thin Crust", "price": 30.00},
            ]
        },
        {
            "name": "Extra Toppings (Pizza)",
            "description": "Add more flavor to your pizza",
            "is_required": False,
            "min_selections": 0,
            "max_selections": 5,
            "options": [
                {"name": "Extra Cheese", "price": 45.00},
                {"name": "Black Olives", "price": 35.00},
                {"name": "Jalapenos", "price": 30.00},
                {"name": "Pepperoni", "price": 60.00},
                {"name": "Mushrooms", "price": 40.00},
            ]
        },
        {
            "name": "Burger Add-ons",
            "description": "Customize your burger",
            "is_required": False,
            "min_selections": 0,
            "max_selections": 3,
            "options": [
                {"name": "Extra Cheese Slice", "price": 20.00},
                {"name": "Fried Egg", "price": 25.00},
                {"name": "Bacon Strip", "price": 50.00},
                {"name": "Caramelized Onions", "price": 15.00},
            ]
        },
        {
            "name": "Beverage Size",
            "description": "Choose the size of your drink",
            "is_required": True,
            "min_selections": 1,
            "max_selections": 1,
            "options": [
                {"name": "Regular (330ml)", "price": 0.00},
                {"name": "Medium (500ml)", "price": 30.00},
                {"name": "Large (750ml)", "price": 50.00},
            ]
        },
        {
            "name": "Coffee Add-ins",
            "description": "Enhance your coffee",
            "is_required": False,
            "min_selections": 0,
            "max_selections": 4,
            "options": [
                {"name": "Extra Shot of Espresso", "price": 40.00},
                {"name": "Vanilla Syrup", "price": 20.00},
                {"name": "Hazelnut Syrup", "price": 20.00},
                {"name": "Whipped Cream", "price": 30.00},
                {"name": "Oat Milk", "price": 35.00},
            ]
        },
        {
            "name": "Biryani Add-ons",
            "description": "Perfect accompaniments for your biryani",
            "is_required": False,
            "min_selections": 0,
            "max_selections": 3,
            "options": [
                {"name": "Extra Raita", "price": 15.00},
                {"name": "Extra Salan", "price": 15.00},
                {"name": "Boiled Egg", "price": 20.00},
                {"name": "Chicken 65 Pieces (3)", "price": 80.00},
            ]
        },
        {
            "name": "Dessert Toppings",
            "description": "Top off your dessert",
            "is_required": False,
            "min_selections": 0,
            "max_selections": 3,
            "options": [
                {"name": "Chocolate Sauce", "price": 25.00},
                {"name": "Caramel Drizzle", "price": 25.00},
                {"name": "Chopped Nuts", "price": 30.00},
                {"name": "Extra Scoop of Vanilla", "price": 50.00},
            ]
        },
        {
            "name": "Dosa Fillings",
            "description": "Choose your stuffing",
            "is_required": True,
            "min_selections": 1,
            "max_selections": 1,
            "options": [
                {"name": "Plain (No Filling)", "price": 0.00},
                {"name": "Potato Masala", "price": 20.00},
                {"name": "Paneer Burji", "price": 45.00},
                {"name": "Cheese Masala", "price": 50.00},
                {"name": "Mysore Paste", "price": 15.00},
            ]
        },
        {
            "name": "Fries Seasoning",
            "description": "Flavor your fries",
            "is_required": True,
            "min_selections": 1,
            "max_selections": 1,
            "options": [
                {"name": "Salted", "price": 0.00},
                {"name": "Peri Peri", "price": 20.00},
                {"name": "Cheese Powder", "price": 25.00},
                {"name": "Lemon Chili", "price": 15.00},
            ]
        }
    ]

    print(f"Creating {len(modifier_templates)} modifiers...")
    
    # Delete existing to avoid duplicates if run multiple times
    ModifierGroup.objects.all().delete()
    
    for template in modifier_templates:
        # Create group
        group = ModifierGroup.objects.create(
            restaurant=restaurant,
            name=template["name"],
            description=template["description"],
            is_required=template["is_required"],
            min_selections=template["min_selections"],
            max_selections=template["max_selections"]
        )
        
        # Attach to some random menu items (1 to 10 dishes per group)
        if all_menu_items:
            num_dishes_to_attach = random.randint(1, min(10, len(all_menu_items)))
            dishes_to_attach = random.sample(all_menu_items, num_dishes_to_attach)
            group.menu_items.set(dishes_to_attach)
            
        # Create options
        for opt_data in template["options"]:
            ModifierOption.objects.create(
                group=group,
                name=opt_data["name"],
                price=opt_data["price"],
                is_available=True
            )
            
        print(f"Created '{group.name}' with {len(template['options'])} options.")

    print(f"\nSuccessfully seeded {ModifierGroup.objects.count()} modifier groups!")

if __name__ == "__main__":
    seed_modifiers()

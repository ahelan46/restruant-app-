from .models import Inventory, StockMovement, StockRequest
from apps.menu.models import RecipeMapping

def update_stock(inventory_item, quantity, movement_type, notes=""):

    if movement_type == 'IN':
        inventory_item.quantity += quantity

    elif movement_type in ['OUT', 'WASTAGE']:
        inventory_item.quantity -= quantity
    inventory_item.save()
    
    StockMovement.objects.create(
        inventory_item=inventory_item,
        movement_type=movement_type,
        quantity=quantity,
        notes=notes
    )

def is_low_stock(inventory_item):
    return inventory_item.quantity <= inventory_item.reorder_level

def auto_deduct_for_order(order):
    """
    Called when an order is placed. Deducts inventory based on RecipeMapping.
    """
    from apps.pos.models import OrderItem
    
    order_items = OrderItem.objects.filter(order=order)
    for item in order_items:
        if item.menu_item_id:
            mappings = RecipeMapping.objects.filter(menu_item_id=item.menu_item_id)
            for mapping in mappings:
                deduct_qty = mapping.quantity_required * item.quantity
                update_stock(mapping.inventory_item, deduct_qty, 'OUT', f"Auto-deduct for Order #{order.order_number if hasattr(order, 'order_number') else order.id}")

def process_stock_request(stock_request_id, action, user):
    """
    Approve or reject a StockRequest.
    """
    request = StockRequest.objects.get(id=stock_request_id)
    if action == 'APPROVE':
        request.status = 'APPROVED'
        if request.request_type == 'WASTAGE':
            update_stock(request.inventory_item, request.quantity, 'WASTAGE', f"Wastage approved by {user.first_name if user else 'System'}")
    elif action == 'REJECT':
        request.status = 'REJECTED'
    request.save()
    return request
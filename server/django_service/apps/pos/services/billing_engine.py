import decimal
from decimal import Decimal
from typing import List, Dict

class BillingEngineService:
    """Calculates totals, taxes, and discounts for an order."""
    
    GST_RATE = Decimal("0.05") # 5% GST for restaurants
    SERVICE_CHARGE_RATE = Decimal("0.10") # Optional 10% Service Charge
    
    @classmethod
    def calculate_order_totals(cls, items: List[Dict], apply_service_charge: bool = False, discount_amount: Decimal = Decimal("0.00")) -> Dict:
        """
        Calculate financials based on raw item dictionaries.
        items = [{"quantity": 2, "unit_price": "150.00", "modifiers_total": "20.00"}, ...]
        """
        subtotal = Decimal("0.00")
        
        for item in items:
            qty = Decimal(str(item.get("quantity", 1)))
            price = Decimal(str(item.get("unit_price", "0.00")))
            mods = Decimal(str(item.get("modifiers_total", "0.00")))
            subtotal += (price + mods) * qty
            
        # 1. Apply Discounts
        discount_total = discount_amount
        if discount_total > subtotal:
            discount_total = subtotal
            
        taxable_amount = subtotal - discount_total
        
        # 2. Service Charge
        service_charge = Decimal("0.00")
        if apply_service_charge:
            service_charge = (taxable_amount * cls.SERVICE_CHARGE_RATE).quantize(Decimal("0.01"), rounding=decimal.ROUND_HALF_UP)
            
        taxable_amount += service_charge
        
        # 3. Tax (GST)
        tax_total = (taxable_amount * cls.GST_RATE).quantize(Decimal("0.01"), rounding=decimal.ROUND_HALF_UP)
        
        grand_total = taxable_amount + tax_total
        
        return {
            "subtotal": subtotal,
            "discount_total": discount_total,
            "service_charge": service_charge,
            "tax_total": tax_total,
            "grand_total": grand_total
        }

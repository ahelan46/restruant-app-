from rest_framework import serializers

from .models import (
    Supplier,
    Inventory,
    PurchaseOrder,
    StockMovement,
    StockRequest
)


class SupplierSerializer(serializers.ModelSerializer):

    class Meta:
        model = Supplier
        fields = '__all__'


class InventorySerializer(serializers.ModelSerializer):

    supplier_name = serializers.CharField(
        source='supplier.supplier_name',
        read_only=True
    )

    class Meta:
        model = Inventory
        fields = '__all__'


class PurchaseOrderSerializer(serializers.ModelSerializer):

    class Meta:
        model = PurchaseOrder
        fields = '__all__'

    def to_representation(self, instance):
        response = super().to_representation(instance)
        response['inventory_item'] = InventorySerializer(instance.inventory_item).data
        if instance.inventory_item.supplier:
            response['inventory_item']['supplier'] = SupplierSerializer(instance.inventory_item.supplier).data
        return response


class StockMovementSerializer(serializers.ModelSerializer):

    class Meta:
        model = StockMovement
        fields = '__all__'

class StockRequestSerializer(serializers.ModelSerializer):
    item_name = serializers.CharField(source='inventory_item.item_name', read_only=True)
    requested_by_name = serializers.CharField(source='requested_by.first_name', read_only=True)

    class Meta:
        model = StockRequest
        fields = '__all__'
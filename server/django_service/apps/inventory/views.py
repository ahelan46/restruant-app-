from rest_framework import generics, status, permissions
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes
from django.db import models

from .models import (
    Supplier,
    Inventory,
    PurchaseOrder,
    StockMovement,
    StockRequest
)

from .serializers import (
    SupplierSerializer,
    InventorySerializer,
    PurchaseOrderSerializer,
    StockMovementSerializer,
    StockRequestSerializer
)
from .services import process_stock_request


# SUPPLIER VIEWS

class SupplierListCreateView(generics.ListCreateAPIView):

    queryset = Supplier.objects.all()
    serializer_class = SupplierSerializer


class SupplierDetailView(generics.RetrieveUpdateDestroyAPIView):

    queryset = Supplier.objects.all()
    serializer_class = SupplierSerializer


# INVENTORY VIEWS

class InventoryListCreateView(generics.ListCreateAPIView):

    queryset = Inventory.objects.all()
    serializer_class = InventorySerializer


class InventoryDetailView(generics.RetrieveUpdateDestroyAPIView):

    queryset = Inventory.objects.all()
    serializer_class = InventorySerializer


# PURCHASE ORDER VIEWS

class PurchaseOrderListCreateView(generics.ListCreateAPIView):

    queryset = PurchaseOrder.objects.all()
    serializer_class = PurchaseOrderSerializer


class PurchaseOrderDetailView(generics.RetrieveUpdateDestroyAPIView):

    queryset = PurchaseOrder.objects.all()
    serializer_class = PurchaseOrderSerializer


# STOCK MOVEMENT VIEWS

class StockMovementListCreateView(generics.ListCreateAPIView):

    queryset = StockMovement.objects.all()
    serializer_class = StockMovementSerializer


# LOW STOCK API

@api_view(['GET'])
def low_stock_items(request):

    items = Inventory.objects.filter(
        quantity__lte=models.F('reorder_level')
    )

    serializer = InventorySerializer(items, many=True)

    return Response(serializer.data)

# STOCK REQUEST VIEWS

class StockRequestListCreateView(generics.ListCreateAPIView):
    queryset = StockRequest.objects.all().order_by('-created_at')
    serializer_class = StockRequestSerializer

class StockRequestProcessView(APIView):
    def post(self, request, pk):
        action = request.data.get('action') # 'APPROVE' or 'REJECT'
        if action not in ['APPROVE', 'REJECT']:
            return Response({"error": "Invalid action"}, status=status.HTTP_400_BAD_REQUEST)
        
        try:
            req = process_stock_request(pk, action, request.user if request.user.is_authenticated else None)
            return Response(StockRequestSerializer(req).data)
        except StockRequest.DoesNotExist:
            return Response(status=status.HTTP_404_NOT_FOUND)
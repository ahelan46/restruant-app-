from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated, IsAuthenticatedOrReadOnly
from .models import MenuCategory, MenuItem, BranchItemPrice, ModifierGroup
from .serializers import MenuCategorySerializer, MenuItemSerializer, BranchItemPriceSerializer, ModifierGroupSerializer

class MenuCategoryViewSet(viewsets.ModelViewSet):
    serializer_class = MenuCategorySerializer
    permission_classes = [IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        return MenuCategory.objects.all()

    def perform_create(self, serializer):
        user = self.request.user
        restaurant_id = None
        from authentication.models import Restaurant
        import uuid
        
        try:
            if user.restaurant_id:
                uuid.UUID(str(user.restaurant_id))
                restaurant_id = user.restaurant_id
        except ValueError:
            pass
            
        if not restaurant_id:
            restaurant = Restaurant.objects.first()
            if not restaurant:
                restaurant = Restaurant.objects.create(name="Default Restaurant", address="Default", phone="000", email="admin@restaurant.com")
            restaurant_id = restaurant.id
            
        serializer.save(restaurant_id=restaurant_id)

class MenuItemViewSet(viewsets.ModelViewSet):
    serializer_class = MenuItemSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        return MenuItem.objects.prefetch_related('branch_prices')

    def perform_create(self, serializer):
        user = self.request.user
        restaurant_id = None
        from authentication.models import Restaurant
        import uuid
        
        try:
            if user.restaurant_id:
                uuid.UUID(str(user.restaurant_id))
                restaurant_id = user.restaurant_id
        except ValueError:
            pass
            
        if not restaurant_id:
            restaurant = Restaurant.objects.first()
            if not restaurant:
                restaurant = Restaurant.objects.create(name="Default Restaurant", address="Default", phone="000", email="admin@restaurant.com")
            restaurant_id = restaurant.id
            
        serializer.save(restaurant_id=restaurant_id)

class BranchItemPriceViewSet(viewsets.ModelViewSet):
    serializer_class = BranchItemPriceSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.is_staff or user.role in ['SUPER_ADMIN', 'ORGANIZATION_OWNER']:
            return BranchItemPrice.objects.all()
        elif user.branch_id:
            return BranchItemPrice.objects.filter(branch_id=user.branch_id)
        return BranchItemPrice.objects.none()

class ModifierGroupViewSet(viewsets.ModelViewSet):
    serializer_class = ModifierGroupSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return ModifierGroup.objects.prefetch_related('options')

    def perform_create(self, serializer):
        user = self.request.user
        restaurant_id = None
        from authentication.models import Restaurant
        import uuid
        
        try:
            if user.restaurant_id:
                uuid.UUID(str(user.restaurant_id))
                restaurant_id = user.restaurant_id
        except ValueError:
            pass
            
        if not restaurant_id:
            restaurant = Restaurant.objects.first()
            if not restaurant:
                restaurant = Restaurant.objects.create(name="Default Restaurant", address="Default", phone="000", email="admin@restaurant.com")
            restaurant_id = restaurant.id
            
        serializer.save(restaurant_id=restaurant_id)

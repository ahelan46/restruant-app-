from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import MenuCategoryViewSet, MenuItemViewSet, BranchItemPriceViewSet, ModifierGroupViewSet

router = DefaultRouter()
router.register(r'categories', MenuCategoryViewSet, basename='menucategory')
router.register(r'items', MenuItemViewSet, basename='menuitem')
router.register(r'branch-prices', BranchItemPriceViewSet, basename='branchitemprice')
router.register(r'modifier-groups', ModifierGroupViewSet, basename='modifiergroup')

urlpatterns = [
    path('', include(router.urls)),
]

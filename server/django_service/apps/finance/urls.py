from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ExpenseViewSet, SalesSummaryView, CashRegisterView, PaymentSummaryView

router = DefaultRouter()
router.register(r'expenses', ExpenseViewSet, basename='expense')

urlpatterns = [
    path('sales/', SalesSummaryView.as_view(), name='sales-summary'),
    path('register/', CashRegisterView.as_view(), name='cash-register'),
    path('payments/', PaymentSummaryView.as_view(), name='payment-summary'),
    path('', include(router.urls)),
]

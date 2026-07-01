from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    OperationsDashboardView, AdminDashboardView, CustomerFeedbackViewSet,
    OrderViewSet, PaymentViewSet, InvoiceViewSet,
    TableViewSet, ReservationViewSet, WaitlistViewSet,
    CustomerViewSet, DiscountViewSet, ShiftSummaryView, DayCloseView,
    RiderStatsView, SalesReportView
)

router = DefaultRouter()
router.register(r'feedback', CustomerFeedbackViewSet, basename='feedback')
router.register(r'orders', OrderViewSet, basename='orders')
router.register(r'payments', PaymentViewSet, basename='payments')
router.register(r'invoices', InvoiceViewSet, basename='invoices')
router.register(r'tables', TableViewSet, basename='tables')
router.register(r'reservations', ReservationViewSet, basename='reservations')
router.register(r'waitlist', WaitlistViewSet, basename='waitlist')
router.register(r'customers', CustomerViewSet, basename='customers')
router.register(r'discounts', DiscountViewSet, basename='discounts')

urlpatterns = [
    path('delivery/rider/stats/', RiderStatsView.as_view(), name='rider-stats'),
    path('operations/live/', OperationsDashboardView.as_view(), name='operations-live'),
    path('operations/shift-summary/', ShiftSummaryView.as_view(), name='operations-shift-summary'),
    path('operations/day-close/', DayCloseView.as_view(), name='operations-day-close'),
    path('admin-dashboard/', AdminDashboardView.as_view(), name='admin-dashboard'),
    path('reports/sales/', SalesReportView.as_view(), name='reports-sales'),
    path('', include(router.urls)),
]

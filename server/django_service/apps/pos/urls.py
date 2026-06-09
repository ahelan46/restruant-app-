from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import OperationsDashboardView, AdminDashboardView, CustomerFeedbackViewSet

router = DefaultRouter()
router.register(r'feedback', CustomerFeedbackViewSet, basename='feedback')

urlpatterns = [
    path('operations/live/', OperationsDashboardView.as_view(), name='operations-live'),
    path('admin-dashboard/', AdminDashboardView.as_view(), name='admin-dashboard'),
    path('', include(router.urls)),
]

"""Authentication endpoint routing."""

from django.urls import path

from .views import (
    CheckEmailView,
    EmailLoginView,
    LogoutView,
    MeUpdateView,
    MeView,
    MobileLoginView,
    GoogleOAuthCallbackView,
    GoogleOAuthStartView,
    OtpSendView,
    OtpVerifyView,
    MfaVerifyView,
    BiometricLoginView,
    PasswordResetConfirmView,
    PasswordResetRequestView,
    RegisterView,
    TokenRefreshView,
)
from .onboarding_views import (
    OnboardingComplianceView,
    OnboardingBranchSetupView,
    OnboardingHardwareSetupView,
    OnboardingMenuImportView,
)


urlpatterns = [
    path("register/", RegisterView.as_view()),
    path("check-email/", CheckEmailView.as_view()),
    path("login/email/", EmailLoginView.as_view()),
    path("login/mobile/", MobileLoginView.as_view()),
    path("oauth/google/start/", GoogleOAuthStartView.as_view()),
    path("oauth/google/callback/", GoogleOAuthCallbackView.as_view()),
    path("otp/send/", OtpSendView.as_view()),
    path("otp/verify/", OtpVerifyView.as_view()),
    path("mfa/verify/", MfaVerifyView.as_view()),
    path("biometric/login/", BiometricLoginView.as_view()),
    path("token/refresh/", TokenRefreshView.as_view()),
    path("logout/", LogoutView.as_view()),
    path("me/", MeView.as_view()),
    path("me/update/", MeUpdateView.as_view()),
    path("password/reset/request/", PasswordResetRequestView.as_view()),
    path("password/reset/confirm/", PasswordResetConfirmView.as_view()),
    
    # Onboarding Endpoints
    path("onboarding/compliance/", OnboardingComplianceView.as_view()),
    path("onboarding/branch/", OnboardingBranchSetupView.as_view()),
    path("onboarding/hardware/", OnboardingHardwareSetupView.as_view()),
    path("onboarding/menu-import/", OnboardingMenuImportView.as_view()),
]
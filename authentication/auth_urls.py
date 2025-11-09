from django.urls import path
from . import auth_views
from .auth_views import RegisterView

urlpatterns = [
    path('owner/login/', auth_views.owner_login, name='owner_login'),
    path('institution/login/', auth_views.institution_login, name='institution_login'),
    path('government/login/', auth_views.government_login, name='government_login'),
    path('logout/', auth_views.logout_user, name='logout_user'),
    path('session/', auth_views.check_session, name='check_session'),
    path('register/', auth_views.RegisterView.as_view(), name='register'),
    path('verify-otp/', auth_views.verify_otp, name='verify_otp'),
]

from django.urls import path
from . import views

urlpatterns = [
    path('verify/', views.verify_token),
    path('health/', views.health_check),
]

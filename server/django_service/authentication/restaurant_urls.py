from django.urls import path
from .restaurant_api import (
    RestaurantListView,
    RestaurantDetailView,
    RestaurantMenuView,
    RestaurantFavoriteView
)

urlpatterns = [
    path("", RestaurantListView.as_view()),
    path("<str:pk>/", RestaurantDetailView.as_view()),
    path("<str:pk>/menu/", RestaurantMenuView.as_view()),
    path("<str:pk>/favorite/", RestaurantFavoriteView.as_view()),
]

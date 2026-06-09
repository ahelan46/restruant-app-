from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import permissions
from django.shortcuts import get_object_or_404
from django.core.paginator import Paginator

from .models import Restaurant
from apps.menu.models import MenuItem

class RestaurantListView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request):
        # We can implement a simple search/filtering here if needed
        # Expected response: { results: [...], page: 1, page_size: 12, total: X, has_next: bool }
        query = request.query_params.get("q", "")
        page = int(request.query_params.get("page", 1))
        page_size = int(request.query_params.get("page_size", 12))

        queryset = Restaurant.objects.all()
        if query:
            queryset = queryset.filter(name__icontains=query)

        paginator = Paginator(queryset, page_size)
        current_page = paginator.get_page(page)

        results = []
        for r in current_page.object_list:
            results.append({
                "id": str(r.id),
                "name": r.name,
                "cuisine": ["Multicuisine"], # Mocked
                "rating": 4.5, # Mocked
                "delivery_time_min": 30, # Mocked
                "location": r.address,
                "min_order_amount": 10.0, # Mocked
                "is_open": r.is_active,
                "image_url": None,
            })

        return Response({
            "results": results,
            "page": current_page.number,
            "page_size": page_size,
            "total": paginator.count,
            "has_next": current_page.has_next()
        })


class RestaurantDetailView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request, pk):
        r = get_object_or_404(Restaurant, pk=pk)
        return Response({
            "id": str(r.id),
            "name": r.name,
            "cuisine": ["Multicuisine"],
            "rating": 4.5,
            "delivery_time_min": 30,
            "location": r.address,
            "min_order_amount": 10.0,
            "is_open": r.is_active,
            "image_url": None,
        })


class RestaurantMenuView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request, pk):
        restaurant = get_object_or_404(Restaurant, pk=pk)
        menu_items = MenuItem.objects.filter(restaurant=restaurant, is_active=True)
        results = []
        for item in menu_items:
            results.append({
                "id": str(item.id),
                "name": item.name,
                "description": item.description,
                "price": float(item.base_price),
                "is_veg": item.is_veg,
                "category": item.category.name if item.category else "Uncategorized",
                "image_url": None
            })
        return Response(results)


class RestaurantFavoriteView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request, pk):
        is_favorite = request.data.get("is_favorite", True)
        should_fail = request.data.get("fail", False)
        
        if should_fail:
            return Response({"error": "Failed to update favorite status"}, status=400)
            
        return Response({
            "success": True,
            "id": pk,
            "is_favorite": is_favorite
        })

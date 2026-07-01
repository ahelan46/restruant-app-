"""API views for Restaurant Onboarding workflows."""

from __future__ import annotations
import csv
import io
import qrcode
from django.core.files.base import ContentFile

from rest_framework import permissions, status
from rest_framework.parsers import FormParser, MultiPartParser, JSONParser
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Restaurant, Branch
from apps.menu.models import MenuCategory, MenuItem
from .serializers import (
    OnboardingComplianceSerializer,
    OnboardingBranchSetupSerializer,
    OnboardingHardwareSetupSerializer,
)

class OnboardingComplianceView(APIView):
    """Step 2: Update compliance, banking, and branding details."""
    
    permission_classes = [permissions.IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def post(self, request):
        if request.user.role != "ORGANIZATION_OWNER" or not request.user.restaurant_id:
            from rest_framework.exceptions import PermissionDenied
            raise PermissionDenied("Only restaurant owners can complete onboarding.")

        serializer = OnboardingComplianceSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        restaurant = Restaurant.objects.get(id=request.user.restaurant_id)
        data = serializer.validated_data
        
        for field in ["gst_number", "pan_number", "fssai_license", "bank_account_number", "bank_ifsc_code", "bank_name"]:
            if field in data:
                setattr(restaurant, field, data[field])
                
        if "logo" in data and data["logo"]:
            if restaurant.logo:
                restaurant.logo.delete(save=False)
            restaurant.logo = data["logo"]
            
        restaurant.save()
        return Response({"message": "Compliance details updated successfully."}, status=status.HTTP_200_OK)


class OnboardingBranchSetupView(APIView):
    """Step 3: Create the first operational branch."""
    
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        if request.user.role != "ORGANIZATION_OWNER" or not request.user.restaurant_id:
            from rest_framework.exceptions import PermissionDenied
            raise PermissionDenied("Only restaurant owners can create branches.")

        serializer = OnboardingBranchSetupSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        restaurant = Restaurant.objects.get(id=request.user.restaurant_id)
        
        branch = Branch.objects.create(
            restaurant=restaurant,
            name=serializer.validated_data["branch_name"],
            address=serializer.validated_data["address"],
            phone=serializer.validated_data["phone"],
            manager_name=serializer.validated_data.get("manager_name", ""),
            business_hours=serializer.validated_data.get("business_hours", {}),
            is_active=True
        )
        
        # Automatically generate a QR code for the branch
        qr_data = f"pinesphere://branch/{branch.id}"
        img = qrcode.make(qr_data)
        buffer = io.BytesIO()
        img.save(buffer, format='PNG')
        file_name = f"branch_{branch.id}_qr.png"
        branch.qr_code.save(file_name, ContentFile(buffer.getvalue()), save=True)
        
        # Link the owner to this branch if they don't have one
        if not request.user.branch_id:
            request.user.branch_id = branch.id
            request.user.save(update_fields=['branch_id'])

        return Response({
            "message": "Branch created successfully.",
            "branch": {
                "id": str(branch.id),
                "name": branch.name,
                "qr_code": branch.qr_code.url if branch.qr_code else None
            }
        }, status=status.HTTP_201_CREATED)


class OnboardingHardwareSetupView(APIView):
    """Step 4: Configure hardware (Printers) and Payment Gateway."""
    
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        if request.user.role != "ORGANIZATION_OWNER":
            from rest_framework.exceptions import PermissionDenied
            raise PermissionDenied("Only restaurant owners can configure hardware.")

        serializer = OnboardingHardwareSetupSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        try:
            branch = Branch.objects.get(id=serializer.validated_data["branch_id"], restaurant_id=request.user.restaurant_id)
        except Branch.DoesNotExist:
            return Response({"message": "Branch not found."}, status=status.HTTP_404_NOT_FOUND)
            
        if "printer_ip_address" in serializer.validated_data:
            branch.printer_ip_address = serializer.validated_data["printer_ip_address"]
        if "payment_gateway_keys" in serializer.validated_data:
            branch.payment_gateway_keys = serializer.validated_data["payment_gateway_keys"]
            
        branch.save()
        return Response({"message": "Hardware and integrations configured."}, status=status.HTTP_200_OK)


class OnboardingMenuImportView(APIView):
    """Step 4b: Bulk import menu items via CSV."""
    
    permission_classes = [permissions.IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser]

    def post(self, request):
        if request.user.role != "ORGANIZATION_OWNER" or not request.user.restaurant_id:
            from rest_framework.exceptions import PermissionDenied
            raise PermissionDenied("Only restaurant owners can import menus.")

        file = request.FILES.get('file')
        if not file or not file.name.endswith('.csv'):
            return Response({"error": "Please provide a valid CSV file."}, status=status.HTTP_400_BAD_REQUEST)

        try:
            decoded_file = file.read().decode('utf-8')
            io_string = io.StringIO(decoded_file)
            reader = csv.DictReader(io_string)
            
            items_created = 0
            for row in reader:
                # Required: Category Name, Item Name, Base Price
                cat_name = row.get("Category", "").strip()
                item_name = row.get("Item", "").strip()
                base_price = row.get("Price", 0)
                
                if not cat_name or not item_name:
                    continue
                    
                category, _ = MenuCategory.objects.get_or_create(
                    restaurant_id=request.user.restaurant_id,
                    name=cat_name,
                    defaults={'description': f"{cat_name} category", 'is_active': True}
                )
                
                MenuItem.objects.create(
                    category=category,
                    name=item_name,
                    description=row.get("Description", ""),
                    base_price=base_price,
                    is_veg=str(row.get("Is Veg", "True")).lower() in ['true', '1', 'yes', 'y'],
                    is_active=True
                )
                items_created += 1

            return Response({"message": f"Successfully imported {items_created} menu items."}, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"error": f"Failed to parse CSV: {str(e)}"}, status=status.HTTP_400_BAD_REQUEST)

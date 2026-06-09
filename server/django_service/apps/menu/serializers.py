from rest_framework import serializers
from .models import MenuCategory, MenuItem, BranchItemPrice, ModifierGroup, ModifierOption

class MenuCategorySerializer(serializers.ModelSerializer):
    item_count = serializers.IntegerField(source='items.count', read_only=True)

    class Meta:
        model = MenuCategory
        fields = '__all__'
        read_only_fields = ('restaurant',)

class BranchItemPriceSerializer(serializers.ModelSerializer):
    class Meta:
        model = BranchItemPrice
        fields = '__all__'

class MenuItemSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    branch_prices = BranchItemPriceSerializer(many=True, read_only=True)
    
    # We can inject a specific branch price when fetching
    price = serializers.SerializerMethodField()
    is_available = serializers.SerializerMethodField()

    class Meta:
        model = MenuItem
        fields = '__all__'
        read_only_fields = ('restaurant',)

    def get_price(self, obj):
        request = self.context.get('request')
        branch_id = request.query_params.get('branch_id') if request else None
        
        if branch_id:
            # Check if there's an override for this branch
            branch_price = obj.branch_prices.filter(branch_id=branch_id).first()
            if branch_price:
                return branch_price.price
        return obj.base_price

    def get_is_available(self, obj):
        request = self.context.get('request')
        branch_id = request.query_params.get('branch_id') if request else None
        
        if branch_id:
            branch_price = obj.branch_prices.filter(branch_id=branch_id).first()
            if branch_price:
                return branch_price.is_available
        return obj.is_active

class ModifierOptionSerializer(serializers.ModelSerializer):
    class Meta:
        model = ModifierOption
        fields = '__all__'
        read_only_fields = ('group',)

class ModifierGroupSerializer(serializers.ModelSerializer):
    options = ModifierOptionSerializer(many=True, required=False)
    attached_dish_ids = serializers.JSONField(required=False, default=list)
    attached_count = serializers.SerializerMethodField()

    def get_attached_count(self, obj):
        return len(obj.attached_dish_ids) if obj.attached_dish_ids else 0

    class Meta:
        model = ModifierGroup
        fields = '__all__'
        read_only_fields = ('restaurant',)

    def create(self, validated_data):
        options_data = self.initial_data.get('options', [])
        if 'options' in validated_data:
            validated_data.pop('options')
            
        group = ModifierGroup.objects.create(**validated_data)
            
        for option_data in options_data:
            ModifierOption.objects.create(group=group, **option_data)
            
        return group

    def update(self, instance, validated_data):
        options_data = self.initial_data.get('options', [])
        if 'options' in validated_data:
            validated_data.pop('options')
            
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        
        # Keep track of updated option ids to delete the removed ones
        updated_option_ids = []
        for option_data in options_data:
            option_id = option_data.get('id')
            if option_id:
                option = ModifierOption.objects.filter(id=option_id, group=instance).first()
                if option:
                    option.name = option_data.get('name', option.name)
                    option.price = option_data.get('price', option.price)
                    option.is_available = option_data.get('is_available', option.is_available)
                    option.save()
                    updated_option_ids.append(option.id)
            else:
                new_option = ModifierOption.objects.create(group=instance, **option_data)
                updated_option_ids.append(new_option.id)
                
        # Delete options not sent in update
        ModifierOption.objects.filter(group=instance).exclude(id__in=updated_option_ids).delete()
        
        return instance

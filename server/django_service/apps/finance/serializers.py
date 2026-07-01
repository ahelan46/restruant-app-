from rest_framework import serializers
from .models import Expense, CashRegisterSession, CashMovement, PaymentTransaction

class ExpenseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Expense
        fields = '__all__'
        read_only_fields = ('created_at', 'created_by')

class CashMovementSerializer(serializers.ModelSerializer):
    class Meta:
        model = CashMovement
        fields = '__all__'
        read_only_fields = ('created_at',)

class CashRegisterSessionSerializer(serializers.ModelSerializer):
    movements = CashMovementSerializer(many=True, read_only=True)
    
    class Meta:
        model = CashRegisterSession
        fields = '__all__'
        read_only_fields = ('opened_at', 'closed_at', 'opened_by', 'closed_by')

class PaymentTransactionSerializer(serializers.ModelSerializer):
    class Meta:
        model = PaymentTransaction
        fields = '__all__'
        read_only_fields = ('created_at',)

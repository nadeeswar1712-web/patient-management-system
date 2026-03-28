from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import Doctor

User = get_user_model()


class DoctorUserSerializer(serializers.ModelSerializer):
    """Nested user info inside doctor response."""
    class Meta:
        model  = User
        fields = ('id', 'username', 'email', 'first_name', 'last_name', 'phone')


class DoctorSerializer(serializers.ModelSerializer):
    """Full doctor profile serializer (read)."""
    user = DoctorUserSerializer(read_only=True)

    class Meta:
        model  = Doctor
        fields = '__all__'


class DoctorCreateSerializer(serializers.ModelSerializer):
    """Doctor profile creation/update serializer."""

    class Meta:
        model  = Doctor
        fields = (
            'user', 'specialty', 'qualification', 'experience_years',
            'bio', 'consultation_fee', 'available_days',
            'available_from', 'available_to', 'is_available',
        )

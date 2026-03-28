from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import Patient

User = get_user_model()


class PatientUserSerializer(serializers.ModelSerializer):
    """Nested user info inside patient response."""
    class Meta:
        model  = User
        fields = ('id', 'username', 'email', 'first_name', 'last_name', 'phone')


class PatientSerializer(serializers.ModelSerializer):
    """Full patient profile serializer (read)."""
    user = PatientUserSerializer(read_only=True)

    class Meta:
        model  = Patient
        fields = '__all__'


class PatientCreateSerializer(serializers.ModelSerializer):
    """Patient profile creation/update serializer."""

    class Meta:
        model  = Patient
        fields = (
            'user', 'date_of_birth', 'gender', 'address',
            'blood_group', 'allergies', 'medical_notes',
        )

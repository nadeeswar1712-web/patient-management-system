from django.contrib.auth import get_user_model
from rest_framework import serializers
from rest_framework_simplejwt.tokens import RefreshToken

User = get_user_model()


class UserSerializer(serializers.ModelSerializer):
    """Serialize full user profile details."""

    class Meta:
        model  = User
        fields = ('id', 'username', 'email', 'first_name', 'last_name', 'role', 'phone')
        read_only_fields = ('id',)


class RegisterSerializer(serializers.ModelSerializer):
    """Serialize new user registration with password confirmation."""

    password  = serializers.CharField(write_only=True, min_length=8)
    password2 = serializers.CharField(write_only=True, label='Confirm Password')

    class Meta:
        model  = User
        fields = ('username', 'email', 'first_name', 'last_name', 'role', 'phone', 'password', 'password2')

    def validate(self, attrs):
        if attrs['password'] != attrs.pop('password2'):
            raise serializers.ValidationError({"password": "Passwords do not match."})
        return attrs

    def create(self, validated_data):
        user = User.objects.create_user(**validated_data)
        return user


class LoginSerializer(serializers.Serializer):
    """Serialize login credentials."""

    username = serializers.CharField()
    password = serializers.CharField(write_only=True)


class TokenResponseSerializer(serializers.Serializer):
    """Serialize JWT token pair with user details."""

    access  = serializers.CharField()
    refresh = serializers.CharField()
    user    = UserSerializer()

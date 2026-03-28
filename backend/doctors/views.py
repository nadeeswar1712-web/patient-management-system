from rest_framework import viewsets, permissions, filters
from .models import Doctor
from .serializers import DoctorSerializer, DoctorCreateSerializer


class DoctorViewSet(viewsets.ModelViewSet):
    """
    CRUD ViewSet for Doctor profiles.
    - List, retrieve, create, update, delete doctors.
    - Search by name or specialty.
    """
    queryset           = Doctor.objects.select_related('user').all()
    permission_classes = [permissions.IsAuthenticated]
    filter_backends    = [filters.SearchFilter, filters.OrderingFilter]
    search_fields      = ['user__first_name', 'user__last_name', 'specialty', 'qualification']
    ordering_fields    = ['specialty', 'experience_years', 'consultation_fee']
    ordering           = ['specialty']

    def get_serializer_class(self):
        if self.action in ('create', 'update', 'partial_update'):
            return DoctorCreateSerializer
        return DoctorSerializer

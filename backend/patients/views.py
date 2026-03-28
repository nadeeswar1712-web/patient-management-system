from rest_framework import viewsets, permissions, filters
from .models import Patient
from .serializers import PatientSerializer, PatientCreateSerializer


class PatientViewSet(viewsets.ModelViewSet):
    """
    CRUD ViewSet for Patient profiles.
    - List, retrieve, create, update, delete patients.
    """
    queryset         = Patient.objects.select_related('user').all()
    permission_classes = [permissions.IsAuthenticated]
    filter_backends  = [filters.SearchFilter, filters.OrderingFilter]
    search_fields    = ['user__first_name', 'user__last_name', 'user__email', 'blood_group']
    ordering_fields  = ['created_at', 'user__first_name']
    ordering         = ['-created_at']

    def get_serializer_class(self):
        if self.action in ('create', 'update', 'partial_update'):
            return PatientCreateSerializer
        return PatientSerializer

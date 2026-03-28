from rest_framework import viewsets, permissions, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from drf_spectacular.utils import extend_schema

from .models import Appointment
from .serializers import (
    AppointmentSerializer,
    AppointmentCreateSerializer,
    AppointmentStatusSerializer,
)


class AppointmentViewSet(viewsets.ModelViewSet):
    """
    CRUD ViewSet for Appointments.
    - List, retrieve, create, update, delete appointments.
    - Custom action: PATCH /appointments/{id}/update_status/
    - Search by patient/doctor name and filter by status.
    """
    queryset = Appointment.objects.select_related(
        'patient__user', 'doctor__user', 'created_by'
    ).all()
    permission_classes = [permissions.IsAuthenticated]
    filter_backends    = [filters.SearchFilter, filters.OrderingFilter]
    search_fields      = [
        'patient__user__first_name', 'patient__user__last_name',
        'doctor__user__first_name', 'doctor__specialty',
        'status',
    ]
    ordering_fields    = ['date', 'time', 'status', 'created_at']
    ordering           = ['-date', '-time']

    def get_serializer_class(self):
        if self.action in ('create', 'update', 'partial_update'):
            return AppointmentCreateSerializer
        return AppointmentSerializer

    def perform_create(self, serializer):
        """Automatically assign the current user as creator."""
        serializer.save(created_by=self.request.user)

    @extend_schema(request=AppointmentStatusSerializer, responses={200: AppointmentSerializer})
    @action(detail=True, methods=['patch'], url_path='update_status')
    def update_status(self, request, pk=None):
        """
        PATCH /api/appointments/{id}/update_status/
        Update only the status of an appointment.
        """
        appointment = self.get_object()
        serializer  = AppointmentStatusSerializer(appointment, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(AppointmentSerializer(appointment).data)

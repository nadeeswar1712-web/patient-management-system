"""
Dashboard statistics API endpoint.
Returns summary counts for the admin dashboard.
"""

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from drf_spectacular.utils import extend_schema, OpenApiResponse

from patients.models import Patient
from doctors.models import Doctor
from appointments.models import Appointment


@extend_schema(
    responses={
        200: OpenApiResponse(description="Dashboard summary statistics")
    }
)
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def dashboard_stats(request):
    """
    GET /api/dashboard/
    Returns a summary of key stats for the admin dashboard:
    - Total patients
    - Total doctors
    - Total appointments
    - Appointments by status (pending, confirmed, completed, cancelled)
    - Today's appointments
    """
    from django.utils import timezone
    today = timezone.now().date()

    total_patients     = Patient.objects.count()
    total_doctors      = Doctor.objects.count()
    total_appointments = Appointment.objects.count()

    # Appointments by status
    appointments_by_status = {
        'pending':   Appointment.objects.filter(status='pending').count(),
        'confirmed': Appointment.objects.filter(status='confirmed').count(),
        'completed': Appointment.objects.filter(status='completed').count(),
        'cancelled': Appointment.objects.filter(status='cancelled').count(),
    }

    # Today's appointments
    todays_appointments = Appointment.objects.filter(date=today).count()

    # Available doctors
    available_doctors = Doctor.objects.filter(is_available=True).count()

    return Response({
        'total_patients':        total_patients,
        'total_doctors':         total_doctors,
        'total_appointments':    total_appointments,
        'appointments_by_status': appointments_by_status,
        'todays_appointments':   todays_appointments,
        'available_doctors':     available_doctors,
    })

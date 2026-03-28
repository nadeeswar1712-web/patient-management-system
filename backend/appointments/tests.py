from django.test import TestCase
from django.contrib.auth import get_user_model
from rest_framework.test import APIClient
from rest_framework import status
from patients.models import Patient
from doctors.models import Doctor
from .models import Appointment
import datetime

User = get_user_model()


class AppointmentTests(TestCase):
    """Tests for Appointment CRUD and status update endpoints."""

    def setUp(self):
        self.client = APIClient()
        self.admin = User.objects.create_user(
            username='admin', password='AdminPass123', role='admin'
        )
        self.client.force_authenticate(user=self.admin)

        # Create patient
        pat_user = User.objects.create_user(username='pat1', password='Pass123', role='patient')
        self.patient = Patient.objects.create(user=pat_user, gender='female')

        # Create doctor
        doc_user = User.objects.create_user(username='doc1', password='Pass123', role='doctor')
        self.doctor = Doctor.objects.create(user=doc_user, specialty='Cardiology')

        self.appointment = Appointment.objects.create(
            patient=self.patient,
            doctor=self.doctor,
            date=datetime.date(2026, 4, 1),
            time=datetime.time(10, 0),
            status='pending',
            created_by=self.admin,
        )

    def test_list_appointments(self):
        """Authenticated user can list appointments."""
        response = self.client.get('/api/appointments/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_retrieve_appointment(self):
        """Can retrieve a specific appointment."""
        response = self.client.get(f'/api/appointments/{self.appointment.id}/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['status'], 'pending')

    def test_create_appointment(self):
        """Can create an appointment."""
        payload = {
            'patient': self.patient.id,
            'doctor':  self.doctor.id,
            'date':    '2026-05-01',
            'time':    '11:00:00',
            'reason':  'Annual checkup',
        }
        response = self.client.post('/api/appointments/', payload)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

    def test_double_booking_prevented(self):
        """Creating a duplicate appointment (same doctor/date/time) fails."""
        payload = {
            'patient': self.patient.id,
            'doctor':  self.doctor.id,
            'date':    '2026-04-01',
            'time':    '10:00:00',   # Same as setUp appointment
            'reason':  'Duplicate',
        }
        response = self.client.post('/api/appointments/', payload)
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_update_status(self):
        """Can update appointment status via update_status action."""
        response = self.client.patch(
            f'/api/appointments/{self.appointment.id}/update_status/',
            {'status': 'confirmed'},
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.appointment.refresh_from_db()
        self.assertEqual(self.appointment.status, 'confirmed')

    def test_dashboard_stats(self):
        """Dashboard endpoint returns expected keys."""
        response = self.client.get('/api/dashboard/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('total_patients', response.data)
        self.assertIn('total_doctors', response.data)
        self.assertIn('total_appointments', response.data)
        self.assertIn('appointments_by_status', response.data)

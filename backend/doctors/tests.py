from django.test import TestCase
from django.contrib.auth import get_user_model
from rest_framework.test import APIClient
from rest_framework import status
from .models import Doctor

User = get_user_model()


class DoctorTests(TestCase):
    """Tests for Doctor CRUD endpoints."""

    def setUp(self):
        self.client = APIClient()
        self.admin = User.objects.create_user(
            username='admin', password='AdminPass123', role='admin'
        )
        self.client.force_authenticate(user=self.admin)
        self.doc_user = User.objects.create_user(
            username='drsmith', first_name='John', last_name='Smith',
            password='DocPass123', role='doctor'
        )
        self.doctor = Doctor.objects.create(
            user=self.doc_user,
            specialty='Cardiology',
            experience_years=10,
            consultation_fee=150.00,
        )

    def test_list_doctors(self):
        """Authenticated user can list doctors."""
        response = self.client.get('/api/doctors/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_retrieve_doctor(self):
        """Can retrieve a specific doctor by ID."""
        response = self.client.get(f'/api/doctors/{self.doctor.id}/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['specialty'], 'Cardiology')

    def test_create_doctor(self):
        """Can create a new doctor profile."""
        new_user = User.objects.create_user(
            username='drpatel', password='Pass123', role='doctor'
        )
        payload = {
            'user': new_user.id,
            'specialty': 'Neurology',
            'experience_years': 5,
            'consultation_fee': '120.00',
        }
        response = self.client.post('/api/doctors/', payload)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

    def test_search_by_specialty(self):
        """Can search doctors by specialty."""
        response = self.client.get('/api/doctors/?search=Cardiology')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertGreaterEqual(len(response.data['results']), 1)

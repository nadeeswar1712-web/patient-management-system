from django.test import TestCase
from django.contrib.auth import get_user_model
from rest_framework.test import APIClient
from rest_framework import status
from .models import Patient

User = get_user_model()


class PatientTests(TestCase):
    """Tests for Patient CRUD endpoints."""

    def setUp(self):
        self.client = APIClient()
        self.admin = User.objects.create_user(
            username='admin', password='AdminPass123', role='admin'
        )
        self.client.force_authenticate(user=self.admin)
        self.user = User.objects.create_user(
            username='patient1', first_name='John', last_name='Doe',
            password='PatPass123', role='patient'
        )
        self.patient = Patient.objects.create(
            user=self.user,
            gender='male',
            blood_group='O+',
        )

    def test_list_patients(self):
        """Authenticated user can list patients."""
        response = self.client.get('/api/patients/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_retrieve_patient(self):
        """Can retrieve a specific patient by ID."""
        response = self.client.get(f'/api/patients/{self.patient.id}/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['blood_group'], 'O+')

    def test_create_patient(self):
        """Can create a new patient profile."""
        new_user = User.objects.create_user(
            username='patient2', password='Pass123', role='patient'
        )
        payload = {'user': new_user.id, 'gender': 'female', 'blood_group': 'A+'}
        response = self.client.post('/api/patients/', payload)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

    def test_delete_patient(self):
        """Can delete a patient profile."""
        response = self.client.delete(f'/api/patients/{self.patient.id}/')
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)

    def test_unauthenticated_access_denied(self):
        """Unauthenticated requests are rejected."""
        self.client.force_authenticate(user=None)
        response = self.client.get('/api/patients/')
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

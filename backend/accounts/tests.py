from django.test import TestCase
from django.contrib.auth import get_user_model
from rest_framework.test import APIClient
from rest_framework import status

User = get_user_model()


class AuthTests(TestCase):
    """Tests for authentication endpoints."""

    def setUp(self):
        self.client = APIClient()
        self.register_url = '/api/auth/register/'
        self.login_url    = '/api/auth/login/'
        self.me_url       = '/api/auth/me/'

    def test_register_new_user(self):
        """A new user can register successfully."""
        payload = {
            'username':  'testuser',
            'email':     'test@example.com',
            'first_name': 'Test',
            'last_name': 'User',
            'password':  'SecurePass123',
            'password2': 'SecurePass123',
            'role':      'patient',
        }
        response = self.client.post(self.register_url, payload)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertIn('access', response.data)
        self.assertIn('refresh', response.data)
        self.assertIn('user', response.data)

    def test_register_password_mismatch(self):
        """Registration fails when passwords do not match."""
        payload = {
            'username':  'testuser2',
            'email':     'test2@example.com',
            'password':  'SecurePass123',
            'password2': 'WrongPass456',
            'role':      'patient',
        }
        response = self.client.post(self.register_url, payload)
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_login_valid_credentials(self):
        """A registered user can log in and receive tokens."""
        User.objects.create_user(username='loginuser', password='TestPass123', role='patient')
        response = self.client.post(self.login_url, {'username': 'loginuser', 'password': 'TestPass123'})
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('access', response.data)

    def test_login_invalid_credentials(self):
        """Login returns 401 for wrong credentials."""
        response = self.client.post(self.login_url, {'username': 'nobody', 'password': 'WrongPass'})
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_me_requires_auth(self):
        """The /me endpoint requires authentication."""
        response = self.client.get(self.me_url)
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_me_returns_user_data(self):
        """Authenticated user gets their profile from /me."""
        user = User.objects.create_user(username='meuser', password='TestPass123', role='patient')
        self.client.force_authenticate(user=user)
        response = self.client.get(self.me_url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['username'], 'meuser')

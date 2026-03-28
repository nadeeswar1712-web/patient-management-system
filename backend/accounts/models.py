from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    """
    Custom User model extending Django's AbstractUser.
    Adds a role field to differentiate admin, patients, and doctors.
    """

    class Role(models.TextChoices):
        ADMIN   = 'admin',   'Admin'
        PATIENT = 'patient', 'Patient'
        DOCTOR  = 'doctor',  'Doctor'

    role  = models.CharField(max_length=10, choices=Role.choices, default=Role.PATIENT)
    phone = models.CharField(max_length=20, blank=True, null=True)

    def __str__(self):
        return f"{self.get_full_name() or self.username} ({self.role})"

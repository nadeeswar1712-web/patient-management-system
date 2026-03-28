from django.db import models
from django.conf import settings


class Patient(models.Model):
    """Patient profile linked to a User account."""

    class Gender(models.TextChoices):
        MALE       = 'male',       'Male'
        FEMALE     = 'female',     'Female'
        OTHER      = 'other',      'Other'
        PREFER_NOT = 'prefer_not', 'Prefer not to say'

    user       = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='patient_profile',
    )
    date_of_birth = models.DateField(null=True, blank=True)
    gender        = models.CharField(max_length=15, choices=Gender.choices, blank=True)
    address       = models.TextField(blank=True)
    blood_group   = models.CharField(max_length=5, blank=True)
    allergies     = models.TextField(blank=True, help_text='Known allergies')
    medical_notes = models.TextField(blank=True, help_text='Additional medical notes')
    created_at    = models.DateTimeField(auto_now_add=True)
    updated_at    = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Patient: {self.user.get_full_name() or self.user.username}"

    class Meta:
        ordering = ['-created_at']

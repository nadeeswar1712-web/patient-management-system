from django.db import models
from django.conf import settings


class Doctor(models.Model):
    """Doctor profile linked to a User account."""

    DAYS_OF_WEEK = [
        ('mon', 'Monday'),
        ('tue', 'Tuesday'),
        ('wed', 'Wednesday'),
        ('thu', 'Thursday'),
        ('fri', 'Friday'),
        ('sat', 'Saturday'),
        ('sun', 'Sunday'),
    ]

    user            = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='doctor_profile',
    )
    specialty       = models.CharField(max_length=100)
    qualification   = models.CharField(max_length=200, blank=True)
    experience_years = models.PositiveIntegerField(default=0)
    bio             = models.TextField(blank=True)
    consultation_fee = models.DecimalField(max_digits=8, decimal_places=2, default=0.00)
    available_days  = models.JSONField(
        default=list,
        help_text='List of available days, e.g. ["mon", "tue", "wed"]'
    )
    available_from  = models.TimeField(null=True, blank=True, help_text='Start time')
    available_to    = models.TimeField(null=True, blank=True, help_text='End time')
    is_available    = models.BooleanField(default=True)
    created_at      = models.DateTimeField(auto_now_add=True)
    updated_at      = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Dr. {self.user.get_full_name() or self.user.username} — {self.specialty}"

    class Meta:
        ordering = ['specialty', 'user__first_name']

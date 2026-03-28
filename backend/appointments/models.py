from django.db import models
from django.conf import settings


class Appointment(models.Model):
    """Appointment between a Patient and a Doctor."""

    class Status(models.TextChoices):
        PENDING   = 'pending',   'Pending'
        CONFIRMED = 'confirmed', 'Confirmed'
        COMPLETED = 'completed', 'Completed'
        CANCELLED = 'cancelled', 'Cancelled'

    patient     = models.ForeignKey(
        'patients.Patient',
        on_delete=models.CASCADE,
        related_name='appointments',
    )
    doctor      = models.ForeignKey(
        'doctors.Doctor',
        on_delete=models.CASCADE,
        related_name='appointments',
    )
    date        = models.DateField()
    time        = models.TimeField()
    status      = models.CharField(
        max_length=15,
        choices=Status.choices,
        default=Status.PENDING,
    )
    reason      = models.TextField(blank=True, help_text='Reason for appointment')
    notes       = models.TextField(blank=True, help_text='Doctor notes')
    created_by  = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        related_name='created_appointments',
    )
    created_at  = models.DateTimeField(auto_now_add=True)
    updated_at  = models.DateTimeField(auto_now=True)

    def __str__(self):
        return (
            f"Appt #{self.id} — {self.patient} with {self.doctor} "
            f"on {self.date} at {self.time} [{self.status}]"
        )

    class Meta:
        ordering = ['-date', '-time']
        unique_together = [['doctor', 'date', 'time']]  # No double booking

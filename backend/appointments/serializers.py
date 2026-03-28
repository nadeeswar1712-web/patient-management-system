from rest_framework import serializers
from .models import Appointment
from patients.serializers import PatientSerializer
from doctors.serializers import DoctorSerializer


class AppointmentSerializer(serializers.ModelSerializer):
    """Full appointment serializer with nested patient and doctor (read)."""
    patient = PatientSerializer(read_only=True)
    doctor  = DoctorSerializer(read_only=True)

    class Meta:
        model  = Appointment
        fields = '__all__'


class AppointmentCreateSerializer(serializers.ModelSerializer):
    """Appointment creation/update serializer (write)."""

    class Meta:
        model  = Appointment
        fields = ('patient', 'doctor', 'date', 'time', 'reason', 'notes', 'status')

    def validate(self, attrs):
        """Prevent double-booking: same doctor, date, and time."""
        doctor = attrs.get('doctor')
        date   = attrs.get('date')
        time   = attrs.get('time')

        qs = Appointment.objects.filter(doctor=doctor, date=date, time=time)
        # Exclude the current instance if updating
        if self.instance:
            qs = qs.exclude(pk=self.instance.pk)

        if qs.exists():
            raise serializers.ValidationError(
                "This doctor already has an appointment at the selected date and time."
            )
        return attrs


class AppointmentStatusSerializer(serializers.ModelSerializer):
    """Serializer for updating appointment status only."""

    class Meta:
        model  = Appointment
        fields = ('status',)

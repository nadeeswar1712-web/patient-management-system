from django.contrib import admin
from .models import Appointment


@admin.register(Appointment)
class AppointmentAdmin(admin.ModelAdmin):
    list_display  = ('id', 'patient', 'doctor', 'date', 'time', 'status', 'created_at')
    list_filter   = ('status', 'date', 'doctor__specialty')
    search_fields = (
        'patient__user__first_name', 'patient__user__last_name',
        'doctor__user__first_name', 'doctor__specialty',
    )
    ordering      = ('-date', '-time')
    readonly_fields = ('created_at', 'updated_at', 'created_by')

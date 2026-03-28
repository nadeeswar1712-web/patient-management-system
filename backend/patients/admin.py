from django.contrib import admin
from .models import Patient


@admin.register(Patient)
class PatientAdmin(admin.ModelAdmin):
    list_display  = ('user', 'date_of_birth', 'gender', 'blood_group', 'created_at')
    list_filter   = ('gender', 'blood_group')
    search_fields = ('user__username', 'user__email', 'user__first_name', 'user__last_name')
    ordering      = ('-created_at',)

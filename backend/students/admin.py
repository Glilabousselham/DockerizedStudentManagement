from django.contrib import admin
from .models import Student


@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    list_display = ("cne", "first_name", "last_name", "major", "status", "enrollment_date")
    search_fields = ("cne", "first_name", "last_name", "email")
    list_filter = ("major", "status")

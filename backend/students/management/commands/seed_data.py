import os
from datetime import date
from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand
from students.models import Student

User = get_user_model()


class Command(BaseCommand):
    help = "Seed default admin account and sample students."

    def handle(self, *args, **options):
        admin_user = os.environ.get("DEFAULT_ADMIN_USER", "admin")
        admin_pass = os.environ.get("DEFAULT_ADMIN_PASSWORD", "admin123")

        if not User.objects.filter(username=admin_user).exists():
            User.objects.create_superuser(
                username=admin_user,
                email="admin@campus.ma",
                password=admin_pass,
                first_name="Admin",
                last_name="User",
            )
            self.stdout.write(self.style.SUCCESS(f"Created admin user: {admin_user}"))

        sample_students = [
            {
                "first_name": "Bousselham",
                "last_name": "Glila",
                "cne": "AB123456",
                "email": "bousselham.glila@cloud.com",
                "major": "Cloud Computing",
                "enrollment_date": date(2024, 9, 15),
                "status": Student.Status.ACTIVE,
            },
            
        ]

        created_count = 0
        for data in sample_students:
            _, created = Student.objects.get_or_create(cne=data["cne"], defaults=data)
            if created:
                created_count += 1

        if created_count:
            self.stdout.write(self.style.SUCCESS(f"Seeded {created_count} sample students."))

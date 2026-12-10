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
                "first_name": "Youssef",
                "last_name": "El Amrani",
                "cne": "R130456789",
                "email": "youssef.elamrani@campus.ma",
                "major": "Cloud Computing",
                "enrollment_date": date(2024, 9, 15),
                "status": Student.Status.ACTIVE,
            },
            {
                "first_name": "Salma",
                "last_name": "Bennani",
                "cne": "R130987654",
                "email": "salma.bennani@campus.ma",
                "major": "Cloud Computing",
                "enrollment_date": date(2024, 9, 15),
                "status": Student.Status.ACTIVE,
            },
            {
                "first_name": "Amine",
                "last_name": "Tazi",
                "cne": "G134561230",
                "email": "amine.tazi@campus.ma",
                "major": "Data Science",
                "enrollment_date": date(2023, 9, 18),
                "status": Student.Status.ACTIVE,
            },
            {
                "first_name": "Kenza",
                "last_name": "Chraibi",
                "cne": "D138765432",
                "email": "kenza.chraibi@campus.ma",
                "major": "Cybersecurity",
                "enrollment_date": date(2022, 9, 12),
                "status": Student.Status.GRADUATED,
            },
            {
                "first_name": "Omar",
                "last_name": "Fassi",
                "cne": "R131122334",
                "email": "omar.fassi@campus.ma",
                "major": "Computer Science",
                "enrollment_date": date(2024, 9, 15),
                "status": Student.Status.ACTIVE,
            },
            {
                "first_name": "Nadia",
                "last_name": "Berrada",
                "cne": "R132233445",
                "email": "nadia.berrada@campus.ma",
                "major": "Data Science",
                "enrollment_date": date(2023, 9, 18),
                "status": Student.Status.ACTIVE,
            },
            {
                "first_name": "Hamza",
                "last_name": "Idrissi",
                "cne": "D135566778",
                "email": "hamza.idrissi@campus.ma",
                "major": "Cybersecurity",
                "enrollment_date": date(2022, 9, 12),
                "status": Student.Status.GRADUATED,
            },
            {
                "first_name": "Ines",
                "last_name": "Alami",
                "cne": "R139988776",
                "email": "ines.alami@campus.ma",
                "major": "Computer Science",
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

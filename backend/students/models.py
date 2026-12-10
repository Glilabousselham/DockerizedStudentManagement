from django.db import models


class Student(models.Model):
    class Status(models.TextChoices):
        ACTIVE = "ACTIVE", "Active"
        GRADUATED = "GRADUATED", "Graduated"

    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    cne = models.CharField(max_length=32, unique=True, db_index=True)
    email = models.EmailField(unique=True)
    major = models.CharField(max_length=100, db_index=True)
    enrollment_date = models.DateField()
    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.ACTIVE,
        db_index=True,
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at", "last_name"]

    def __str__(self) -> str:
        return f"{self.first_name} {self.last_name} ({self.cne})"

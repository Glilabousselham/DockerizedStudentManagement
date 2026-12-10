from django.db.models import Count, Q
from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Student
from .serializers import StudentSerializer


class MeView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        return Response(
            {
                "id": user.id,
                "username": user.username,
                "email": user.email,
            }
        )


class StudentViewSet(viewsets.ModelViewSet):
    serializer_class = StudentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        queryset = Student.objects.all()
        search = self.request.query_params.get("search", "").strip()
        major = self.request.query_params.get("major", "").strip()
        status = self.request.query_params.get("status", "").strip()

        if search:
            queryset = queryset.filter(
                Q(first_name__icontains=search)
                | Q(last_name__icontains=search)
                | Q(cne__icontains=search)
                | Q(email__icontains=search)
                | Q(major__icontains=search)
            )
        if major:
            queryset = queryset.filter(major__iexact=major)
        if status:
            queryset = queryset.filter(status__iexact=status)
        return queryset

    @action(detail=False, methods=["get"])
    def stats(self, request):
        total = Student.objects.count()
        active = Student.objects.filter(status=Student.Status.ACTIVE).count()
        graduated = Student.objects.filter(status=Student.Status.GRADUATED).count()
        by_major = list(
            Student.objects.values("major")
            .annotate(count=Count("id"))
            .order_by("-count", "major")
        )
        return Response(
            {
                "total": total,
                "active": active,
                "graduated": graduated,
                "by_major": by_major,
            }
        )

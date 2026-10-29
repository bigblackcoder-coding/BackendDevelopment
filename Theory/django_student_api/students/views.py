from django.http import JsonResponse
from .models import Student


def health_check(request):
    return JsonResponse(
        {
            "status": "ok",
            "message": "Student API is running"
        },
        status=200
    )


def student_list(request):
    students = Student.objects.all()

    data = []

    for student in students:
        data.append(
            {
                "id": student.id,
                "name": student.name,
                "email": student.email,
            }
        )

    return JsonResponse(
        {
            "students": data
        },
        status=200
    )


def student_detail(request, student_id):
    try:
        student = Student.objects.get(id=student_id)

        return JsonResponse(
            {
                "student_id": student.id,
                "name": student.name,
                "email": student.email,
            },
            status=200
        )

    except Student.DoesNotExist:
        return JsonResponse(
            {
                "error": "Student not found"
            },
            status=404
        )
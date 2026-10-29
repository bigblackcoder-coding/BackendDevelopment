import requests

from django.test import TestCase, SimpleTestCase
from django.urls import reverse
from unittest.mock import patch

from .models import Student
from .utils import get_external_data


# =========================================================
# TEST 1: HEALTH ENDPOINT
# =========================================================

class StudentAPITest(TestCase):

    def test_health_endpoint(self):
        response = self.client.get(
            reverse("health-check")
        )

        self.assertEqual(
            response.status_code,
            200
        )

        self.assertEqual(
            response.json()["status"],
            "ok"
        )


# =========================================================
# TEST 2: STUDENT LIST ENDPOINT
# =========================================================

class StudentListTest(TestCase):

    def setUp(self):
        Student.objects.create(
            name="Aarav",
            email="aarav@example.com"
        )

        Student.objects.create(
            name="Riya",
            email="riya@example.com"
        )

    def test_student_list(self):
        response = self.client.get(
            reverse("student-list")
        )

        self.assertEqual(
            response.status_code,
            200
        )

        self.assertEqual(
            len(response.json()["students"]),
            2
        )


# =========================================================
# TEST 3: STUDENT DETAIL ENDPOINT
# =========================================================

class StudentRouteTest(TestCase):

    def test_student_detail(self):
        student = Student.objects.create(
            name="Aarav",
            email="aarav@example.com"
        )

        response = self.client.get(
            reverse(
                "student-detail",
                kwargs={
                    "student_id": student.id
                }
            )
        )

        self.assertEqual(
            response.status_code,
            200
        )

        self.assertEqual(
            response.json()["student_id"],
            student.id
        )

        self.assertEqual(
            response.json()["name"],
            "Aarav"
        )


# =========================================================
# TEST 4: STUDENT NOT FOUND / FAILURE CASE
# =========================================================

class StudentNotFoundTest(TestCase):

    def test_student_not_found(self):
        response = self.client.get(
            reverse(
                "student-detail",
                kwargs={
                    "student_id": 999
                }
            )
        )

        self.assertEqual(
            response.status_code,
            404
        )

        self.assertEqual(
            response.json()["error"],
            "Student not found"
        )


# =========================================================
# TEST 5: STUDENT MODEL
# =========================================================

class StudentModelTest(TestCase):

    def test_student_creation(self):
        student = Student.objects.create(
            name="Garvit",
            email="garvit@example.com"
        )

        self.assertEqual(
            student.name,
            "Garvit"
        )

        self.assertEqual(
            student.email,
            "garvit@example.com"
        )

        self.assertEqual(
            str(student),
            "Garvit"
        )


# =========================================================
# TEST 6 & 7: EXTERNAL SERVICE USING MOCK
# =========================================================

class ExternalServiceTest(SimpleTestCase):

    @patch("students.utils.requests.get")
    def test_success_returns_data(self, mock_get):
        mock_get.return_value.json.return_value = {
            "name": "Aarav"
        }

        mock_get.return_value.raise_for_status.return_value = None

        result = get_external_data(1)

        self.assertEqual(
            result["data"]["name"],
            "Aarav"
        )

        self.assertIsNone(
            result["error"]
        )


    @patch("students.utils.requests.get")
    def test_timeout_returns_safe_error(self, mock_get):
        mock_get.side_effect = requests.Timeout

        result = get_external_data(1)

        self.assertIsNone(
            result["data"]
        )

        self.assertEqual(
            result["error"],
            "External service timed out"
        )
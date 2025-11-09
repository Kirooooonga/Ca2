from django.db import models
from django.conf import settings


class Government(models.Model):
    """Represents a government body that oversees institutions and businesses."""
    name = models.CharField(max_length=255, unique=True)
    code = models.CharField(max_length=100, unique=True)
    contact_email = models.EmailField(blank=True, null=True)
    address = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    officials = models.ManyToManyField(
        settings.AUTH_USER_MODEL,
        blank=True,
        related_name='governments'
    )

    def __str__(self):
        return f"{self.name} ({self.code})"


class Business(models.Model):
    """Represents a registered business entity."""
    government = models.ForeignKey(
        Government,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='businesses'
    )
    name = models.CharField(max_length=255)
    registration_number = models.CharField(max_length=100, unique=True)
    contact_email = models.EmailField(blank=True, null=True)
    address = models.TextField(blank=True)
    staff = models.ManyToManyField(
        settings.AUTH_USER_MODEL,
        blank=True,
        related_name='businesses'
    )
    registered_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='businesses_registered'
    )
    registered_at = models.DateTimeField(auto_now_add=True)
    verified = models.BooleanField(default=False)
    verified_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='businesses_verified'
    )
    verified_at = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return f"{self.name} ({self.registration_number})"

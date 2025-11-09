from rest_framework import serializers
from core.models import OwnerProfile
from django.contrib.auth.models import User
from core.models import OwnerProfile as Owner, VerificationRequest
from core.models import Institution
from government.models import Government
from django.utils import timezone
import random
# Adjust or add import for HR model if it exists elsewhere
# from frontend.models import HR


class UserSerializer(serializers.ModelSerializer):
    """Base serializer for all users"""
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name']


class OwnerSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)

    class Meta:
        model = Owner
        fields = ['id', 'user', 'id_number', 'phone', 'address']  # adjust these fields to match your model


class InstitutionSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)

    class Meta:
        model = Institution
        fields = ['id', 'user', 'name', 'registration_number', 'verified']  


class GovernmentSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)

    class Meta:
        model = Government
        fields = ['id', 'user', 'department', 'position']

class RegisterSerializer(serializers.Serializer):
    id_no = serializers.CharField(max_length=50)
    full_name = serializers.CharField(max_length=255)
    mobile = serializers.CharField(max_length=30)
    email = serializers.EmailField()

    def create(self, validated_data):
        id_no = validated_data['id_no']
        full_name = validated_data['full_name']
        mobile = validated_data['mobile']
        email = validated_data['email']

        user, created = User.objects.get_or_create(
            username=id_no,
            defaults={'first_name': full_name.split()[0] if full_name else '', 'email': email}
        )

        owner, _ = OwnerProfile.objects.get_or_create(
            id_no=id_no,
            defaults={'full_name': full_name, 'mobile': mobile, 'email': email}
        )

        otp = str(random.randint(100000, 999999))
        expires = timezone.now() + timezone.timedelta(minutes=5)

        VerificationRequest.objects.create(
            id_no=id_no,
            otp=otp,
            otp_expires_at=expires
        )

        return {
            'user': user,
            'owner': owner,
            'otp': otp
        }

# Example HR serializer (if applicable)
# class HRSerializer(serializers.ModelSerializer):
#     user = UserSerializer(read_only=True)
#
#     class Meta:
#         model = HR
#         fields = ['id', 'user', 'company_name', 'position']

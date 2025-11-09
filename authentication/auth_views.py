from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.views.decorators.csrf import csrf_exempt
from rest_framework.decorators import api_view
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from .auth_serializers import RegisterSerializer
from core.models import OwnerProfile
from core.models import Institution
from government.models import Government
from core.models import OTP
from .auth_serializers import (
    UserSerializer,
    OwnerSerializer,
    InstitutionSerializer,
    GovernmentSerializer
)

@csrf_exempt
@api_view(['POST'])
def owner_login(request):
    username = request.data.get('username')
    password = request.data.get('password')

    user = authenticate(username=username, password=password)

    if user is not None and hasattr(user, 'owner'):
        login(request, user)
        owner_data = OwnerSerializer(user.owner).data
        return Response({
            'message': 'Owner login successful',
            'role': 'owner',
            'data': owner_data
        }, status=status.HTTP_200_OK)
    return Response({'error': 'Invalid credentials or not an owner'}, status=status.HTTP_401_UNAUTHORIZED)

@csrf_exempt
@api_view(['POST'])
def institution_login(request):
    username = request.data.get('username')
    password = request.data.get('password')

    user = authenticate(username=username, password=password)

    if user is not None and hasattr(user, 'institution'):
        login(request, user)
        institution_data = InstitutionSerializer(user.institution).data
        return Response({
            'message': 'Institution login successful',
            'role': 'institution',
            'data': institution_data
        }, status=status.HTTP_200_OK)
    return Response({'error': 'Invalid credentials or not an institution'}, status=status.HTTP_401_UNAUTHORIZED)



@csrf_exempt
@api_view(['POST'])
def government_login(request):
    username = request.data.get('username')
    password = request.data.get('password')

    user = authenticate(username=username, password=password)

    if user is not None and hasattr(user, 'government'):
        login(request, user)
        government_data = GovernmentSerializer(user.government).data
        return Response({
            'message': 'Government login successful',
            'role': 'government',
            'data': government_data
        }, status=status.HTTP_200_OK)
    return Response({'error': 'Invalid credentials or not government'}, status=status.HTTP_401_UNAUTHORIZED)

@csrf_exempt
@api_view(['POST'])
def logout_user(request):
    logout(request)
    return Response({'message': 'User logged out successfully'}, status=status.HTTP_200_OK)

@api_view(['GET'])
def check_session(request):
    if request.user.is_authenticated:
        data = UserSerializer(request.user).data
        return Response({'authenticated': True, 'user': data})
    else:
        return Response({'authenticated': False})

class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.save()

        print(f"DEBUG OTP for {request.data.get('email') or request.data.get('full_name')}: {data['otp']}")


        return Response({
            "message": "Registration successful. OTP sent for verification.",
            "otp_debug": data['otp']  
        }, status=status.HTTP_201_CREATED)

@api_view(['POST'])
def verify_otp(request):
    email = request.data.get('email')
    otp = request.data.get('otp')

    if not email or not otp:
        return Response({'detail': 'Email and OTP are required'}, status=status.HTTP_400_BAD_REQUEST)

    try:
        verification = OTPVerification.objects.filter(email=email).latest('created_at')
    except OTPVerification.DoesNotExist:
        return Response({'detail': 'No OTP request found for this email'}, status=status.HTTP_404_NOT_FOUND)

    if verification.otp != otp:
        return Response({'detail': 'Invalid OTP'}, status=status.HTTP_400_BAD_REQUEST)

    if verification.expires_at < timezone.now():
        return Response({'detail': 'OTP expired'}, status=status.HTTP_400_BAD_REQUEST)

    verification.is_verified = True
    verification.save()
    return Response({'detail': 'OTP verified successfully!'}, status=status.HTTP_200_OK)
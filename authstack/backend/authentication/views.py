# from rest_framework.decorators import api_view
# from rest_framework.response import Response
# from rest_framework import status
# from .firebase_admin import verify_firebase_token, get_user_role


# @api_view(['POST'])
# def verify_token(request):
#     """
#     POST /api/auth/verify/
#     Body: { "token": "<Firebase ID token>" }

#     Flow:
#       1. React sends Firebase ID token after login
#       2. Django verifies token signature with Firebase Admin SDK
#       3. Looks up uid in Firestore to get role
#       4. Returns { uid, email, role, name } to React
#     """
#     token = request.data.get('token', '').strip()

#     if not token:
#         return Response(
#             {'error': 'token is required'},
#             status=status.HTTP_400_BAD_REQUEST
#         )

#     try:
#         # ── Step 1: Verify token with Firebase 
#         decoded = verify_firebase_token(token)
#         uid     = decoded['uid']
#         email   = decoded.get('email', '')

#         #  Step 2: Get role from Firestore
#         role, name = get_user_role(uid)

#         #  Step 3: Return to React
#         return Response({
#             'uid':   uid,
#             'email': email,
#             'role':  role,
#             'name':  name,
#         })

#     except Exception as e:
#         return Response(
#             {'error': f'Token verification failed: {str(e)}'},
#             status=status.HTTP_401_UNAUTHORIZED
#         )


# @api_view(['GET'])
# def health_check(request):
#     """GET /api/auth/health/ — quick connectivity check from React."""
#     return Response({
#         'status':  'ok',
#         'service': 'AuthStack Django API',
#         'version': '1.0.0',
#     })


from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .firebase_admin import verify_firebase_token, get_user_role
import logging

logger = logging.getLogger(__name__)


@api_view(['POST'])
def verify_token(request):
    token = request.data.get('token', '').strip()

    if not token:
        return Response(
            {'error': 'token is required'},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        decoded = verify_firebase_token(token)
        uid     = decoded['uid']
        email   = decoded.get('email', '')
        role, name = get_user_role(uid)

        return Response({
            'uid':   uid,
            'email': email,
            'role':  role,
            'name':  name,
        })

    except ValueError as e:
        logger.warning(f"Invalid token format: {e}")
        return Response(
            {'error': 'Invalid token format'},
            status=status.HTTP_401_UNAUTHORIZED
        )
    except Exception as e:
        error_msg = str(e)
        logger.error(f"Token verification failed: {error_msg}")

        if 'not found' in error_msg.lower() or 'no role' in error_msg.lower():
            return Response(
                {'error': 'User not found or has no role assigned'},
                status=status.HTTP_403_FORBIDDEN
            )

        return Response(
            {'error': f'Token verification failed: {error_msg}'},
            status=status.HTTP_401_UNAUTHORIZED
        )


@api_view(['GET'])
def health_check(request):
    """GET /api/auth/health/ — quick connectivity check from React."""
    return Response({
        'status':  'ok',
        'service': 'AuthStack Django API',
        'version': '1.0.0',
    })
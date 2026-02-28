# import firebase_admin
# from firebase_admin import credentials, auth, firestore
# from django.conf import settings
# import os

# _app = None

# def _init():
#     """Initialise Firebase Admin SDK once (singleton)."""
#     global _app
#     if not _app:
#         cred_path = settings.FIREBASE_CREDENTIALS_PATH
#         if not os.path.exists(cred_path):
#             raise FileNotFoundError(
#                 f"Firebase credentials not found at '{cred_path}'.\n"
#                 "Download serviceAccountKey.json from Firebase Console → "
#                 "Project Settings → Service Accounts → Generate New Private Key"
#             )
#         cred = credentials.Certificate(cred_path)
#         _app = firebase_admin.initialize_app(cred)
#     return _app


# def verify_firebase_token(id_token: str) -> dict:
#     """
#     Verify a Firebase ID token.
#     Returns the decoded token dict with uid, email, etc.
#     Raises firebase_admin.auth.InvalidIdTokenError on failure.
#     """
#     _init()
#     return auth.verify_id_token(id_token)


# def get_user_role(uid: str) -> tuple[str, str]:
#     """
#     Look up the user's role and name in Firestore.
#     Returns (role, name) — defaults to ('viewer', 'User') if not found.
#     """
#     _init()
#     db  = firestore.client()
#     doc = db.collection('users').document(uid).get()
#     if doc.exists:
#         data = doc.to_dict()
#         return data.get('role', 'viewer'), data.get('name', 'User')
#     return 'viewer', 'User'



import firebase_admin
from firebase_admin import credentials, auth, firestore
from django.conf import settings
import os

_app = None

def _init():
    global _app
    if not _app:
        cred_path = settings.FIREBASE_CREDENTIALS_PATH
        if not os.path.exists(cred_path):
            raise FileNotFoundError(
                f"Firebase credentials not found at '{cred_path}'.\n"
                "Download serviceAccountKey.json from Firebase Console → "
                "Project Settings → Service Accounts → Generate New Private Key"
            )
        cred = credentials.Certificate(cred_path)
        _app = firebase_admin.initialize_app(cred)
    return _app


def verify_firebase_token(id_token: str) -> dict:
    _init()
    return auth.verify_id_token(id_token, clock_skew_seconds=5)  # ✅ FIX


def get_user_role(uid: str) -> tuple[str, str]:
    _init()
    db  = firestore.client()
    doc = db.collection('users').document(uid).get()
    if doc.exists:
        data = doc.to_dict()
        return data.get('role', 'viewer'), data.get('name', 'User')
    return 'viewer', 'User'
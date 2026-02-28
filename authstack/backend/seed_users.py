"""
seed_users.py  —  Run ONCE to create test users in Firebase Auth + Firestore

Usage:
  cd backend
  python seed_users.py

Requires serviceAccountKey.json to be present in backend/
"""
import firebase_admin
from firebase_admin import credentials, auth, firestore

cred = credentials.Certificate('serviceAccountKey.json')
firebase_admin.initialize_app(cred)
db = firestore.client()

USERS = [
    {
        'email':    'admin@yourcompany.com',
        'password': 'Admin@123!',
        'role':     'admin',
        'name':     'Babar singh',
    },
    {
        'email':    'manager@yourcompany.com',
        'password': 'Manager@123!',
        'role':     'manager',
        'name':     'Sara Patel',
    },
    {
        'email':    'viewer@yourcompany.com',
        'password': 'Viewer@123!',
        'role':     'viewer',
        'name':     'Rajesh shah',
    },
]

print('\n🔥 Seeding Firebase Auth + Firestore...\n')

for u in USERS:
    try:
        # Try creating new user
        user = auth.create_user(email=u['email'], password=u['password'])
        print(f'  ✅ Created  [{u["role"]:8}]  {u["email"]}  (uid: {user.uid})')
    except auth.EmailAlreadyExistsError:
        # User exists — just update Firestore
        user = auth.get_user_by_email(u['email'])
        print(f'  ⚠️  Exists   [{u["role"]:8}]  {u["email"]}  (uid: {user.uid})')

    # Store / update role in Firestore
    db.collection('users').document(user.uid).set({
        'email': u['email'],
        'role':  u['role'],
        'name':  u['name'],
    }, merge=True)

print('\n✅ Done! You can now log in with:')
for u in USERS:
    print(f'   {u["role"]:8}  {u["email"]}  /  {u["password"]}')
print()

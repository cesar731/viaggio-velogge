# backend/app/auth.py
import bcrypt
import jwt
from datetime import datetime, timedelta
from app.database import get_connection
from app.config import JWT_SECRET

def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()

def verify_password(password: str, hashed: str) -> bool:
    return bcrypt.checkpw(password.encode(), hashed.encode())

def generate_token(user_id: int, email: str, role: str) -> str:
    payload = {
        "user_id": user_id,
        "email": email,
        "role": role,
        "exp": datetime.utcnow() + timedelta(days=7),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm="HS256")

def authenticate_user(email: str, password: str):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("""
        SELECT u.*, r.nombre_rol FROM usuarios u
        LEFT JOIN roles r ON u.rol_id = r.rol_id
        WHERE u.email = %s
    """, (email,))
    user = cursor.fetchone()
    cursor.close()
    conn.close()

    if not user:
        return None

    if not verify_password(password, user["contrasena_hash"]):
        return None

    token = generate_token(
        user_id=user["usuario_id"],
        email=user["email"],
        role=user["nombre_rol"] or "usuario"
    )

    return {
        "user": user,
        "token": token
    }

def register_user(user_data: dict):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    email = user_data["email"].strip().lower()
    nombre_usuario = user_data["nombre_usuario"].strip()

    cursor.execute("SELECT * FROM usuarios WHERE email = %s OR nombre_usuario = %s", (email, nombre_usuario))
    existing = cursor.fetchone()
    if existing:
        cursor.close()
        conn.close()
        raise ValueError("El usuario o nombre de usuario ya existe")

    hashed_password = hash_password(user_data["password"])

    cursor.execute("""
        INSERT INTO usuarios (nombre_usuario, email, contrasena_hash, nombre, apellido, telefono, rol_id)
        VALUES (%s, %s, %s, %s, %s, %s, %s)
    """, (
        nombre_usuario,
        email,
        hashed_password,
        user_data.get("nombre"),
        user_data.get("apellido"),
        user_data.get("telefono"),
        3,  # ✅ rol_id = 3 → "usuario"
    ))
    conn.commit()

    user_id = cursor.lastrowid

    cursor.execute("""
        SELECT u.*, r.nombre_rol FROM usuarios u
        LEFT JOIN roles r ON u.rol_id = r.rol_id
        WHERE u.usuario_id = %s
    """, (user_id,))
    user = cursor.fetchone()

    cursor.close()
    conn.close()

    # ✅ CORREGIDO: pasar parámetros individuales
    token = generate_token(
        user_id=user["usuario_id"],
        email=user["email"],
        role=user["nombre_rol"] or "usuario"
    )

    return {
        "user": user,
        "token": token
    }
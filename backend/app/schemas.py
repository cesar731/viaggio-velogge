# backend/app/schemas.py
from pydantic import BaseModel, EmailStr
from typing import Optional

class UserBase(BaseModel):
    nombre_usuario: str
    email: EmailStr
    nombre: Optional[str]
    apellido: Optional[str]
    telefono: Optional[str]

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(UserBase):
    usuario_id: int
    nombre_rol: Optional[str]

    class Config:
        orm_mode = True

class TokenResponse(BaseModel):
    token: str
    session: dict
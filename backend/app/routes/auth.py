# backend/app/routes/auth.py
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.auth import authenticate_user, register_user
from app.schemas import TokenResponse, UserCreate

router = APIRouter(prefix="/api", tags=["auth"])

class LoginRequest(BaseModel):
    email: str
    password: str

@router.post("/login", response_model=TokenResponse)
async def login(credentials: LoginRequest):
    result = authenticate_user(credentials.email, credentials.password)

    if not result:
        raise HTTPException(status_code=401, detail="Credenciales inválidas")

    return TokenResponse(
        token=result["token"],
        session={
            "user_id": result["user"]["usuario_id"],
            "email": result["user"]["email"],
            "role": result["user"]["nombre_rol"] or "usuario",
        }
    )

@router.post("/register", response_model=TokenResponse)
async def register(user_data: UserCreate):
    try:
        result = register_user(user_data.dict())
        return TokenResponse(
            token=result["token"],
            session={
                "user_id": result["user"]["usuario_id"],
                "email": result["user"]["email"],
                "role": result["user"]["nombre_rol"] or "usuario",
            }
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail="Error interno del servidor")
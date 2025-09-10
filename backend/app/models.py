from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from .database import Base

class Rol(Base):
    __tablename__ = "roles"
    rol_id = Column(Integer, primary_key=True, index=True)
    nombre_rol = Column(String(50), unique=True)

class Usuario(Base):
    __tablename__ = "usuarios"
    usuario_id = Column(Integer, primary_key=True, index=True)
    nombre_usuario = Column(String(50), unique=True, nullable=False)
    email = Column(String(100), unique=True, nullable=False)
    contrasena_hash = Column(String(255), nullable=False)
    rol_id = Column(Integer, ForeignKey("roles.rol_id"), default=2)

    rol = relationship("Rol")

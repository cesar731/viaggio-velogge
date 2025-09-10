from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from .. import models, database

router = APIRouter(prefix="/comparisons", tags=["Comparaciones"])

def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/{user_id}")
def get_comparisons(user_id: int, db: Session = Depends(get_db)):
    return db.query(models.Comparacion).filter(models.Comparacion.usuario_id == user_id).all()

@router.post("/")
def create_comparison(comparison: dict, db: Session = Depends(get_db)):
    new_cmp = models.Comparacion(**comparison)
    db.add(new_cmp)
    db.commit()
    db.refresh(new_cmp)
    return new_cmp

@router.delete("/{cmp_id}")
def delete_comparison(cmp_id: int, db: Session = Depends(get_db)):
    db_cmp = db.query(models.Comparacion).filter(models.Comparacion.comparacion_id == cmp_id).first()
    if not db_cmp:
        raise HTTPException(status_code=404, detail="Comparación no encontrada")
    db.delete(db_cmp)
    db.commit()
    return {"msg": "Comparación eliminada correctamente"}

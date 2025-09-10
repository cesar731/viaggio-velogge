from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from .. import models, database

router = APIRouter(prefix="/advisories", tags=["Asesorías"])

def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/")
def get_advisories(db: Session = Depends(get_db)):
    return db.query(models.Asesoria).all()

@router.post("/")
def create_advisory(advisory: dict, db: Session = Depends(get_db)):
    new_adv = models.Asesoria(**advisory)
    db.add(new_adv)
    db.commit()
    db.refresh(new_adv)
    return new_adv

@router.put("/{adv_id}")
def update_advisory(adv_id: int, advisory: dict, db: Session = Depends(get_db)):
    db_adv = db.query(models.Asesoria).filter(models.Asesoria.asesoria_id == adv_id).first()
    if not db_adv:
        raise HTTPException(status_code=404, detail="Asesoría no encontrada")
    for key, value in advisory.items():
        setattr(db_adv, key, value)
    db.commit()
    return db_adv

@router.delete("/{adv_id}")
def delete_advisory(adv_id: int, db: Session = Depends(get_db)):
    db_adv = db.query(models.Asesoria).filter(models.Asesoria.asesoria_id == adv_id).first()
    if not db_adv:
        raise HTTPException(status_code=404, detail="Asesoría no encontrada")
    db.delete(db_adv)
    db.commit()
    return {"msg": "Asesoría eliminada correctamente"}

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from .. import models, database

router = APIRouter(prefix="/accessories", tags=["Accesorios"])

def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/")
def get_accessories(db: Session = Depends(get_db)):
    return db.query(models.Accesorio).all()

@router.get("/{acc_id}")
def get_accessory(acc_id: int, db: Session = Depends(get_db)):
    acc = db.query(models.Accesorio).filter(models.Accesorio.accesorio_id == acc_id).first()
    if not acc:
        raise HTTPException(status_code=404, detail="Accesorio no encontrado")
    return acc

@router.post("/")
def create_accessory(accesorio: dict, db: Session = Depends(get_db)):
    new_acc = models.Accesorio(**accesorio)
    db.add(new_acc)
    db.commit()
    db.refresh(new_acc)
    return new_acc

@router.put("/{acc_id}")
def update_accessory(acc_id: int, accesorio: dict, db: Session = Depends(get_db)):
    db_acc = db.query(models.Accesorio).filter(models.Accesorio.accesorio_id == acc_id).first()
    if not db_acc:
        raise HTTPException(status_code=404, detail="Accesorio no encontrado")
    for key, value in accesorio.items():
        setattr(db_acc, key, value)
    db.commit()
    return db_acc

@router.delete("/{acc_id}")
def delete_accessory(acc_id: int, db: Session = Depends(get_db)):
    db_acc = db.query(models.Accesorio).filter(models.Accesorio.accesorio_id == acc_id).first()
    if not db_acc:
        raise HTTPException(status_code=404, detail="Accesorio no encontrado")
    db.delete(db_acc)
    db.commit()
    return {"msg": "Accesorio eliminado correctamente"}

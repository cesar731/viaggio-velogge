from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from .. import models, database

router = APIRouter(prefix="/gallery", tags=["Galería"])

def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/{user_id}")
def get_gallery(user_id: int, db: Session = Depends(get_db)):
    return db.query(models.Galeria).filter(models.Galeria.usuario_id == user_id).all()

@router.post("/")
def add_image(image: dict, db: Session = Depends(get_db)):
    new_img = models.Galeria(**image)
    db.add(new_img)
    db.commit()
    db.refresh(new_img)
    return new_img

@router.delete("/{img_id}")
def delete_image(img_id: int, db: Session = Depends(get_db)):
    db_img = db.query(models.Galeria).filter(models.Galeria.galeria_id == img_id).first()
    if not db_img:
        raise HTTPException(status_code=404, detail="Imagen no encontrada")
    db.delete(db_img)
    db.commit()
    return {"msg": "Imagen eliminada correctamente"}

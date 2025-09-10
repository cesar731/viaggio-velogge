from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from .. import models, schemas, database

router = APIRouter(prefix="/cars", tags=["Automóviles"])

def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/")
def get_cars(db: Session = Depends(get_db)):
    return db.query(models.Automovil).all()

@router.get("/{car_id}")
def get_car(car_id: int, db: Session = Depends(get_db)):
    car = db.query(models.Automovil).filter(models.Automovil.auto_id == car_id).first()
    if not car:
        raise HTTPException(status_code=404, detail="Automóvil no encontrado")
    return car

@router.post("/")
def create_car(car: schemas.CarBase, db: Session = Depends(get_db)):
    new_car = models.Automovil(**car.dict())
    db.add(new_car)
    db.commit()
    db.refresh(new_car)
    return new_car

@router.put("/{car_id}")
def update_car(car_id: int, car: schemas.CarBase, db: Session = Depends(get_db)):
    db_car = db.query(models.Automovil).filter(models.Automovil.auto_id == car_id).first()
    if not db_car:
        raise HTTPException(status_code=404, detail="Automóvil no encontrado")
    for key, value in car.dict().items():
        setattr(db_car, key, value)
    db.commit()
    return db_car

@router.delete("/{car_id}")
def delete_car(car_id: int, db: Session = Depends(get_db)):
    db_car = db.query(models.Automovil).filter(models.Automovil.auto_id == car_id).first()
    if not db_car:
        raise HTTPException(status_code=404, detail="Automóvil no encontrado")
    db.delete(db_car)
    db.commit()
    return {"msg": "Automóvil eliminado correctamente"}

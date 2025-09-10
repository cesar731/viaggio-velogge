from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from .. import models, database

router = APIRouter(prefix="/cart", tags=["Carrito"])

def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/{user_id}")
def get_cart(user_id: int, db: Session = Depends(get_db)):
    return db.query(models.Carrito).filter(models.Carrito.usuario_id == user_id).first()

@router.post("/{user_id}/add")
def add_to_cart(user_id: int, item: dict, db: Session = Depends(get_db)):
    cart = db.query(models.Carrito).filter(models.Carrito.usuario_id == user_id).first()
    if not cart:
        cart = models.Carrito(usuario_id=user_id)
        db.add(cart)
        db.commit()
        db.refresh(cart)
    new_item = models.ItemCarrito(
        carrito_id=cart.carrito_id,
        accesorio_id=item["accesorio_id"],
        cantidad=item["cantidad"],
        precio_unitario=item["precio_unitario"]
    )
    db.add(new_item)
    db.commit()
    db.refresh(new_item)
    return new_item

@router.delete("/item/{item_id}")
def remove_item(item_id: int, db: Session = Depends(get_db)):
    db_item = db.query(models.ItemCarrito).filter(models.ItemCarrito.item_id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Item no encontrado")
    db.delete(db_item)
    db.commit()
    return {"msg": "Item eliminado del carrito"}

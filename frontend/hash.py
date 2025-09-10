import bcrypt

# Contraseña que quieres hashear
password = "cesar123"  # ← Cambia esto por la contraseña deseada

# Generar el hash
hashed = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())
print(hashed.decode('utf-8'))
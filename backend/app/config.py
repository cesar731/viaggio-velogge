import os
from dotenv import load_dotenv

load_dotenv()

DB_HOST = os.getenv("DB_HOST", "localhost")
DB_USER = os.getenv("DB_USER", "root")
DB_PASSWORD = os.getenv("DB_PASSWORD", "")
DB_NAME = os.getenv("DB_NAME", "ViaggioVelogge")
DB_PORT = int(os.getenv("DB_PORT", 3306))
JWT_SECRET = os.getenv("JWT_SECRET", "")

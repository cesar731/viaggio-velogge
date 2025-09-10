import mysql.connector
from mysql.connector import pooling
from app.config import DB_HOST, DB_USER, DB_PASSWORD, DB_NAME, DB_PORT

pool = pooling.MySQLConnectionPool(
    pool_name="mypool",
    pool_size=10,
    host=DB_HOST,
    user=DB_USER,
    password=DB_PASSWORD,
    database=DB_NAME,
    port=DB_PORT,
)

def get_connection():
    return pool.get_connection()

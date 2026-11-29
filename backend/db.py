import mysql.connector
from mysql.connector import Error
from backend.config import Config


def get_connection():
    """
    Create and return a MySQL database connection.
    Raises an exception if the connection cannot be established.
    """

    try:

        connection = mysql.connector.connect(
            host=Config.DB_HOST,
            port=int(Config.DB_PORT),
            user=Config.DB_USER,
            password=Config.DB_PASSWORD,
            database=Config.DB_NAME,
            charset="utf8mb4",
            autocommit=False,
            connection_timeout=10,
        )

        if connection.is_connected():
            return connection

        raise Exception("Unable to connect to MySQL database.")

    except Error as e:
        raise Exception(f"MySQL Connection Error: {e}")


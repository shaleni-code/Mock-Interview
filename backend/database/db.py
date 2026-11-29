# ==========================================================
# DATABASE CONFIGURATION
# backend/database/db.py
# ==========================================================

import mysql.connector
from mysql.connector import Error


# ==========================================================
# MYSQL CONFIG
# ==========================================================

DB_CONFIG = {
    "host": "localhost",
    "port": 3306,
    "user": "root",
    "password": "",
    "database": "ai_mock_interview",
    "charset": "utf8mb4",
}


# ==========================================================
# GET DATABASE CONNECTION
# ==========================================================

def get_db_connection():
    """
    Create and return a MySQL database connection.
    """

    try:
        connection = mysql.connector.connect(
            host=DB_CONFIG["host"],
            port=DB_CONFIG["port"],
            user=DB_CONFIG["user"],
            password=DB_CONFIG["password"],
            database=DB_CONFIG["database"],
        )

        if connection.is_connected():
            return connection

        raise Exception("MySQL connection failed.")

    except Error as e:
        print("❌ MySQL Connection Error:", e)
        raise


# ==========================================================
# ALIAS
# Some existing models use get_connection()
# ==========================================================

def get_connection():
    """
    Alias for get_db_connection().
    """

    return get_db_connection()


# ==========================================================
# TEST CONNECTION
# ==========================================================

def test_connection():

    connection = None

    try:

        connection = get_db_connection()

        print("✅ MySQL Connected Successfully")

        return True

    except Exception as e:

        print("❌ MySQL Connection Failed:", e)

        return False

    finally:

        if connection:

            try:
                connection.close()
            except Exception:
                pass


# ==========================================================
# FETCH ONE
# ==========================================================

def fetch_one(query, params=None):

    connection = None
    cursor = None

    try:

        connection = get_db_connection()

        cursor = connection.cursor(dictionary=True)

        cursor.execute(
            query,
            params or ()
        )

        return cursor.fetchone()

    except Exception as e:

        print("❌ fetch_one ERROR:", e)

        raise

    finally:

        if cursor:
            cursor.close()

        if connection:
            connection.close()


# ==========================================================
# FETCH ALL
# ==========================================================

def fetch_all(query, params=None):

    connection = None
    cursor = None

    try:

        connection = get_db_connection()

        cursor = connection.cursor(dictionary=True)

        cursor.execute(
            query,
            params or ()
        )

        return cursor.fetchall()

    except Exception as e:

        print("❌ fetch_all ERROR:", e)

        raise

    finally:

        if cursor:
            cursor.close()

        if connection:
            connection.close()


# ==========================================================
# EXECUTE INSERT
# ==========================================================

def execute_insert(query, params=None):

    connection = None
    cursor = None

    try:

        connection = get_db_connection()

        cursor = connection.cursor()

        cursor.execute(
            query,
            params or ()
        )

        connection.commit()

        return cursor.lastrowid

    except Exception as e:

        if connection:
            connection.rollback()

        print("❌ execute_insert ERROR:", e)

        raise

    finally:

        if cursor:
            cursor.close()

        if connection:
            connection.close()


# ==========================================================
# EXECUTE UPDATE / DELETE / GENERAL WRITE QUERY
# ==========================================================

def execute_query(query, params=None):

    connection = None
    cursor = None

    try:

        connection = get_db_connection()

        cursor = connection.cursor()

        cursor.execute(
            query,
            params or ()
        )

        connection.commit()

        return cursor.rowcount

    except Exception as e:

        if connection:
            connection.rollback()

        print("❌ execute_query ERROR:", e)

        raise

    finally:

        if cursor:
            cursor.close()

        if connection:
            connection.close()


# ==========================================================
# EXECUTE MANY
# ==========================================================

def execute_many(query, params_list):

    connection = None
    cursor = None

    try:

        connection = get_db_connection()

        cursor = connection.cursor()

        cursor.executemany(
            query,
            params_list
        )

        connection.commit()

        return cursor.rowcount

    except Exception as e:

        if connection:
            connection.rollback()

        print("❌ execute_many ERROR:", e)

        raise

    finally:

        if cursor:
            cursor.close()

        if connection:
            connection.close()


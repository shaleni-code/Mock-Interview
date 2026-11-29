from backend.database.db import get_connection
from werkzeug.security import generate_password_hash, check_password_hash


class UserModel:

    @staticmethod
    def email_exists(email):
        conn = get_connection()

        if not conn:
            return False

        try:
            with conn.cursor() as cursor:
                cursor.execute(
                    "SELECT id FROM users WHERE email=%s",
                    (email,)
                )
                return cursor.fetchone() is not None

        finally:
            conn.close()

    @staticmethod
    def create_user(fullname, email, password):
        conn = get_connection()

        if not conn:
            return None

        try:
            hashed_password = generate_password_hash(password)

            with conn.cursor() as cursor:
                cursor.execute(
                    """
                    INSERT INTO users
                    (fullname, email, password)
                    VALUES (%s, %s, %s)
                    """,
                    (
                        fullname,
                        email,
                        hashed_password
                    )
                )

                conn.commit()

                return cursor.lastrowid

        except Exception as e:
            conn.rollback()
            print(e)
            return None

        finally:
            conn.close()

    @staticmethod
    def login(email, password):
        conn = get_connection()

        if not conn:
            return None

        try:
            with conn.cursor() as cursor:

                cursor.execute(
                    """
                    SELECT *
                    FROM users
                    WHERE email=%s
                    """,
                    (email,)
                )

                user = cursor.fetchone()

                if not user:
                    return None

                if not check_password_hash(
                    user["password"],
                    password
                ):
                    return None

                return user

        finally:
            conn.close()

    @staticmethod
    def get_user(user_id):
        conn = get_connection()

        if not conn:
            return None

        try:
            with conn.cursor() as cursor:

                cursor.execute(
                    """
                    SELECT
                        id,
                        fullname,
                        email,
                        created_at
                    FROM users
                    WHERE id=%s
                    """,
                    (user_id,)
                )

                return cursor.fetchone()

        finally:
            conn.close()

    @staticmethod
    def update_profile(user_id, fullname):
        conn = get_connection()

        if not conn:
            return False

        try:
            with conn.cursor() as cursor:

                cursor.execute(
                    """
                    UPDATE users
                    SET fullname=%s
                    WHERE id=%s
                    """,
                    (
                        fullname,
                        user_id
                    )
                )

            conn.commit()

            return True

        except Exception as e:
            conn.rollback()
            print(e)
            return False

        finally:
            conn.close()


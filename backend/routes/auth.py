from flask import Blueprint, request, jsonify
from werkzeug.security import check_password_hash
from flask_jwt_extended import create_access_token

from backend.database.db import get_db_connection


# ==========================================================
# AUTH BLUEPRINT
# ==========================================================

auth_bp = Blueprint(
    "auth",
    __name__
)


# ==========================================================
# LOGIN
# ==========================================================

@auth_bp.route(
    "/login",
    methods=["POST"]
)
def login():

    conn = None
    cursor = None

    try:

        # ==================================================
        # GET REQUEST DATA
        # ==================================================

        data = request.get_json(silent=True) or {}

        email = str(
            data.get("email", "")
        ).strip().lower()

        password = str(
            data.get("password", "")
        )

        print("=" * 50)
        print("LOGIN ATTEMPT:", email)
        print("=" * 50)


        # ==================================================
        # VALIDATION
        # ==================================================

        if not email:

            return jsonify({

                "success": False,

                "message":
                    "Email is required."

            }), 400


        if not password:

            return jsonify({

                "success": False,

                "message":
                    "Password is required."

            }), 400


        # ==================================================
        # DATABASE CONNECTION
        # ==================================================

        conn = get_db_connection()


        if conn is None:

            return jsonify({

                "success": False,

                "message":
                    "Database connection failed."

            }), 500


        cursor = conn.cursor(
            dictionary=True
        )


        # ==================================================
        # FIND USER
        # ==================================================

        cursor.execute(
            """
            SELECT
                id,
                fullname,
                email,
                password,
                is_verified
            FROM users
            WHERE LOWER(email) = %s
            LIMIT 1
            """,
            (email,)
        )


        user = cursor.fetchone()


        print(
            "USER FOUND:",
            user is not None
        )


        # ==================================================
        # USER NOT FOUND
        # ==================================================

        if not user:

            return jsonify({

                "success": False,

                "message":
                    "Invalid email or password."

            }), 401


        # ==================================================
        # PASSWORD CHECK
        # ==================================================

        stored_password = str(
            user.get("password", "")
        )

        password_valid = False


        # --------------------------------------------------
        # SUPPORT PLAIN TEXT PASSWORD
        # --------------------------------------------------
        # This is useful for your current development DB.
        # For production, store hashed passwords only.
        # --------------------------------------------------

        if stored_password == password:

            password_valid = True


        # --------------------------------------------------
        # SUPPORT HASHED PASSWORD
        # --------------------------------------------------

        if not password_valid:

            try:

                password_valid = check_password_hash(
                    stored_password,
                    password
                )

            except Exception:

                password_valid = False


        # ==================================================
        # INVALID PASSWORD
        # ==================================================

        if not password_valid:

            print(
                "INVALID PASSWORD:",
                email
            )

            return jsonify({

                "success": False,

                "message":
                    "Invalid email or password."

            }), 401


        # ==================================================
        # CREATE JWT TOKEN
        # ==================================================

        access_token = create_access_token(

            identity=str(user["id"]),

            additional_claims={

                "email": user["email"],

                "fullname": user["fullname"]

            }

        )


        # ==================================================
        # USER RESPONSE
        # ==================================================

        user_response = {

            "id":
                user["id"],

            "fullname":
                user["fullname"],

            "email":
                user["email"],

            "is_verified":
                user.get("is_verified", 1)

        }


        # ==================================================
        # LOGIN SUCCESS
        # ==================================================

        print(
            "LOGIN SUCCESS:",
            email
        )

        print("=" * 50)


        return jsonify({

            "success": True,

            "message":
                "Login Successful",

            "token":
                access_token,

            "user":
                user_response

        }), 200


    # ======================================================
    # ERROR HANDLER
    # ======================================================

    except Exception as e:

        print("=" * 50)

        print(
            "LOGIN ERROR:",
            str(e)
        )

        print("=" * 50)


        return jsonify({

            "success": False,

            "message":
                "Login failed.",

            "error":
                str(e)

        }), 500


    # ======================================================
    # CLEANUP DATABASE
    # ======================================================

    finally:

        try:

            if cursor:

                cursor.close()

        except Exception:

            pass


        try:

            if conn:

                conn.close()

        except Exception:

            pass


from flask_jwt_extended import (
    create_access_token,
    get_jwt_identity,
    jwt_required,
)

from functools import wraps


class JWTHandler:

    @staticmethod
    def generate_token(user):
        return create_access_token(
            identity={
                "id": user["id"],
                "fullname": user["fullname"],
                "email": user["email"]
            }
        )

    @staticmethod
    def current_user():
        return get_jwt_identity()


def login_required():

    def decorator(fn):

        @wraps(fn)
        @jwt_required()

        def wrapper(*args, **kwargs):
            return fn(*args, **kwargs)

        return wrapper

    return decorator


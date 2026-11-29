from flask import Flask, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from datetime import timedelta


# ==========================================================
# DATABASE
# ==========================================================
from flask import Flask, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager

from backend.database.db import test_connection

from backend.routes.auth import auth_bp
from backend.routes.interview import interview_bp
from backend.routes.report import report_bp
from backend.routes.dashboard import dashboard_bp
from backend.routes.analytics import analytics_bp
from backend.routes.voice import voice_bp
from backend.routes.webcam import webcam_bp
from backend.routes.pdf import pdf_bp
from backend.routes.interview_analysis import analysis_bp


# ==========================================================
# CREATE FLASK APP
# ==========================================================

app = Flask(__name__)


# ==========================================================
# CONFIGURATION
# ==========================================================

app.config["SECRET_KEY"] = "secret123"

app.config["JWT_SECRET_KEY"] = "your-super-secret-key"

app.config["JWT_TOKEN_LOCATION"] = ["headers"]

app.config["JWT_HEADER_NAME"] = "Authorization"

app.config["JWT_HEADER_TYPE"] = "Bearer"

# Token expires after 24 hours
app.config["JWT_ACCESS_TOKEN_EXPIRES"] = timedelta(hours=24)


# ==========================================================
# INITIALIZE JWT
# ==========================================================

jwt = JWTManager(app)


# ==========================================================
# ENABLE CORS
# ==========================================================

CORS(
    app,
    resources={
        r"/api/*": {
            "origins": "*"
        }
    }
)


# ==========================================================
# GLOBAL HEADERS
# ==========================================================

@app.after_request
def after_request(response):

    response.headers["Access-Control-Allow-Origin"] = "*"

    response.headers["Access-Control-Allow-Headers"] = (
        "Content-Type, Authorization"
    )

    response.headers["Access-Control-Allow-Methods"] = (
        "GET, POST, PUT, DELETE, OPTIONS"
    )

    return response


# ==========================================================
# REGISTER BLUEPRINTS
# ==========================================================

app.register_blueprint(
    auth_bp,
    url_prefix="/api/auth"
)

app.register_blueprint(
    interview_bp,
    url_prefix="/api"
)

app.register_blueprint(
    report_bp,
    url_prefix="/api"
)

app.register_blueprint(
    dashboard_bp,
    url_prefix="/api"
)

app.register_blueprint(
    analytics_bp,
    url_prefix="/api"
)

app.register_blueprint(
    voice_bp,
    url_prefix="/api"
)

app.register_blueprint(
    webcam_bp,
    url_prefix="/api"
)

app.register_blueprint(
    pdf_bp,
    url_prefix="/api"
)

app.register_blueprint(
    analysis_bp,
    url_prefix="/api"
)


# ==========================================================
# HOME
# ==========================================================

@app.route(
    "/",
    methods=["GET"]
)
def home():

    return jsonify({

        "success": True,

        "message":
            "AI Mock Interview Backend Running",

        "database":
            "MySQL",

        "version":
            "1.0"

    })


# ==========================================================
# API HEALTH
# ==========================================================

@app.route(
    "/api/health",
    methods=["GET"]
)
def health():

    return jsonify({

        "success": True,

        "status":
            "Backend Running"

    })


# ==========================================================
# DATABASE HEALTH
# ==========================================================

@app.route(
    "/api/database-health",
    methods=["GET"]
)
def database_health():

    try:

        result = test_connection()

        return jsonify({

            "success": True,

            "database":
                "MySQL",

            "status":
                "Connected",

            "result":
                result

        })

    except Exception as e:

        return jsonify({

            "success": False,

            "database":
                "MySQL",

            "status":
                "Disconnected",

            "error":
                str(e)

        }), 500


# ==========================================================
# 404 ERROR HANDLER
# ==========================================================

@app.errorhandler(404)
def not_found(error):

    return jsonify({

        "success": False,

        "error":
            "API endpoint not found"

    }), 404


# ==========================================================
# 500 ERROR HANDLER
# ==========================================================

@app.errorhandler(500)
def internal_error(error):

    return jsonify({

        "success": False,

        "error":
            "Internal server error",

        "details":
            str(error)

    }), 500


# ==========================================================
# RUN SERVER
# ==========================================================

if __name__ == "__main__":

    print("=" * 60)

    print("       AI MOCK INTERVIEW BACKEND")

    print("=" * 60)

    print()

    print("Checking MySQL Connection...")

    try:

        test_connection()

    except Exception as e:

        print(
            "MySQL Connection Error:",
            e
        )

    print()

    print("=" * 60)

    print("Server Running")

    print("http://127.0.0.1:5000")

    print("http://localhost:5000")

    print("=" * 60)

    print()

    app.run(

        host="0.0.0.0",

        port=5000,

        debug=True,

        threaded=True

    )


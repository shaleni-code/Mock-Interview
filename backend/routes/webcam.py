import base64
import cv2
import numpy as np

from flask import Blueprint, request, jsonify

from backend.ai.camera import WebcamAnalyzer
from backend.database.db import get_connection


webcam_bp = Blueprint("webcam", __name__)


analyzer = WebcamAnalyzer()


@webcam_bp.route("/analyze", methods=["POST"])
def analyze():

    try:

        data = request.get_json()

        image = data.get("image")

        user_id = data.get("user_id")
        interview_id = data.get("interview_id")


        if not image:
            return jsonify({
                "success": False,
                "message": "Image missing"
            }), 400


        # Remove base64 header

        if "," in image:
            image = image.split(",")[1]


        decoded = base64.b64decode(image)


        arr = np.frombuffer(
            decoded,
            np.uint8
        )


        frame = cv2.imdecode(
            arr,
            cv2.IMREAD_COLOR
        )


        result = analyzer.analyze(frame)


        # -------------------------
        # Save result in MySQL
        # -------------------------

        connection = get_db_connection()

        cursor = connection.cursor()


        query = """
        INSERT INTO webcam_analysis
        (
            user_id,
            interview_id,
            eye_contact,
            head_position,
            emotion,
            blink,
            confidence_score
        )
        VALUES (%s,%s,%s,%s,%s,%s,%s)
        """


        values = (
            user_id,
            interview_id,
            result.get("eye_contact",0),
            result.get("head","CENTER"),
            result.get("emotion","neutral"),
            result.get("blink",False),
            result.get("confidence",0)
        )


        cursor.execute(
            query,
            values
        )


        connection.commit()


        cursor.close()
        connection.close()


        return jsonify({

            "success": True,

            "analysis": result,

            "message": "Webcam analysis saved"

        })


    except Exception as e:


        return jsonify({

            "success": False,

            "message": str(e)

        }), 500


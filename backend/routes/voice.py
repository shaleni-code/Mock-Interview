import os
import uuid

from flask import Blueprint, request, jsonify

from backend.services.voice_analyzer import VoiceAnalyzer


voice_bp = Blueprint("voice", __name__)

analyzer = VoiceAnalyzer()

UPLOAD_FOLDER = "uploads"

os.makedirs(
    UPLOAD_FOLDER,
    exist_ok=True
)


@voice_bp.route("/analyze", methods=["POST"])
def analyze():

    if "audio" not in request.files:
        return jsonify({
            "message": "No audio uploaded."
        }), 400

    file = request.files["audio"]

    filename = f"{uuid.uuid4()}.wav"

    path = os.path.join(
        UPLOAD_FOLDER,
        filename
    )

    file.save(path)

    try:
        result = analyzer.analyze(path)

    finally:
        if os.path.exists(path):
            os.remove(path)

    return jsonify(result)


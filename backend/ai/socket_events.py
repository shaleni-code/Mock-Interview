from flask_socketio import emit

from app import socketio

from backend.ai.camera import analyze_frame

@socketio.on("camera_frame")

def receive(data):

    result = analyze_frame(

        data["image"]

    )

    emit(

        "camera_result",

        result

    )


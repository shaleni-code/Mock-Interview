import cv2
import mediapipe as mp


# ==========================================
# MediaPipe Face Mesh
# ==========================================

mp_face = mp.solutions.face_mesh

mesh = mp_face.FaceMesh(
    max_num_faces=1,
    refine_landmarks=True,
    min_detection_confidence=0.5,
    min_tracking_confidence=0.5
)


# ==========================================
# Analyze Webcam Frame
# ==========================================

def analyze_frame(image):
    """
    Analyze one webcam frame.

    Parameters:
        image: OpenCV BGR image

    Returns:
        Dictionary containing AI analysis
    """

    rgb_image = cv2.cvtColor(
        image,
        cv2.COLOR_BGR2RGB
    )

    results = mesh.process(rgb_image)

    if not results.multi_face_landmarks:
        return {
            "faceDetected": False,
            "eyeContact": 0,
            "confidence": 0,
            "posture": 0,
            "emotion": "unknown"
        }

    face_landmarks = results.multi_face_landmarks[0]

    # Temporary values.
    # We will calculate these from landmarks next.
    eye_contact = 90
    confidence = 88
    posture = 92

    return {
        "faceDetected": True,
        "eyeContact": eye_contact,
        "confidence": confidence,
        "posture": posture,
        "emotion": "neutral"
    }


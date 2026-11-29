from flask import Blueprint, request, jsonify

from backend.models.interview_analytics import InterviewAnalytics

# =====================================================
# Blueprint
# =====================================================

analytics_bp = Blueprint(
    "analytics",
    __name__
)

# =====================================================
# Save Interview Analytics
# POST /api/interview/analytics
# =====================================================

@analytics_bp.route(
    "/interview/analytics",
    methods=["POST"]
)
def save_analytics():

    try:

        data = request.get_json()

        if not data:
            return jsonify({
                "success": False,
                "message": "No JSON data received."
            }), 400

        analytics_id = InterviewAnalytics.create(
            interview_id=data.get("interview_id"),
            confidence=data.get("confidence", 0),
            eye_contact=data.get("eye_contact", 0),
            emotion=data.get("emotion", ""),
            head_pose=data.get("head_pose", ""),
            blink_count=data.get("blink_count", 0),
            speech_rate=data.get("speech_rate", 0),
            filler_words=data.get("filler_words", 0),
        )

        if analytics_id is None:
            return jsonify({
                "success": False,
                "message": "Unable to save analytics."
            }), 500

        return jsonify({
            "success": True,
            "analytics_id": analytics_id
        }), 201

    except Exception as e:

        return jsonify({
            "success": False,
            "message": str(e)
        }), 500


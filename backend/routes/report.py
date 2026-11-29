from flask import Blueprint, jsonify
from backend.services.evaluation_service import EvaluationService

# =====================================================
# Blueprint
# =====================================================

report_bp = Blueprint("report", __name__)

# =====================================================
# Generate Interview Report
# GET /api/interview/report/<id>
# =====================================================

@report_bp.route("/interview/report/<int:id>", methods=["GET"])
def report(id):
    try:
        report_data = EvaluationService.generate(id)

        if report_data is None:
            return jsonify({
                "success": False,
                "message": "Interview not found."
            }), 404

        return jsonify({
            "success": True,
            "report": report_data
        }), 200

    except Exception as e:
        return jsonify({
            "success": False,
            "message": str(e)
        }), 500


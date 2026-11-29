from flask import Blueprint
from flask import send_file

from backend.services.evaluation_service import EvaluationService
from backend.services.pdf_service import PDFService

pdf_bp = Blueprint(

    "pdf",

    __name__

)

@pdf_bp.route(

    "/api/interview/pdf/<int:id>"

)

def download_pdf(id):

    report = EvaluationService.generate(id)

    report["candidate"] = "John Doe"

    report["interview_id"] = id

    report["recommendation"] = "Strong Hire"

    pdf = PDFService.generate(report)

    return send_file(

        pdf,

        as_attachment=True

    )


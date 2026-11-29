import os

from datetime import datetime

from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle
)

from reportlab.lib.styles import getSampleStyleSheet

from reportlab.lib import colors

REPORT_FOLDER = "static/reports"

os.makedirs(REPORT_FOLDER, exist_ok=True)

styles = getSampleStyleSheet()


class PDFService:

    @staticmethod
    def generate(report):

        filename = f"report_{report['interview_id']}.pdf"

        filepath = os.path.join(
            REPORT_FOLDER,
            filename
        )

        pdf = SimpleDocTemplate(filepath)

        story = []

        story.append(
            Paragraph(
                "<b>AI MOCK INTERVIEW REPORT</b>",
                styles["Title"]
            )
        )

        story.append(
            Spacer(1,20)
        )

        story.append(

            Paragraph(

                f"Candidate : {report['candidate']}",

                styles["Normal"]

            )

        )

        story.append(

            Paragraph(

                f"Date : {datetime.now()}",

                styles["Normal"]

            )

        )

        story.append(

            Spacer(1,20)

        )

        table = Table([

            ["Metric","Score"],

            ["Overall",report["overall"]],

            ["Technical",report["technical"]],

            ["Communication",report["communication"]],

            ["Grammar",report["grammar"]],

            ["Confidence",report["confidence"]],

            ["Eye Contact",report["eye_contact"]]

        ])

        table.setStyle(

            TableStyle([

                ("BACKGROUND",(0,0),(-1,0),colors.HexColor("#0891b2")),

                ("TEXTCOLOR",(0,0),(-1,0),colors.white),

                ("GRID",(0,0),(-1,-1),1,colors.grey),

                ("BACKGROUND",(0,1),(-1,-1),colors.whitesmoke),

                ("BOTTOMPADDING",(0,0),(-1,0),10)

            ])

        )

        story.append(table)

        story.append(

            Spacer(1,20)

        )

        story.append(

            Paragraph(

                "<b>Strengths</b>",

                styles["Heading2"]

            )

        )

        for item in report["strengths"]:

            story.append(

                Paragraph(

                    f"• {item}",

                    styles["Normal"]

                )

            )

        story.append(

            Spacer(1,15)

        )

        story.append(

            Paragraph(

                "<b>Weaknesses</b>",

                styles["Heading2"]

            )

        )

        for item in report["weaknesses"]:

            story.append(

                Paragraph(

                    f"• {item}",

                    styles["Normal"]

                )

            )

        story.append(

            Spacer(1,15)

        )

        story.append(

            Paragraph(

                "<b>Hiring Recommendation</b>",

                styles["Heading2"]

            )

        )

        story.append(

            Paragraph(

                report["recommendation"],

                styles["Normal"]

            )

        )

        pdf.build(story)

        return filepath


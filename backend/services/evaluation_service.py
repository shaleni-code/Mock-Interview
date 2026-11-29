from statistics import mean

from backend.models.interview_model import InterviewModel
from backend.models.interview_analytics import InterviewAnalytics


class EvaluationService:

    @staticmethod
    def generate(interview_id):

        answers = Answer.query.filter_by(
            interview_id=interview_id
        ).all()

        analytics = InterviewAnalytics.query.filter_by(
            interview_id=interview_id
        ).all()

        technical = mean(
            [a.technical_score for a in answers]
        ) if answers else 0

        communication = mean(
            [a.communication_score for a in answers]
        ) if answers else 0

        grammar = mean(
            [a.grammar_score for a in answers]
        ) if answers else 0

        confidence = mean(
            [a.confidence for a in analytics]
        ) if analytics else 0

        eye = sum(
            1
            for a in analytics
            if getattr(a, "eye_contact", False)
        )

        eye_percentage = (
            eye / len(analytics) * 100
        ) if analytics else 0

        overall = round(
            (
                technical * 0.40
                + communication * 0.25
                + grammar * 0.15
                + confidence * 0.20
            ),
            2,
        )

        return {
            "overall": overall,
            "technical": round(technical, 2),
            "communication": round(communication, 2),
            "grammar": round(grammar, 2),
            "confidence": round(confidence, 2),
            "eye_contact": round(eye_percentage, 2),

            "strengths": [
                "Good communication",
                "Strong React knowledge",
                "Confident speaking"
            ],

            "weaknesses": [
                "Need more project examples",
                "Improve algorithm explanations",
                "Reduce filler words"
            ],

            "confidence_chart": [
                {
                    "time": "Q1",
                    "confidence": 82
                },
                {
                    "time": "Q2",
                    "confidence": 86
                },
                {
                    "time": "Q3",
                    "confidence": 90
                },
                {
                    "time": "Q4",
                    "confidence": 94
                }
            ],

            "emotion_chart": [
                {
                    "emotion": "Confident",
                    "value": 65
                },
                {
                    "emotion": "Neutral",
                    "value": 20
                },
                {
                    "emotion": "Happy",
                    "value": 10
                },
                {
                    "emotion": "Nervous",
                    "value": 5
                }
            ],

            "speech_chart": [
                {
                    "label": "Words",
                    "value": 320
                },
                {
                    "label": "WPM",
                    "value": 125
                },
                {
                    "label": "Fillers",
                    "value": 8
                }
            ]
        }


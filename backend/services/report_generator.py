from backend.ai.scoring import overall_score

from backend.ai.recruiter_feedback import recommendation

def generate(

    technical,

    communication,

    confidence,

    resume

):

    overall = overall_score(

        technical,

        communication,

        confidence,

        resume

    )

    return {

        "overall":overall,

        "recommendation":

        recommendation(overall)

    }


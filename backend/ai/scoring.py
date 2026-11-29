def overall_score(

    technical,

    communication,

    confidence,

    resume

):

    score = (

        technical*0.45 +

        communication*0.25 +

        confidence*0.20 +

        resume*0.10

    )

    return round(score)


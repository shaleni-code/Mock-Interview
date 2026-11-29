def recommendation(score):

    if score >= 90:

        return "Strong Hire"

    if score >= 80:

        return "Hire"

    if score >= 70:

        return "Consider"

    if score >= 60:

        return "Needs Improvement"

    return "Not Recommended"


def build(data):

    return f"""

You are a Senior Technical Recruiter.

Evaluate this interview.

Role:

{data['role']}

Experience:

{data['experience']}

Resume Score:

{data['resume_score']}

Questions:

{data['questions']}

Voice Analysis:

{data['voice']}

Camera Analysis:

{data['camera']}

Return ONLY JSON.

{
"technical_score":0,
"communication_score":0,
"confidence_score":0,
"overall_score":0,
"hiring_recommendation":"",
"strengths":[],
"weaknesses":[],
"feedback":"",
"improvement_plan":[]
}

"""


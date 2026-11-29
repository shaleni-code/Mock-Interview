import json
import re

from google import genai
from backend.config import Config

class GeminiService:

    def __init__(self):

        api_key = Config.GEMINI_API_KEY

        if not api_key:
            raise ValueError(
                "GEMINI_API_KEY not found. Check your .env file."
            )

        print(
            f"Gemini API Key: {api_key[:6]}********{api_key[-4:]}"
        )

        self.client = genai.Client(
            api_key=api_key
        )

        # Available model from your account
        self.model = "gemini-3-flash-preview"

    # =====================================================
    # Extract JSON safely
    # =====================================================

    def _extract_json(self, text):

        if not text:
            raise ValueError(
                "Gemini returned an empty response."
            )

        text = text.replace("```json", "")
        text = text.replace("```", "")
        text = text.strip()


        try:
            return json.loads(text)

        except json.JSONDecodeError:

            match = re.search(
                r'(\[.*\]|\{.*\})',
                text,
                re.DOTALL
            )

            if match:
                return json.loads(
                    match.group(1)
                )

            raise ValueError(
                f"Unable to parse Gemini JSON:\n{text}"
            )


    # =====================================================
    # Generate Interview Questions
    # =====================================================

    def generate_questions(
            self,
            role,
            experience,
            difficulty,
            total_questions=10
    ):


        prompt = f"""
You are an expert AI technical interviewer.

Generate exactly {total_questions}
interview questions.

Role:
{role}

Experience:
{experience}

Difficulty:
{difficulty}


Return ONLY JSON.

Format:

[
 {{
   "question_no":1,
   "question":"Explain Python decorators."
 }}
]

Do not add markdown.
Do not add explanations.
"""


        try:

            response = self.client.models.generate_content(
                model=self.model,
                contents=prompt
            )


            return self._extract_json(
                response.text
            )


        except Exception as e:

            raise Exception(
                f"Gemini Question Generation Error: {e}"
            )

    # =====================================================
    # Evaluate Candidate Answer
    # =====================================================

    def evaluate_answer(
            self,
            question,
            answer
    ):

        prompt = f"""
You are an expert interviewer.

Evaluate the candidate answer.

Question:

{question}


Candidate Answer:

{answer}


Return ONLY JSON.

Format:

{{
"communication":90,
"technical":90,
"grammar":90,
"confidence":90,
"pronunciation":90,
"vocabulary":90,
"fluency":90,
"overall":90,

"feedback":
"Detailed feedback",

"strengths":
[
"Good explanation"
],

"improvements":
[
"Improve technical depth"
]

}}
"""


        try:

            response = self.client.models.generate_content(
                model="gemini-3-flash-preview",
                contents=prompt
            )


            if not getattr(response, "text", None):
                raise Exception(
                    "Gemini returned an empty response."
                )


            return self._extract_json(
                response.text
            )


        except Exception as e:

            raise Exception(
                f"Gemini Evaluation Error: {e}"
            )


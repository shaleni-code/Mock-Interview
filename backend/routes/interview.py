from flask import Blueprint, request, jsonify
import traceback

from backend.models.interview_model import InterviewModel
from backend.services.gemini_service import GeminiService


# ==========================================================
# BLUEPRINT
# ==========================================================

interview_bp = Blueprint(
    "interview",
    __name__
)


# ==========================================================
# GEMINI SERVICE
# ==========================================================

gemini = GeminiService()


# ==========================================================
# HELPER FUNCTIONS
# ==========================================================

def get_request_data():
    """
    Safely read JSON request data.

    Supports:
        {"interview_id": 17}

    Also supports:
        17
    """

    data = request.get_json(silent=True)

    # No JSON body
    if data is None:
        return {}

    # Normal object
    if isinstance(data, dict):
        return data

    # Raw integer
    if isinstance(data, int):
        return {
            "interview_id": data
        }

    # Raw string
    if isinstance(data, str):

        try:
            return {
                "interview_id": int(data)
            }

        except ValueError:
            return {}

    return {}


def error_response(
    message,
    status_code=500,
    error_type=None
):
    """
    Standard API error response.
    """

    response = {
        "success": False,
        "message": message
    }

    if error_type:
        response["error_type"] = error_type

    return jsonify(response), status_code


# ==========================================================
# START INTERVIEW
# ==========================================================

@interview_bp.route(
    "/start-interview",
    methods=["POST"]
)
def start_interview():

    try:

        print("\n" + "=" * 60)
        print("START INTERVIEW REQUEST")
        print("=" * 60)

        data = get_request_data()

        print("Request data:", data)

        # --------------------------------------------------
        # Development user
        # --------------------------------------------------

        user_id = 1

        # --------------------------------------------------
        # Get data
        # --------------------------------------------------

        role = data.get("role")
        experience = data.get(
            "experience",
            "Fresher"
        )
        difficulty = data.get(
            "difficulty",
            "Medium"
        )

        print("Role:", role)
        print("Experience:", experience)
        print("Difficulty:", difficulty)

        # --------------------------------------------------
        # Validate role
        # --------------------------------------------------

        if not role:

            return error_response(
                "Role is required.",
                400
            )

        # --------------------------------------------------
        # Create interview
        # --------------------------------------------------

        interview_id = InterviewModel.create_interview(

            user_id=user_id,

            role=role,

            experience=experience,

            difficulty=difficulty

        )

        print(
            "Interview created:",
            interview_id
        )

        # --------------------------------------------------
        # Response
        # --------------------------------------------------

        return jsonify({

            "success": True,

            "interview_id":
                interview_id,

            "message":
                "Interview created successfully."

        }), 201

    except Exception as e:

        print("\n" + "=" * 60)
        print("START INTERVIEW ERROR")
        print("=" * 60)

        print(
            "Exception Type:",
            type(e).__name__
        )

        print(
            "Exception:",
            str(e)
        )

        traceback.print_exc()

        print("=" * 60)

        return error_response(
            str(e),
            500,
            type(e).__name__
        )


# ==========================================================
# GENERATE QUESTIONS
# ==========================================================

@interview_bp.route(
    "/questions",
    methods=["POST"]
)
def generate_questions():

    try:

        print("\n" + "=" * 60)
        print("GENERATE QUESTIONS REQUEST")
        print("=" * 60)

        data = get_request_data()

        print(
            "Request data:",
            data
        )

        # --------------------------------------------------
        # Get values
        # --------------------------------------------------

        interview_id = data.get(
            "interview_id"
        )

        role = data.get("role")

        experience = data.get(
            "experience"
        )

        difficulty = data.get(
            "difficulty"
        )

        question_count = data.get(
            "question_count",
            10
        )

        print(
            "Interview ID:",
            interview_id
        )

        print(
            "Role:",
            role
        )

        print(
            "Experience:",
            experience
        )

        print(
            "Difficulty:",
            difficulty
        )

        print(
            "Question Count:",
            question_count
        )

        # --------------------------------------------------
        # Validate ID
        # --------------------------------------------------

        if not interview_id:

            return error_response(
                "Interview ID is required.",
                400
            )

        try:

            interview_id = int(
                interview_id
            )

        except (
            ValueError,
            TypeError
        ):

            return error_response(
                "Interview ID must be a valid integer.",
                400
            )

        # --------------------------------------------------
        # Find interview
        # --------------------------------------------------

        interview = InterviewModel.get_interview(
            interview_id
        )

        print(
            "Interview:",
            interview
        )

        if not interview:

            return error_response(
                f"Interview {interview_id} not found.",
                404
            )

        # --------------------------------------------------
        # Use database values if necessary
        # --------------------------------------------------

        if isinstance(
            interview,
            dict
        ):

            role = role or interview.get(
                "role"
            )

            experience = (
                experience
                or interview.get(
                    "experience"
                )
            )

            difficulty = (
                difficulty
                or interview.get(
                    "difficulty"
                )
            )

        else:

            # Tuple fallback
            try:

                role = role or interview[2]

                experience = (
                    experience
                    or interview[3]
                )

                difficulty = (
                    difficulty
                    or interview[4]
                )

            except Exception:

                pass

        # --------------------------------------------------
        # Defaults
        # --------------------------------------------------

        experience = (
            experience
            or "Fresher"
        )

        difficulty = (
            difficulty
            or "Medium"
        )

        if not role:

            return error_response(
                "Role is required.",
                400
            )

        # --------------------------------------------------
        # Question count
        # --------------------------------------------------

        try:

            question_count = int(
                question_count
            )

        except (
            ValueError,
            TypeError
        ):

            question_count = 10

        question_count = max(
            1,
            min(
                question_count,
                20
            )
        )

        # --------------------------------------------------
        # Generate Gemini questions
        # --------------------------------------------------

        print(
            "\nGenerating Gemini Questions..."
        )

        questions = gemini.generate_questions(

            role=role,

            experience=experience,

            difficulty=difficulty,

            total_questions=question_count

        )

        print(
            "Gemini Response:",
            questions
        )

        print(
            "Response Type:",
            type(questions).__name__
        )

        # --------------------------------------------------
        # Validate response
        # --------------------------------------------------

        if questions is None:

            return error_response(
                "Gemini returned no questions.",
                500
            )

        if not isinstance(
            questions,
            list
        ):

            return error_response(
                "Gemini returned invalid question format.",
                500
            )

        if len(questions) == 0:

            return error_response(
                "Gemini returned an empty question list.",
                500
            )

        # --------------------------------------------------
        # Save questions
        # --------------------------------------------------

        print(
            "\nSaving Questions..."
        )

        InterviewModel.save_questions(

            interview_id=interview_id,

            questions=questions

        )

        print(
            "Questions Saved Successfully."
        )

        # --------------------------------------------------
        # Read questions from DB
        # --------------------------------------------------

        saved_questions = (
            InterviewModel.get_questions(
                interview_id
            )
        )

        print(
            "Saved Questions:",
            saved_questions
        )

        if saved_questions is None:
            saved_questions = []

        # --------------------------------------------------
        # Response
        # --------------------------------------------------

        return jsonify({

            "success": True,

            "message":
                "Questions generated successfully.",

            "interview_id":
                interview_id,

            "count":
                len(saved_questions),

            "questions":
                saved_questions

        }), 200

    except Exception as e:

        print("\n" + "=" * 60)
        print("GENERATE QUESTIONS ERROR")
        print("=" * 60)

        print(
            "Exception Type:",
            type(e).__name__
        )

        print(
            "Exception:",
            str(e)
        )

        traceback.print_exc()

        print("=" * 60)

        return error_response(
            str(e),
            500,
            type(e).__name__
        )


# ==========================================================
# SUBMIT ANSWER
# ==========================================================

@interview_bp.route(
    "/submit-answer",
    methods=["POST"]
)
def submit_answer():

    try:

        print("\n" + "=" * 60)
        print("SUBMIT ANSWER REQUEST")
        print("=" * 60)

        data = get_request_data()

        print(
            "Request data:",
            data
        )

        interview_id = data.get(
            "interview_id"
        )

        question_id = data.get(
            "question_id"
        )

        question = data.get(
            "question"
        )

        answer = data.get(
            "answer"
        )

        # --------------------------------------------------
        # Validate interview
        # --------------------------------------------------

        if not interview_id:

            return error_response(
                "Interview ID is required.",
                400
            )

        # --------------------------------------------------
        # Validate question
        # --------------------------------------------------

        if not question_id:

            return error_response(
                "Question ID is required.",
                400
            )

        # --------------------------------------------------
        # Validate question text
        # --------------------------------------------------

        if not question:

            return error_response(
                "Question is required.",
                400
            )

        # --------------------------------------------------
        # Validate answer
        # --------------------------------------------------

        if not answer:

            return error_response(
                "Answer cannot be empty.",
                400
            )

        answer = str(answer).strip()

        if not answer:

            return error_response(
                "Answer cannot be empty.",
                400
            )

        # --------------------------------------------------
        # Evaluate answer
        # --------------------------------------------------

        print(
            "Evaluating answer with Gemini..."
        )

        evaluation = gemini.evaluate_answer(

            question=question,

            answer=answer

        )

        print(
            "Evaluation:",
            evaluation
        )

        # --------------------------------------------------
        # Save answer
        # --------------------------------------------------

        InterviewModel.save_answer(

            question_id=question_id,

            answer=answer,

            result=evaluation

        )

        print(
            "Answer saved successfully."
        )

        return jsonify({

            "success": True,

            "message":
                "Answer submitted successfully.",

            "evaluation":
                evaluation

        }), 200

    except Exception as e:

        print("\n" + "=" * 60)
        print("SUBMIT ANSWER ERROR")
        print("=" * 60)

        print(
            "Exception Type:",
            type(e).__name__
        )

        print(
            "Exception:",
            str(e)
        )

        traceback.print_exc()

        print("=" * 60)

        return error_response(
            str(e),
            500,
            type(e).__name__
        )


# ==========================================================
# FINISH INTERVIEW
# ==========================================================

@interview_bp.route(
    "/finish-interview",
    methods=["POST"]
)
def finish_interview():

    try:

        print("\n" + "=" * 60)
        print("FINISH INTERVIEW REQUEST")
        print("=" * 60)

        # --------------------------------------------------
        # Read request
        # --------------------------------------------------

        data = get_request_data()

        print(
            "Request data:",
            data
        )

        print(
            "Request data type:",
            type(data).__name__
        )

        # --------------------------------------------------
        # Get interview ID
        # --------------------------------------------------

        interview_id = data.get(
            "interview_id"
        )

        print(
            "Interview ID:",
            interview_id
        )

        # --------------------------------------------------
        # Validate ID
        # --------------------------------------------------

        if interview_id is None:

            print(
                "ERROR: Interview ID missing."
            )

            return error_response(
                "Interview ID is required.",
                400
            )

        try:

            interview_id = int(
                interview_id
            )

        except (
            ValueError,
            TypeError
        ):

            return error_response(
                "Interview ID must be a valid integer.",
                400
            )

        if interview_id <= 0:

            return error_response(
                "Interview ID must be greater than zero.",
                400
            )

        print(
            "Validated Interview ID:",
            interview_id
        )

        # --------------------------------------------------
        # Check interview exists
        # --------------------------------------------------

        print(
            "\nChecking interview..."
        )

        interview = InterviewModel.get_interview(
            interview_id
        )

        print(
            "Interview:",
            interview
        )

        if not interview:

            print(
                f"Interview {interview_id} not found."
            )

            return error_response(
                f"Interview {interview_id} not found.",
                404
            )

        # --------------------------------------------------
        # Complete interview
        # --------------------------------------------------

        print(
            "\nCompleting interview..."
        )

        complete_result = (
            InterviewModel.complete_interview(
                interview_id
            )
        )

        print(
            "complete_interview result:",
            complete_result
        )

        # --------------------------------------------------
        # Generate report
        # --------------------------------------------------

        print(
            "\nGenerating interview report..."
        )

        report = InterviewModel.report(
            interview_id
        )

        print(
            "Report:",
            report
        )

        # --------------------------------------------------
        # Handle missing report
        # --------------------------------------------------

        if report is None:

            print(
                "WARNING: Report returned None."
            )

            report = {}

        # --------------------------------------------------
        # Success
        # --------------------------------------------------

        print(
            "\nInterview completed successfully."
        )

        print("=" * 60)

        return jsonify({

            "success": True,

            "message":
                "Interview completed successfully.",

            "interview_id":
                interview_id,

            "report":
                report

        }), 200

    except Exception as e:

        print("\n" + "=" * 60)
        print("FINISH INTERVIEW ERROR")
        print("=" * 60)

        print(
            "Exception Type:",
            type(e).__name__
        )

        print(
            "Exception:",
            str(e)
        )

        traceback.print_exc()

        print("=" * 60)

        return error_response(
            str(e),
            500,
            type(e).__name__
        )


# ==========================================================
# GET REPORT
# ==========================================================

@interview_bp.route(
    "/report/<int:interview_id>",
    methods=["GET"]
)
def get_report(interview_id):

    try:

        print("\n" + "=" * 60)
        print("GET REPORT REQUEST")
        print("=" * 60)

        print(
            "Interview ID:",
            interview_id
        )

        # --------------------------------------------------
        # Get report
        # --------------------------------------------------

        report = InterviewModel.report(
            interview_id
        )

        print(
            "Report:",
            report
        )

        # --------------------------------------------------
        # Check report
        # --------------------------------------------------

        if report is None:

            return error_response(
                "Report not found.",
                404
            )

        # --------------------------------------------------
        # Response
        # --------------------------------------------------

        return jsonify({

            "success": True,

            "interview_id":
                interview_id,

            "report":
                report

        }), 200

    except Exception as e:

        print("\n" + "=" * 60)
        print("GET REPORT ERROR")
        print("=" * 60)

        print(
            "Exception Type:",
            type(e).__name__
        )

        print(
            "Exception:",
            str(e)
        )

        traceback.print_exc()

        print("=" * 60)

        return error_response(
            str(e),
            500,
            type(e).__name__
        )


# ==========================================================
# TEST GEMINI
# ==========================================================

@interview_bp.route(
    "/generate",
    methods=["POST"]
)
def generate_test_questions():

    try:

        print("\n" + "=" * 60)
        print("TEST GEMINI GENERATION")
        print("=" * 60)

        data = get_request_data()

        print(
            "Request data:",
            data
        )

        # --------------------------------------------------
        # Get parameters
        # --------------------------------------------------

        role = data.get(
            "role",
            "Software Developer"
        )

        experience = data.get(
            "experience",
            "Fresher"
        )

        difficulty = data.get(
            "difficulty",
            "Medium"
        )

        total_questions = data.get(
            "total_questions",
            10
        )

        # --------------------------------------------------
        # Convert question count
        # --------------------------------------------------

        try:

            total_questions = int(
                total_questions
            )

        except (
            ValueError,
            TypeError
        ):

            total_questions = 10

        total_questions = max(
            1,
            min(
                total_questions,
                20
            )
        )

        print(
            "Role:",
            role
        )

        print(
            "Experience:",
            experience
        )

        print(
            "Difficulty:",
            difficulty
        )

        print(
            "Total Questions:",
            total_questions
        )

        # --------------------------------------------------
        # Generate
        # --------------------------------------------------

        questions = gemini.generate_questions(

            role=role,

            experience=experience,

            difficulty=difficulty,

            total_questions=total_questions

        )

        print(
            "Generated questions:"
        )

        print(
            questions
        )

        # --------------------------------------------------
        # Validate
        # --------------------------------------------------

        if not isinstance(
            questions,
            list
        ):

            return error_response(
                "Gemini returned invalid question format.",
                500
            )

        # --------------------------------------------------
        # Response
        # --------------------------------------------------

        return jsonify({

            "success": True,

            "count":
                len(questions),

            "questions":
                questions

        }), 200

    except Exception as e:

        print("\n" + "=" * 60)
        print("TEST GEMINI ERROR")
        print("=" * 60)

        print(
            "Exception Type:",
            type(e).__name__
        )

        print(
            "Exception:",
            str(e)
        )

        traceback.print_exc()

        print("=" * 60)

        return error_response(
            str(e),
            500,
            type(e).__name__
        )


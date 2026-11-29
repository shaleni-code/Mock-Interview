# ============================================================
# INTERVIEW MODEL
# AI MOCK INTERVIEW SYSTEM
# ============================================================

import json
from decimal import Decimal

from backend.database.db import get_connection


class InterviewModel:

    # ==========================================================
    # DATABASE CONNECTION
    # ==========================================================

    @staticmethod
    def connection():

        conn = get_connection()

        if conn is None:
            raise Exception("MySQL connection failed.")

        return conn

    # ==========================================================
    # HELPER: CONVERT TUPLE TO DICT
    # ==========================================================

    @staticmethod
    def row_to_dict(row, columns):

        if row is None:
            return None

        if isinstance(row, dict):
            return row

        return dict(zip(columns, row))

    # ==========================================================
    # HELPER: SAFE NUMBER
    # ==========================================================

    @staticmethod
    def safe_number(value, default=0):

        if value is None:
            return default

        if isinstance(value, Decimal):
            return float(value)

        try:
            return float(value)
        except (TypeError, ValueError):
            return default

    # ==========================================================
    # CREATE INTERVIEW
    # ==========================================================

    @staticmethod
    def create_interview(
        user_id,
        role,
        experience,
        difficulty,
        interview_type="Technical",
        total_questions=10,
        duration=0
    ):

        conn = InterviewModel.connection()
        cursor = conn.cursor()

        try:

            sql = """
                INSERT INTO interviews
                (
                    user_id,
                    role,
                    experience,
                    difficulty,
                    interview_type,
                    total_questions,
                    duration,
                    status,
                    started_at,
                    completed
                )
                VALUES
                (
                    %s,
                    %s,
                    %s,
                    %s,
                    %s,
                    %s,
                    %s,
                    'Running',
                    NOW(),
                    0
                )
            """

            cursor.execute(
                sql,
                (
                    user_id,
                    role,
                    experience,
                    difficulty,
                    interview_type,
                    total_questions,
                    duration
                )
            )

            conn.commit()

            interview_id = cursor.lastrowid

            print(
                f"Interview created successfully. ID: {interview_id}"
            )

            return interview_id

        except Exception as e:

            conn.rollback()

            print("Create Interview Error:", e)

            raise

        finally:

            cursor.close()
            conn.close()

    # ==========================================================
    # GET INTERVIEW
    # ==========================================================

    @staticmethod
    def get_interview(interview_id):

        conn = InterviewModel.connection()
        cursor = conn.cursor()

        try:

            cursor.execute(
                """
                SELECT
                    id,
                    user_id,
                    role,
                    experience,
                    difficulty,
                    interview_type,
                    total_questions,
                    duration,
                    status,
                    started_at,
                    finished_at,
                    overall_score,
                    communication_score,
                    technical_score,
                    confidence_score,
                    completed
                FROM interviews
                WHERE id=%s
                """,
                (interview_id,)
            )

            row = cursor.fetchone()

            if not row:
                return None

            columns = [
                "id",
                "user_id",
                "role",
                "experience",
                "difficulty",
                "interview_type",
                "total_questions",
                "duration",
                "status",
                "started_at",
                "finished_at",
                "overall_score",
                "communication_score",
                "technical_score",
                "confidence_score",
                "completed"
            ]

            return InterviewModel.row_to_dict(row, columns)

        except Exception as e:

            print("Get Interview Error:", e)

            raise

        finally:

            cursor.close()
            conn.close()

    # ==========================================================
    # GET USER INTERVIEWS
    # ==========================================================

    @staticmethod
    def get_user_interviews(user_id):

        conn = InterviewModel.connection()
        cursor = conn.cursor()

        try:

            cursor.execute(
                """
                SELECT
                    id,
                    user_id,
                    role,
                    experience,
                    difficulty,
                    interview_type,
                    total_questions,
                    duration,
                    status,
                    started_at,
                    finished_at,
                    overall_score,
                    communication_score,
                    technical_score,
                    confidence_score,
                    completed
                FROM interviews
                WHERE user_id=%s
                ORDER BY started_at DESC
                """,
                (user_id,)
            )

            rows = cursor.fetchall()

            columns = [
                "id",
                "user_id",
                "role",
                "experience",
                "difficulty",
                "interview_type",
                "total_questions",
                "duration",
                "status",
                "started_at",
                "finished_at",
                "overall_score",
                "communication_score",
                "technical_score",
                "confidence_score",
                "completed"
            ]

            return [
                InterviewModel.row_to_dict(row, columns)
                for row in rows
            ]

        except Exception as e:

            print("User Interview Error:", e)

            raise

        finally:

            cursor.close()
            conn.close()

    # ==========================================================
    # UPDATE INTERVIEW STATUS
    # ==========================================================

    @staticmethod
    def update_status(interview_id, status):

        conn = InterviewModel.connection()
        cursor = conn.cursor()

        try:

            cursor.execute(
                """
                UPDATE interviews
                SET status=%s
                WHERE id=%s
                """,
                (
                    status,
                    interview_id
                )
            )

            conn.commit()

            return True

        except Exception as e:

            conn.rollback()

            print("Status Update Error:", e)

            raise

        finally:

            cursor.close()
            conn.close()

    # ==========================================================
    # DELETE INTERVIEW
    # ==========================================================

    @staticmethod
    def delete_interview(interview_id):

        conn = InterviewModel.connection()
        cursor = conn.cursor()

        try:

            # Delete answers
            cursor.execute(
                """
                DELETE FROM answers
                WHERE interview_id=%s
                """,
                (interview_id,)
            )

            # Delete questions
            cursor.execute(
                """
                DELETE FROM questions
                WHERE interview_id=%s
                """,
                (interview_id,)
            )

            # Delete interview
            cursor.execute(
                """
                DELETE FROM interviews
                WHERE id=%s
                """,
                (interview_id,)
            )

            conn.commit()

            return True

        except Exception as e:

            conn.rollback()

            print("Delete Interview Error:", e)

            raise

        finally:

            cursor.close()
            conn.close()

    # ==========================================================
    # SAVE QUESTIONS
    # ==========================================================

    @staticmethod
    def save_questions(interview_id, questions):

        conn = InterviewModel.connection()
        cursor = conn.cursor()

        try:

            # Remove old questions first.
            # This prevents duplicate questions if the API
            # is called more than once for the same interview.

            cursor.execute(
                """
                DELETE FROM questions
                WHERE interview_id=%s
                """,
                (interview_id,)
            )

            saved_count = 0

            for index, item in enumerate(questions, start=1):

                if isinstance(item, dict):

                    question = str(
                        item.get("question", "")
                    ).strip()

                    category = item.get(
                        "category",
                        "General"
                    )

                else:

                    question = str(item).strip()

                    category = "General"

                if not question:
                    continue

                cursor.execute(
                    """
                    INSERT INTO questions
                    (
                        interview_id,
                        question,
                        category,
                        question_order,
                        ai_generated,
                        is_answered
                    )
                    VALUES
                    (
                        %s,
                        %s,
                        %s,
                        %s,
                        1,
                        0
                    )
                    """,
                    (
                        interview_id,
                        question,
                        category,
                        index
                    )
                )

                saved_count += 1

            conn.commit()

            print(
                f"Saved {saved_count} questions "
                f"for interview {interview_id}"
            )

            return True

        except Exception as e:

            conn.rollback()

            print("Save Questions Error:", e)

            raise

        finally:

            cursor.close()
            conn.close()

    # ==========================================================
    # GET ALL QUESTIONS
    # ==========================================================

    @staticmethod
    def get_questions(interview_id):

        conn = InterviewModel.connection()
        cursor = conn.cursor()

        try:

            cursor.execute(
                """
                SELECT
                    id,
                    interview_id,
                    question,
                    category,
                    question_order,
                    ai_generated,
                    is_answered
                FROM questions
                WHERE interview_id=%s
                ORDER BY question_order ASC
                """,
                (interview_id,)
            )

            rows = cursor.fetchall()

            columns = [
                "id",
                "interview_id",
                "question",
                "category",
                "question_order",
                "ai_generated",
                "is_answered"
            ]

            return [
                InterviewModel.row_to_dict(row, columns)
                for row in rows
            ]

        except Exception as e:

            print("Get Questions Error:", e)

            raise

        finally:

            cursor.close()
            conn.close()

    # ==========================================================
    # GET SINGLE QUESTION
    # ==========================================================

    @staticmethod
    def get_question(question_id):

        conn = InterviewModel.connection()
        cursor = conn.cursor()

        try:

            cursor.execute(
                """
                SELECT
                    id,
                    interview_id,
                    question,
                    category,
                    question_order,
                    ai_generated,
                    is_answered
                FROM questions
                WHERE id=%s
                """,
                (question_id,)
            )

            row = cursor.fetchone()

            if not row:
                return None

            columns = [
                "id",
                "interview_id",
                "question",
                "category",
                "question_order",
                "ai_generated",
                "is_answered"
            ]

            return InterviewModel.row_to_dict(
                row,
                columns
            )

        except Exception as e:

            print("Get Question Error:", e)

            raise

        finally:

            cursor.close()
            conn.close()

    # ==========================================================
    # GET FIRST QUESTION
    # ==========================================================

    @staticmethod
    def get_first_question(interview_id):

        conn = InterviewModel.connection()
        cursor = conn.cursor()

        try:

            cursor.execute(
                """
                SELECT
                    id,
                    interview_id,
                    question,
                    category,
                    question_order,
                    ai_generated,
                    is_answered
                FROM questions
                WHERE interview_id=%s
                ORDER BY question_order ASC
                LIMIT 1
                """,
                (interview_id,)
            )

            row = cursor.fetchone()

            if not row:
                return None

            columns = [
                "id",
                "interview_id",
                "question",
                "category",
                "question_order",
                "ai_generated",
                "is_answered"
            ]

            return InterviewModel.row_to_dict(
                row,
                columns
            )

        except Exception as e:

            print("First Question Error:", e)

            raise

        finally:

            cursor.close()
            conn.close()

    # ==========================================================
    # GET NEXT QUESTION
    # ==========================================================

    @staticmethod
    def get_next_question(
        interview_id,
        current_order
    ):

        conn = InterviewModel.connection()
        cursor = conn.cursor()

        try:

            cursor.execute(
                """
                SELECT
                    id,
                    interview_id,
                    question,
                    category,
                    question_order,
                    ai_generated,
                    is_answered
                FROM questions
                WHERE interview_id=%s
                AND question_order>%s
                ORDER BY question_order ASC
                LIMIT 1
                """,
                (
                    interview_id,
                    current_order
                )
            )

            row = cursor.fetchone()

            if not row:
                return None

            columns = [
                "id",
                "interview_id",
                "question",
                "category",
                "question_order",
                "ai_generated",
                "is_answered"
            ]

            return InterviewModel.row_to_dict(
                row,
                columns
            )

        except Exception as e:

            print("Next Question Error:", e)

            raise

        finally:

            cursor.close()
            conn.close()

    # ==========================================================
    # GET PREVIOUS QUESTION
    # ==========================================================

    @staticmethod
    def get_previous_question(
        interview_id,
        current_order
    ):

        conn = InterviewModel.connection()
        cursor = conn.cursor()

        try:

            cursor.execute(
                """
                SELECT
                    id,
                    interview_id,
                    question,
                    category,
                    question_order,
                    ai_generated,
                    is_answered
                FROM questions
                WHERE interview_id=%s
                AND question_order<%s
                ORDER BY question_order DESC
                LIMIT 1
                """,
                (
                    interview_id,
                    current_order
                )
            )

            row = cursor.fetchone()

            if not row:
                return None

            columns = [
                "id",
                "interview_id",
                "question",
                "category",
                "question_order",
                "ai_generated",
                "is_answered"
            ]

            return InterviewModel.row_to_dict(
                row,
                columns
            )

        except Exception as e:

            print("Previous Question Error:", e)

            raise

        finally:

            cursor.close()
            conn.close()

    # ==========================================================
    # TOTAL QUESTIONS
    # ==========================================================

    @staticmethod
    def total_questions(interview_id):

        conn = InterviewModel.connection()
        cursor = conn.cursor()

        try:

            cursor.execute(
                """
                SELECT COUNT(*) AS total
                FROM questions
                WHERE interview_id=%s
                """,
                (interview_id,)
            )

            row = cursor.fetchone()

            if not row:
                return 0

            if isinstance(row, dict):
                return int(row.get("total", 0) or 0)

            return int(row[0] or 0)

        except Exception as e:

            print("Total Questions Error:", e)

            raise

        finally:

            cursor.close()
            conn.close()

    # ==========================================================
    # ANSWERED QUESTIONS
    # ==========================================================

    @staticmethod
    def answered_questions(interview_id):

        conn = InterviewModel.connection()
        cursor = conn.cursor()

        try:

            cursor.execute(
                """
                SELECT COUNT(*) AS total
                FROM questions
                WHERE interview_id=%s
                AND is_answered=1
                """,
                (interview_id,)
            )

            row = cursor.fetchone()

            if not row:
                return 0

            if isinstance(row, dict):
                return int(row.get("total", 0) or 0)

            return int(row[0] or 0)

        except Exception as e:

            print("Answered Questions Error:", e)

            raise

        finally:

            cursor.close()
            conn.close()

    # ==========================================================
    # MARK QUESTION ANSWERED
    # ==========================================================

    @staticmethod
    def mark_answered(question_id):

        conn = InterviewModel.connection()
        cursor = conn.cursor()

        try:

            cursor.execute(
                """
                UPDATE questions
                SET is_answered=1
                WHERE id=%s
                """,
                (question_id,)
            )

            conn.commit()

            return True

        except Exception as e:

            conn.rollback()

            print("Mark Answered Error:", e)

            raise

        finally:

            cursor.close()
            conn.close()

    # ==========================================================
    # SAVE ANSWER
    # ==========================================================

    @staticmethod
    def save_answer(
        question_id,
        answer,
        result,
        transcript=None,
        duration=0
    ):

        conn = InterviewModel.connection()
        cursor = conn.cursor()

        try:

            # --------------------------------------------------
            # GET INTERVIEW ID FROM QUESTION
            # --------------------------------------------------

            cursor.execute(
                """
                SELECT interview_id
                FROM questions
                WHERE id=%s
                """,
                (question_id,)
            )

            row = cursor.fetchone()

            if not row:

                raise Exception(
                    "Question not found."
                )

            if isinstance(row, dict):

                interview_id = row["interview_id"]

            else:

                interview_id = row[0]

            # --------------------------------------------------
            # VALIDATE RESULT
            # --------------------------------------------------

            if not isinstance(result, dict):

                result = {}

            communication = InterviewModel.safe_number(
                result.get("communication", 0)
            )

            technical = InterviewModel.safe_number(
                result.get("technical", 0)
            )

            grammar = InterviewModel.safe_number(
                result.get("grammar", 0)
            )

            confidence = InterviewModel.safe_number(
                result.get("confidence", 0)
            )

            pronunciation = InterviewModel.safe_number(
                result.get("pronunciation", 0)
            )

            vocabulary = InterviewModel.safe_number(
                result.get("vocabulary", 0)
            )

            fluency = InterviewModel.safe_number(
                result.get("fluency", 0)
            )

            overall = InterviewModel.safe_number(
                result.get(
                    "overall_score",
                    result.get("overall", 0)
                )
            )

            feedback = result.get(
                "feedback",
                ""
            )

            strengths = json.dumps(
                result.get("strengths", []),
                ensure_ascii=False
            )

            improvements = json.dumps(
                result.get("improvements", []),
                ensure_ascii=False
            )

            # --------------------------------------------------
            # INSERT ANSWER
            # --------------------------------------------------

            cursor.execute(
                """
                INSERT INTO answers
                (
                    interview_id,
                    question_id,
                    answer,
                    transcript,
                    duration,
                    communication,
                    technical,
                    grammar,
                    confidence,
                    pronunciation,
                    vocabulary,
                    fluency,
                    overall_score,
                    feedback,
                    strengths,
                    improvements
                )
                VALUES
                (
                    %s,
                    %s,
                    %s,
                    %s,
                    %s,
                    %s,
                    %s,
                    %s,
                    %s,
                    %s,
                    %s,
                    %s,
                    %s,
                    %s,
                    %s,
                    %s
                )
                """,
                (
                    interview_id,
                    question_id,
                    answer,
                    transcript,
                    duration,
                    communication,
                    technical,
                    grammar,
                    confidence,
                    pronunciation,
                    vocabulary,
                    fluency,
                    overall,
                    feedback,
                    strengths,
                    improvements
                )
            )

            answer_id = cursor.lastrowid

            # --------------------------------------------------
            # MARK QUESTION ANSWERED
            # --------------------------------------------------

            cursor.execute(
                """
                UPDATE questions
                SET is_answered=1
                WHERE id=%s
                """,
                (question_id,)
            )

            conn.commit()

            return answer_id

        except Exception as e:

            conn.rollback()

            print("Save Answer Error:", e)

            raise

        finally:

            cursor.close()
            conn.close()

    # ==========================================================
    # UPDATE ANSWER
    # ==========================================================

    @staticmethod
    def update_answer(
        question_id,
        answer,
        result,
        transcript=None,
        duration=0
    ):

        conn = InterviewModel.connection()
        cursor = conn.cursor()

        try:

            if not isinstance(result, dict):
                result = {}

            communication = InterviewModel.safe_number(
                result.get("communication", 0)
            )

            technical = InterviewModel.safe_number(
                result.get("technical", 0)
            )

            grammar = InterviewModel.safe_number(
                result.get("grammar", 0)
            )

            confidence = InterviewModel.safe_number(
                result.get("confidence", 0)
            )

            pronunciation = InterviewModel.safe_number(
                result.get("pronunciation", 0)
            )

            vocabulary = InterviewModel.safe_number(
                result.get("vocabulary", 0)
            )

            fluency = InterviewModel.safe_number(
                result.get("fluency", 0)
            )

            overall = InterviewModel.safe_number(
                result.get(
                    "overall_score",
                    result.get("overall", 0)
                )
            )

            feedback = result.get(
                "feedback",
                ""
            )

            strengths = json.dumps(
                result.get("strengths", []),
                ensure_ascii=False
            )

            improvements = json.dumps(
                result.get("improvements", []),
                ensure_ascii=False
            )

            cursor.execute(
                """
                UPDATE answers
                SET
                    answer=%s,
                    transcript=%s,
                    duration=%s,
                    communication=%s,
                    technical=%s,
                    grammar=%s,
                    confidence=%s,
                    pronunciation=%s,
                    vocabulary=%s,
                    fluency=%s,
                    overall_score=%s,
                    feedback=%s,
                    strengths=%s,
                    improvements=%s
                WHERE question_id=%s
                """,
                (
                    answer,
                    transcript,
                    duration,
                    communication,
                    technical,
                    grammar,
                    confidence,
                    pronunciation,
                    vocabulary,
                    fluency,
                    overall,
                    feedback,
                    strengths,
                    improvements,
                    question_id
                )
            )

            conn.commit()

            return True

        except Exception as e:

            conn.rollback()

            print("Update Answer Error:", e)

            raise

        finally:

            cursor.close()
            conn.close()

    # ==========================================================
    # GET SINGLE ANSWER
    # ==========================================================

    @staticmethod
    def get_answer(question_id):

        conn = InterviewModel.connection()
        cursor = conn.cursor()

        try:

            cursor.execute(
                """
                SELECT
                    id,
                    interview_id,
                    question_id,
                    answer,
                    transcript,
                    duration,
                    communication,
                    technical,
                    grammar,
                    confidence,
                    pronunciation,
                    vocabulary,
                    fluency,
                    overall_score,
                    feedback,
                    strengths,
                    improvements,
                    submitted_at
                FROM answers
                WHERE question_id=%s
                """,
                (question_id,)
            )

            row = cursor.fetchone()

            if not row:
                return None

            columns = [
                "id",
                "interview_id",
                "question_id",
                "answer",
                "transcript",
                "duration",
                "communication",
                "technical",
                "grammar",
                "confidence",
                "pronunciation",
                "vocabulary",
                "fluency",
                "overall_score",
                "feedback",
                "strengths",
                "improvements",
                "submitted_at"
            ]

            return InterviewModel.row_to_dict(
                row,
                columns
            )

        except Exception as e:

            print("Get Answer Error:", e)

            raise

        finally:

            cursor.close()
            conn.close()

    # ==========================================================
    # GET ALL ANSWERS
    # ==========================================================

    @staticmethod
    def get_answers(interview_id):

        conn = InterviewModel.connection()
        cursor = conn.cursor()

        try:

            cursor.execute(
                """
                SELECT
                    q.question_order,
                    q.question,
                    q.category,

                    a.answer,
                    a.transcript,
                    a.duration,

                    a.communication,
                    a.technical,
                    a.grammar,
                    a.confidence,
                    a.pronunciation,
                    a.vocabulary,
                    a.fluency,

                    a.overall_score,

                    a.feedback,
                    a.strengths,
                    a.improvements,

                    a.submitted_at

                FROM answers a

                INNER JOIN questions q
                    ON a.question_id=q.id

                WHERE a.interview_id=%s

                ORDER BY q.question_order ASC
                """,
                (interview_id,)
            )

            rows = cursor.fetchall()

            columns = [
                "question_order",
                "question",
                "category",
                "answer",
                "transcript",
                "duration",
                "communication",
                "technical",
                "grammar",
                "confidence",
                "pronunciation",
                "vocabulary",
                "fluency",
                "overall_score",
                "feedback",
                "strengths",
                "improvements",
                "submitted_at"
            ]

            return [
                InterviewModel.row_to_dict(row, columns)
                for row in rows
            ]

        except Exception as e:

            print("Get Answers Error:", e)

            raise

        finally:

            cursor.close()
            conn.close()

    # ==========================================================
    # CALCULATE SCORES
    # ==========================================================

    @staticmethod
    def calculate_scores(interview_id):

        conn = InterviewModel.connection()
        cursor = conn.cursor()

        try:

            cursor.execute(
                """
                SELECT

                    ROUND(
                        COALESCE(AVG(overall_score), 0),
                        2
                    ) AS overall_score,

                    ROUND(
                        COALESCE(AVG(communication), 0),
                        2
                    ) AS communication,

                    ROUND(
                        COALESCE(AVG(technical), 0),
                        2
                    ) AS technical,

                    ROUND(
                        COALESCE(AVG(grammar), 0),
                        2
                    ) AS grammar,

                    ROUND(
                        COALESCE(AVG(confidence), 0),
                        2
                    ) AS confidence,

                    ROUND(
                        COALESCE(AVG(pronunciation), 0),
                        2
                    ) AS pronunciation,

                    ROUND(
                        COALESCE(AVG(vocabulary), 0),
                        2
                    ) AS vocabulary,

                    ROUND(
                        COALESCE(AVG(fluency), 0),
                        2
                    ) AS fluency

                FROM answers

                WHERE interview_id=%s
                """,
                (interview_id,)
            )

            row = cursor.fetchone()

            if not row:

                return {
                    "overall_score": 0,
                    "communication": 0,
                    "technical": 0,
                    "grammar": 0,
                    "confidence": 0,
                    "pronunciation": 0,
                    "vocabulary": 0,
                    "fluency": 0
                }

            if isinstance(row, dict):

                return {
                    "overall_score":
                        InterviewModel.safe_number(
                            row.get("overall_score")
                        ),

                    "communication":
                        InterviewModel.safe_number(
                            row.get("communication")
                        ),

                    "technical":
                        InterviewModel.safe_number(
                            row.get("technical")
                        ),

                    "grammar":
                        InterviewModel.safe_number(
                            row.get("grammar")
                        ),

                    "confidence":
                        InterviewModel.safe_number(
                            row.get("confidence")
                        ),

                    "pronunciation":
                        InterviewModel.safe_number(
                            row.get("pronunciation")
                        ),

                    "vocabulary":
                        InterviewModel.safe_number(
                            row.get("vocabulary")
                        ),

                    "fluency":
                        InterviewModel.safe_number(
                            row.get("fluency")
                        )
                }

            return {
                "overall_score":
                    InterviewModel.safe_number(row[0]),

                "communication":
                    InterviewModel.safe_number(row[1]),

                "technical":
                    InterviewModel.safe_number(row[2]),

                "grammar":
                    InterviewModel.safe_number(row[3]),

                "confidence":
                    InterviewModel.safe_number(row[4]),

                "pronunciation":
                    InterviewModel.safe_number(row[5]),

                "vocabulary":
                    InterviewModel.safe_number(row[6]),

                "fluency":
                    InterviewModel.safe_number(row[7])
            }

        except Exception as e:

            print("Calculate Score Error:", e)

            raise

        finally:

            cursor.close()
            conn.close()

    # ==========================================================
    # COMPLETE INTERVIEW
    # ==========================================================

    @staticmethod
    def complete_interview(interview_id):

        conn = InterviewModel.connection()
        cursor = conn.cursor()

        try:

            print(
                "\nCalculating scores for interview:",
                interview_id
            )

            scores = InterviewModel.calculate_scores(
                interview_id
            )

            print(
                "Calculated Scores:",
                scores
            )

            cursor.execute(
                """
                UPDATE interviews

                SET
                    status=%s,
                    completed=1,
                    finished_at=NOW(),
                    overall_score=%s,
                    communication_score=%s,
                    technical_score=%s,
                    confidence_score=%s

                WHERE id=%s
                """,
                (
                    "Completed",

                    scores["overall_score"],

                    scores["communication"],

                    scores["technical"],

                    scores["confidence"],

                    interview_id
                )
            )

            conn.commit()

            print(
                f"Interview {interview_id} "
                f"completed successfully."
            )

            return True

        except Exception as e:

            conn.rollback()

            print(
                "Complete Interview Error:",
                e
            )

            raise

        finally:

            cursor.close()
            conn.close()

    # ==========================================================
    # REPORT
    # ==========================================================

    @staticmethod
    def report(interview_id):

        conn = InterviewModel.connection()
        cursor = conn.cursor()

        try:

            # --------------------------------------------------
            # INTERVIEW
            # --------------------------------------------------

            cursor.execute(
                """
                SELECT
                    id,
                    user_id,
                    role,
                    experience,
                    difficulty,
                    interview_type,
                    total_questions,
                    duration,
                    status,
                    started_at,
                    finished_at,
                    overall_score,
                    communication_score,
                    technical_score,
                    confidence_score,
                    completed
                FROM interviews
                WHERE id=%s
                """,
                (interview_id,)
            )

            row = cursor.fetchone()

            if not row:
                return None

            interview_columns = [
                "id",
                "user_id",
                "role",
                "experience",
                "difficulty",
                "interview_type",
                "total_questions",
                "duration",
                "status",
                "started_at",
                "finished_at",
                "overall_score",
                "communication_score",
                "technical_score",
                "confidence_score",
                "completed"
            ]

            interview = InterviewModel.row_to_dict(
                row,
                interview_columns
            )

            # --------------------------------------------------
            # QUESTIONS + ANSWERS
            # --------------------------------------------------

            cursor.execute(
                """
                SELECT

                    q.id,
                    q.question_order,
                    q.question,
                    q.category,

                    a.answer,
                    a.communication,
                    a.technical,
                    a.grammar,
                    a.confidence,
                    a.pronunciation,
                    a.vocabulary,
                    a.fluency,
                    a.overall_score,
                    a.feedback,
                    a.strengths,
                    a.improvements

                FROM questions q

                LEFT JOIN answers a
                    ON q.id=a.question_id

                WHERE q.interview_id=%s

                ORDER BY q.question_order ASC
                """,
                (interview_id,)
            )

            rows = cursor.fetchall()

            question_columns = [
                "id",
                "question_order",
                "question",
                "category",
                "answer",
                "communication",
                "technical",
                "grammar",
                "confidence",
                "pronunciation",
                "vocabulary",
                "fluency",
                "overall_score",
                "feedback",
                "strengths",
                "improvements"
            ]

            question_report = [
                InterviewModel.row_to_dict(
                    row,
                    question_columns
                )
                for row in rows
            ]

            # --------------------------------------------------
            # RETURN REPORT
            # --------------------------------------------------

            return {

                "interview": interview,

                "scores": {

                    "overall":
                        InterviewModel.safe_number(
                            interview.get(
                                "overall_score"
                            )
                        ),

                    "communication":
                        InterviewModel.safe_number(
                            interview.get(
                                "communication_score"
                            )
                        ),

                    "technical":
                        InterviewModel.safe_number(
                            interview.get(
                                "technical_score"
                            )
                        ),

                    "confidence":
                        InterviewModel.safe_number(
                            interview.get(
                                "confidence_score"
                            )
                        )
                },

                "questions": question_report

            }

        except Exception as e:

            print("Report Error:", e)

            raise

        finally:

            cursor.close()
            conn.close()

    # ==========================================================
    # DASHBOARD STATISTICS
    # ==========================================================

    @staticmethod
    def dashboard_statistics(user_id):

        conn = InterviewModel.connection()
        cursor = conn.cursor()

        try:

            cursor.execute(
                """
                SELECT

                    COUNT(*) AS total,

                    COALESCE(
                        SUM(
                            CASE
                                WHEN completed=1
                                THEN 1
                                ELSE 0
                            END
                        ),
                        0
                    ) AS completed,

                    COALESCE(
                        SUM(
                            CASE
                                WHEN completed=0
                                THEN 1
                                ELSE 0
                            END
                        ),
                        0
                    ) AS running,

                    COALESCE(
                        ROUND(
                            AVG(
                                CASE
                                    WHEN completed=1
                                    THEN overall_score
                                END
                            ),
                            2
                        ),
                        0
                    ) AS average_score,

                    COALESCE(
                        MAX(
                            CASE
                                WHEN completed=1
                                THEN overall_score
                            END
                        ),
                        0
                    ) AS best_score

                FROM interviews

                WHERE user_id=%s
                """,
                (user_id,)
            )

            row = cursor.fetchone()

            if not row:

                return {
                    "total": 0,
                    "completed": 0,
                    "running": 0,
                    "average_score": 0,
                    "best_score": 0
                }

            if isinstance(row, dict):

                return {
                    "total":
                        int(row.get("total", 0) or 0),

                    "completed":
                        int(row.get("completed", 0) or 0),

                    "running":
                        int(row.get("running", 0) or 0),

                    "average_score":
                        InterviewModel.safe_number(
                            row.get("average_score")
                        ),

                    "best_score":
                        InterviewModel.safe_number(
                            row.get("best_score")
                        )
                }

            return {
                "total":
                    int(row[0] or 0),

                "completed":
                    int(row[1] or 0),

                "running":
                    int(row[2] or 0),

                "average_score":
                    InterviewModel.safe_number(
                        row[3]
                    ),

                "best_score":
                    InterviewModel.safe_number(
                        row[4]
                    )
            }

        except Exception as e:

            print("Dashboard Error:", e)

            raise

        finally:

            cursor.close()
            conn.close()

    # ==========================================================
    # RECENT INTERVIEWS
    # ==========================================================

    @staticmethod
    def recent_interviews(
        user_id,
        limit=5
    ):

        conn = InterviewModel.connection()
        cursor = conn.cursor()

        try:

            limit = max(
                1,
                min(int(limit), 100)
            )

            cursor.execute(
                f"""
                SELECT
                    id,
                    role,
                    experience,
                    difficulty,
                    interview_type,
                    overall_score,
                    status,
                    started_at,
                    finished_at
                FROM interviews
                WHERE user_id=%s
                ORDER BY started_at DESC
                LIMIT {limit}
                """,
                (user_id,)
            )

            rows = cursor.fetchall()

            columns = [
                "id",
                "role",
                "experience",
                "difficulty",
                "interview_type",
                "overall_score",
                "status",
                "started_at",
                "finished_at"
            ]

            return [
                InterviewModel.row_to_dict(
                    row,
                    columns
                )
                for row in rows
            ]

        except Exception as e:

            print(
                "Recent Interview Error:",
                e
            )

            raise

        finally:

            cursor.close()
            conn.close()

    # ==========================================================
    # INTERVIEW EXISTS
    # ==========================================================

    @staticmethod
    def exists(interview_id):

        conn = InterviewModel.connection()
        cursor = conn.cursor()

        try:

            cursor.execute(
                """
                SELECT id
                FROM interviews
                WHERE id=%s
                LIMIT 1
                """,
                (interview_id,)
            )

            return cursor.fetchone() is not None

        except Exception as e:

            print(
                "Interview Exists Error:",
                e
            )

            raise

        finally:

            cursor.close()
            conn.close()

    # ==========================================================
    # TOTAL ANSWERS
    # ==========================================================

    @staticmethod
    def total_answers(interview_id):

        conn = InterviewModel.connection()
        cursor = conn.cursor()

        try:

            cursor.execute(
                """
                SELECT COUNT(*) AS total
                FROM answers
                WHERE interview_id=%s
                """,
                (interview_id,)
            )

            row = cursor.fetchone()

            if not row:
                return 0

            if isinstance(row, dict):

                return int(
                    row.get("total", 0) or 0
                )

            return int(
                row[0] or 0
            )

        except Exception as e:

            print(
                "Total Answers Error:",
                e
            )

            raise

        finally:

            cursor.close()
            conn.close()

    # ==========================================================
    # GET ALL INTERVIEWS
    # ==========================================================

    @staticmethod
    def get_all_interviews(user_id):

        conn = InterviewModel.connection()
        cursor = conn.cursor()

        try:

            cursor.execute(
                """
                SELECT
                    id,
                    user_id,
                    role,
                    experience,
                    difficulty,
                    interview_type,
                    total_questions,
                    duration,
                    status,
                    started_at,
                    finished_at,
                    overall_score,
                    communication_score,
                    technical_score,
                    confidence_score,
                    completed
                FROM interviews
                WHERE user_id=%s
                ORDER BY started_at DESC
                """,
                (user_id,)
            )

            rows = cursor.fetchall()

            columns = [
                "id",
                "user_id",
                "role",
                "experience",
                "difficulty",
                "interview_type",
                "total_questions",
                "duration",
                "status",
                "started_at",
                "finished_at",
                "overall_score",
                "communication_score",
                "technical_score",
                "confidence_score",
                "completed"
            ]

            return [
                InterviewModel.row_to_dict(
                    row,
                    columns
                )
                for row in rows
            ]

        except Exception as e:

            print(
                "Get All Interviews Error:",
                e
            )

            raise

        finally:

            cursor.close()
            
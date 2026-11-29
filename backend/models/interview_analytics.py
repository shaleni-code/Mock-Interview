"""
backend/models/interview_analytics.py
PyMySQL Version
"""

from backend.database.db import (
    fetch_one,
    fetch_all,
    execute_insert,
    execute_query,
)


class InterviewAnalytics:

    @staticmethod
    def create(
        interview_id,
        confidence,
        eye_contact,
        emotion,
        head_pose,
        blink_count,
        speech_rate,
        filler_words,
    ):
        query = """
        INSERT INTO interview_analytics
        (
            interview_id,
            confidence,
            eye_contact,
            emotion,
            head_pose,
            blink_count,
            speech_rate,
            filler_words
        )
        VALUES
        (%s,%s,%s,%s,%s,%s,%s,%s)
        """

        return execute_insert(
            query,
            (
                interview_id,
                confidence,
                eye_contact,
                emotion,
                head_pose,
                blink_count,
                speech_rate,
                filler_words,
            ),
        )

    @staticmethod
    def get_by_interview(interview_id):
        return fetch_one(
            """
            SELECT *
            FROM interview_analytics
            WHERE interview_id=%s
            """,
            (interview_id,),
        )

    @staticmethod
    def get_all():
        return fetch_all(
            """
            SELECT *
            FROM interview_analytics
            ORDER BY id DESC
            """
        )

    @staticmethod
    def update(
        interview_id,
        confidence,
        eye_contact,
        emotion,
        head_pose,
        blink_count,
        speech_rate,
        filler_words,
    ):
        return execute_query(
            """
            UPDATE interview_analytics
            SET
                confidence=%s,
                eye_contact=%s,
                emotion=%s,
                head_pose=%s,
                blink_count=%s,
                speech_rate=%s,
                filler_words=%s
            WHERE interview_id=%s
            """,
            (
                confidence,
                eye_contact,
                emotion,
                head_pose,
                blink_count,
                speech_rate,
                filler_words,
                interview_id,
            ),
        )

    @staticmethod
    def delete(interview_id):
        return execute_query(
            """
            DELETE FROM interview_analytics
            WHERE interview_id=%s
            """,
            (interview_id,),
        )


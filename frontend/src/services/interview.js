// ==========================================================
// AI MOCK INTERVIEW - INTERVIEW API SERVICE
// ==========================================================

const API_BASE_URL = "http://127.0.0.1:5000/api";

// ==========================================================
// Helper: Parse API Response
// ==========================================================

const handleResponse = async (response) => {
    let data = null;

    try {
        data = await response.json();
    } catch (error) {
        throw new Error(
            `Server returned an invalid response. HTTP ${response.status}`
        );
    }

    if (!response.ok) {
        throw new Error(
            data?.message ||
            data?.error ||
            `Request failed with status ${response.status}`
        );
    }

    return data;
};

// ==========================================================
// Helper: Get JSON Headers
// ==========================================================

const jsonHeaders = {
    "Content-Type": "application/json",
    Accept: "application/json",
};

// ==========================================================
// START INTERVIEW
// ==========================================================

export const startInterview = async ({
    role,
    experience,
    difficulty,
    interview_type = "Technical",
    question_count = 10,
}) => {

    try {

        const response = await fetch(
            `${API_BASE_URL}/start-interview`,
            {
                method: "POST",
                headers: jsonHeaders,

                body: JSON.stringify({
                    role,
                    experience,
                    difficulty,
                    interview_type,
                    question_count,
                }),
            }
        );

        const data = await handleResponse(response);

        if (!data.success) {
            throw new Error(
                data.message || "Failed to start interview."
            );
        }

        return data;

    } catch (error) {

        console.error(
            "START INTERVIEW ERROR:",
            error
        );

        throw error;
    }
};

// ==========================================================
// GENERATE QUESTIONS
// ==========================================================

export const generateQuestions = async ({
    interview_id,
    role,
    experience,
    difficulty,
    question_count = 10,
}) => {

    try {

        if (!interview_id) {
            throw new Error(
                "Interview ID is required."
            );
        }

        const response = await fetch(
            `${API_BASE_URL}/questions`,
            {
                method: "POST",
                headers: jsonHeaders,

                body: JSON.stringify({
                    interview_id,
                    role,
                    experience,
                    difficulty,
                    question_count,
                }),
            }
        );

        const data = await handleResponse(response);

        if (!data.success) {
            throw new Error(
                data.message ||
                "Failed to generate questions."
            );
        }

        return data;

    } catch (error) {

        console.error(
            "GENERATE QUESTIONS ERROR:",
            error
        );

        throw error;
    }
};

// ==========================================================
// GET QUESTIONS
// ==========================================================

export const getQuestions = async (interviewId) => {

    try {

        if (!interviewId) {
            throw new Error(
                "Interview ID is required."
            );
        }

        const response = await fetch(
            `${API_BASE_URL}/questions/${interviewId}`,
            {
                method: "GET",
                headers: {
                    Accept: "application/json",
                },
            }
        );

        return await handleResponse(response);

    } catch (error) {

        console.error(
            "GET QUESTIONS ERROR:",
            error
        );

        throw error;
    }
};

// ==========================================================
// SUBMIT ANSWER
// ==========================================================

export const submitAnswer = async ({
    interview_id,
    question_id,
    question,
    answer,
}) => {

    try {

        // --------------------------------------------------
        // Validate
        // --------------------------------------------------

        if (!interview_id) {
            throw new Error(
                "Interview ID is required."
            );
        }

        if (!question_id) {
            throw new Error(
                "Question ID is required."
            );
        }

        if (!question) {
            throw new Error(
                "Question is required."
            );
        }

        if (
            !answer ||
            String(answer).trim() === ""
        ) {
            throw new Error(
                "Answer cannot be empty."
            );
        }

        console.log(
            "Submitting answer:",
            {
                interview_id,
                question_id,
            }
        );

        // --------------------------------------------------
        // API Request
        // --------------------------------------------------

        const response = await fetch(
            `${API_BASE_URL}/submit-answer`,
            {
                method: "POST",
                headers: jsonHeaders,

                body: JSON.stringify({
                    interview_id,
                    question_id,
                    question,
                    answer: String(answer).trim(),
                }),
            }
        );

        const data = await handleResponse(response);

        if (!data.success) {
            throw new Error(
                data.message ||
                "Failed to submit answer."
            );
        }

        console.log(
            "Answer submitted successfully:",
            data
        );

        return data;

    } catch (error) {

        console.error(
            "SUBMIT ANSWER ERROR:",
            error
        );

        throw error;
    }
};

// ==========================================================
// FINISH INTERVIEW
// ==========================================================

export const finishInterview = async (interviewId) => {

    try {

        // --------------------------------------------------
        // Validate ID
        // --------------------------------------------------

        if (!interviewId) {
            throw new Error(
                "Interview ID is required."
            );
        }

        const id = Number(interviewId);

        if (!Number.isInteger(id) || id <= 0) {
            throw new Error(
                "Interview ID must be a valid number."
            );
        }

        console.log(
            "=================================================="
        );

        console.log(
            "FINISHING INTERVIEW:",
            id
        );

        console.log(
            "=================================================="
        );

        // --------------------------------------------------
        // API Request
        // --------------------------------------------------

        const response = await fetch(
            `${API_BASE_URL}/finish-interview`,
            {
                method: "POST",
                headers: jsonHeaders,

                body: JSON.stringify({
                    interview_id: id,
                }),
            }
        );

        const data = await handleResponse(response);

        // --------------------------------------------------
        // Validate response
        // --------------------------------------------------

        if (!data.success) {
            throw new Error(
                data.message ||
                "Failed to finish interview."
            );
        }

        console.log(
            "INTERVIEW FINISHED SUCCESSFULLY"
        );

        console.log(
            "Report:",
            data.report
        );

        // --------------------------------------------------
        // Save report locally
        //
        // This is important because the result page
        // can immediately load the report.
        // --------------------------------------------------

        if (data.report) {

            localStorage.setItem(
                "interviewReport",
                JSON.stringify(data.report)
            );

        }

        // Save interview ID

        localStorage.setItem(
            "completedInterviewId",
            String(id)
        );

        // Also update the current interview ID

        localStorage.setItem(
            "interviewId",
            String(id)
        );

        return data;

    } catch (error) {

        console.error(
            "FINISH INTERVIEW ERROR:",
            error
        );

        throw error;
    }
};

// ==========================================================
// GET REPORT
// ==========================================================

export const getInterviewReport = async (interviewId) => {

    try {

        if (!interviewId) {
            throw new Error(
                "Interview ID is required."
            );
        }

        const id = Number(interviewId);

        if (!Number.isInteger(id) || id <= 0) {
            throw new Error(
                "Invalid interview ID."
            );
        }

        console.log(
            "Loading report for interview:",
            id
        );

        const response = await fetch(
            `${API_BASE_URL}/report/${id}`,
            {
                method: "GET",
                headers: {
                    Accept: "application/json",
                },
            }
        );

        const data = await handleResponse(response);

        if (!data.success) {
            throw new Error(
                data.message ||
                "Failed to load report."
            );
        }

        // --------------------------------------------------
        // Save latest report
        // --------------------------------------------------

        if (data.report) {

            localStorage.setItem(
                "interviewReport",
                JSON.stringify(data.report)
            );
        }

        return data;

    } catch (error) {

        console.error(
            "GET REPORT ERROR:",
            error
        );

        throw error;
    }
};

// ==========================================================
// GET SAVED REPORT
// ==========================================================

export const getSavedReport = () => {

    try {

        const savedReport =
            localStorage.getItem(
                "interviewReport"
            );

        if (!savedReport) {
            return null;
        }

        return JSON.parse(savedReport);

    } catch (error) {

        console.error(
            "READ SAVED REPORT ERROR:",
            error
        );

        localStorage.removeItem(
            "interviewReport"
        );

        return null;
    }
};

// ==========================================================
// CLEAR INTERVIEW DATA
// ==========================================================

export const clearInterviewData = () => {

    localStorage.removeItem(
        "interviewReport"
    );

    localStorage.removeItem(
        "completedInterviewId"
    );

    localStorage.removeItem(
        "interviewId"
    );

    localStorage.removeItem(
        "interviewQuestions"
    );

    localStorage.removeItem(
        "interviewAnswers"
    );
};

// ==========================================================
// TEST GEMINI
// ==========================================================

export const testGemini = async ({
    role = "Software Developer",
    experience = "Fresher",
    difficulty = "Medium",
    total_questions = 10,
} = {}) => {

    try {

        const response = await fetch(
            `${API_BASE_URL}/generate`,
            {
                method: "POST",
                headers: jsonHeaders,

                body: JSON.stringify({
                    role,
                    experience,
                    difficulty,
                    total_questions,
                }),
            }
        );

        const data = await handleResponse(response);

        if (!data.success) {
            throw new Error(
                data.message ||
                "Gemini generation failed."
            );
        }

        return data;

    } catch (error) {

        console.error(
            "TEST GEMINI ERROR:",
            error
        );

        throw error;
    }
};

// ==========================================================
// DEFAULT EXPORT
// ==========================================================

export default {

    startInterview,

    generateQuestions,

    getQuestions,

    submitAnswer,

    finishInterview,

    getInterviewReport,

    getSavedReport,

    clearInterviewData,

    testGemini,
};
// ==========================================================
// API CONFIGURATION
// ==========================================================

const API_BASE_URL = "http://127.0.0.1:5000/api";


// ==========================================================
// GET AUTHENTICATION TOKEN
// ==========================================================

const getAuthToken = () => {

    return (
        localStorage.getItem("token") ||
        localStorage.getItem("access_token") ||
        localStorage.getItem("authToken")
    );

};


// ==========================================================
// COMMON API REQUEST
// ==========================================================

const apiRequest = async (
    endpoint,
    options = {}
) => {

    const token = getAuthToken();

    const headers = {
        "Content-Type": "application/json",
        ...(options.headers || {}),
    };


    // ------------------------------------------------------
    // Attach JWT token
    // ------------------------------------------------------

    if (token) {

        headers.Authorization =
            `Bearer ${token}`;

    }


    console.log(
        "API REQUEST:",
        options.method || "GET",
        `${API_BASE_URL}${endpoint}`,
        token
            ? "Authenticated"
            : "No token"
    );


    const response = await fetch(
        `${API_BASE_URL}${endpoint}`,
        {
            ...options,
            headers,
        }
    );


    // ------------------------------------------------------
    // Read response
    // ------------------------------------------------------

    let data = {};

    try {

        data = await response.json();

    } catch {

        data = {};

    }


    console.log(
        `${options.method || "GET"} ${endpoint}`,
        response.status,
        data
    );


    // ------------------------------------------------------
    // Unauthorized
    // ------------------------------------------------------

    if (response.status === 401) {

        console.error(
            "Authentication failed."
        );

        throw new Error(
            data?.message ||
            data?.error ||
            "Authentication failed. Please login again."
        );

    }


    // ------------------------------------------------------
    // Other errors
    // ------------------------------------------------------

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
// START INTERVIEW
// ==========================================================

export const startInterview = async ({
    role,
    experience,
    difficulty,
}) => {

    if (!role) {

        throw new Error(
            "Role is required."
        );

    }


    const data = await apiRequest(
        "/start-interview",
        {
            method: "POST",

            body: JSON.stringify({
                role,
                experience,
                difficulty,
            }),
        }
    );


    console.log(
        "START INTERVIEW RESPONSE:",
        data
    );


    // Backend expected:
    //
    // {
    //     success: true,
    //     interview_id: 21
    // }


    if (!data?.interview_id) {

        throw new Error(
            data?.message ||
            "Backend did not return an interview ID."
        );

    }


    // Save interview ID

    localStorage.setItem(
        "interviewId",
        String(data.interview_id)
    );


    console.log(
        "Saved interviewId:",
        data.interview_id
    );


    return data;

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

    if (!interview_id) {

        throw new Error(
            "Interview ID is required."
        );

    }


    const numericInterviewId =
        Number(interview_id);


    if (
        !Number.isInteger(numericInterviewId) ||
        numericInterviewId <= 0
    ) {

        throw new Error(
            "Interview ID must be a valid integer."
        );

    }


    const data = await apiRequest(
        "/questions",
        {
            method: "POST",

            body: JSON.stringify({

                interview_id:
                    numericInterviewId,

                role,

                experience,

                difficulty,

                question_count:
                    Number(question_count) || 10,

            }),
        }
    );


    console.log(
        "QUESTIONS RESPONSE:",
        data
    );


    if (
        Array.isArray(
            data?.questions
        )
    ) {

        localStorage.setItem(
            "questions",
            JSON.stringify(
                data.questions
            )
        );

    }


    return data;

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
        !answer.trim()
    ) {

        throw new Error(
            "Answer cannot be empty."
        );

    }


    const numericInterviewId =
        Number(interview_id);


    const numericQuestionId =
        Number(question_id);


    if (
        !Number.isInteger(
            numericInterviewId
        ) ||
        numericInterviewId <= 0
    ) {

        throw new Error(
            "Invalid Interview ID."
        );

    }


    if (
        !Number.isInteger(
            numericQuestionId
        ) ||
        numericQuestionId <= 0
    ) {

        throw new Error(
            "Invalid Question ID."
        );

    }


    return await apiRequest(
        "/submit-answer",
        {
            method: "POST",

            body: JSON.stringify({

                interview_id:
                    numericInterviewId,

                question_id:
                    numericQuestionId,

                question,

                answer:
                    answer.trim(),

            }),
        }
    );

};


// ==========================================================
// FINISH INTERVIEW
// ==========================================================

export const finishInterview = async (
    interviewId
) => {

    if (!interviewId) {

        throw new Error(
            "Interview ID is required."
        );

    }


    const numericInterviewId =
        Number(interviewId);


    if (
        !Number.isInteger(
            numericInterviewId
        ) ||
        numericInterviewId <= 0
    ) {

        throw new Error(
            "Interview ID must be a valid integer."
        );

    }


    console.log(
        "Finishing interview:",
        numericInterviewId
    );


    const data = await apiRequest(
        "/finish-interview",
        {
            method: "POST",

            body: JSON.stringify({

                interview_id:
                    numericInterviewId,

            }),
        }
    );


    console.log(
        "FINISH INTERVIEW RESPONSE:",
        data
    );


    // ------------------------------------------------------
    // Save report
    // ------------------------------------------------------

    if (data?.report) {

        localStorage.setItem(
            "interviewReport",
            JSON.stringify(
                data.report
            )
        );

    }


    // ------------------------------------------------------
    // Save completed interview ID
    // ------------------------------------------------------

    localStorage.setItem(
        "completedInterviewId",
        String(
            numericInterviewId
        )
    );


    // ------------------------------------------------------
    // Remove running interview
    // ------------------------------------------------------

    localStorage.removeItem(
        "interviewId"
    );


    return data;

};


// ==========================================================
// GET INTERVIEW REPORT
// ==========================================================

export const getInterviewReport = async (
    interviewId
) => {

    if (!interviewId) {

        throw new Error(
            "Interview ID is required."
        );

    }


    const numericInterviewId =
        Number(interviewId);


    if (
        !Number.isInteger(
            numericInterviewId
        ) ||
        numericInterviewId <= 0
    ) {

        throw new Error(
            "Interview ID must be a valid integer."
        );

    }


    const data = await apiRequest(
        `/report/${numericInterviewId}`,
        {
            method: "GET",
        }
    );


    console.log(
        "INTERVIEW REPORT RESPONSE:",
        data
    );


    if (data?.report) {

        localStorage.setItem(
            "interviewReport",
            JSON.stringify(
                data.report
            )
        );

    }


    return data;

};


// ==========================================================
// GET DASHBOARD
// ==========================================================

export const getDashboard = async () => {

    const token =
        getAuthToken();


    if (!token) {

        console.error(
            "No authentication token found."
        );

        throw new Error(
            "No authentication token found. Please login again."
        );

    }


    console.log(
        "Loading authenticated dashboard..."
    );


    try {

        const data =
            await apiRequest(
                "/dashboard",
                {
                    method: "GET",
                }
            );


        console.log(
            "DASHBOARD RESPONSE:",
            data
        );


        return data;

    } catch (error) {

        console.error(
            "DASHBOARD API ERROR:",
            error
        );

        throw error;

    }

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

    return await apiRequest(
        "/generate",
        {
            method: "POST",

            body: JSON.stringify({

                role,

                experience,

                difficulty,

                total_questions,

            }),
        }
    );

};


// ==========================================================
// DEFAULT EXPORT
// ==========================================================

export default {

    startInterview,

    generateQuestions,

    submitAnswer,

    finishInterview,

    getInterviewReport,

    getDashboard,

    testGemini,

};
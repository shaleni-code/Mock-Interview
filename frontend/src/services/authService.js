import axios from "axios";

// ==========================================================
// API CONFIGURATION
// ==========================================================

const API_BASE_URL = "http://127.0.0.1:5000/api";

// ==========================================================
// AXIOS INSTANCE
// ==========================================================

const api = axios.create({
    baseURL: API_BASE_URL,

    headers: {
        "Content-Type": "application/json",
    },
});

// ==========================================================
// LOGIN USER
// ==========================================================

export const loginUser = async ({
    email,
    password,
}) => {

    try {

        console.log(
            "LOGIN REQUEST:",
            email
        );

        const response = await api.post(
            "/auth/login",
            {
                email,
                password,
            }
        );

        console.log(
            "LOGIN AXIOS RESPONSE:",
            response
        );

        console.log(
            "LOGIN BACKEND DATA:",
            response.data
        );

        // IMPORTANT:
        // Return backend JSON only.
        return response.data;

    } catch (error) {

        console.error(
            "LOGIN API ERROR:",
            error
        );

        const message =
            error?.response?.data?.message ||
            error?.response?.data?.error ||
            "Login failed.";

        throw new Error(message);
    }
};

// ==========================================================
// REGISTER USER
// ==========================================================

export const registerUser = async ({
    fullname,
    email,
    password,
}) => {

    try {

        console.log(
            "REGISTER REQUEST:",
            {
                fullname,
                email,
            }
        );

        const response = await api.post(
            "/auth/register",
            {
                fullname,
                email,
                password,
            }
        );

        console.log(
            "REGISTER AXIOS RESPONSE:",
            response
        );

        console.log(
            "REGISTER BACKEND DATA:",
            response.data
        );

        return response.data;

    } catch (error) {

        console.error(
            "REGISTER API ERROR:",
            error
        );

        const message =
            error?.response?.data?.message ||
            error?.response?.data?.error ||
            "Registration failed.";

        throw new Error(message);
    }
};

// ==========================================================
// LOGOUT USER
// ==========================================================

export const logoutUser = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("access_token");
    localStorage.removeItem("authToken");

    localStorage.removeItem("user");

    localStorage.removeItem("interviewId");
    localStorage.removeItem("completedInterviewId");
    localStorage.removeItem("interviewReport");
    localStorage.removeItem("questions");

    console.log(
        "User logged out."
    );
};

// ==========================================================
// GET CURRENT USER
// ==========================================================

export const getCurrentUser = () => {

    const user =
        localStorage.getItem("user");

    if (!user) {
        return null;
    }

    try {

        return JSON.parse(user);

    } catch {

        localStorage.removeItem("user");

        return null;
    }
};

// ==========================================================
// GET TOKEN
// ==========================================================

export const getAuthToken = () => {

    return (
        localStorage.getItem("token") ||
        localStorage.getItem("access_token") ||
        localStorage.getItem("authToken") ||
        null
    );
};

// ==========================================================
// CHECK AUTHENTICATION
// ==========================================================

export const isAuthenticated = () => {

    return Boolean(
        getAuthToken()
    );
};

// ==========================================================
// DEFAULT EXPORT
// ==========================================================

export default {

    loginUser,

    registerUser,

    logoutUser,

    getCurrentUser,

    getAuthToken,

    isAuthenticated,

};
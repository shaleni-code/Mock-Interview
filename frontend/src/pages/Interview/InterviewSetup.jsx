import { useState } from "react";

import { useNavigate } from "react-router-dom";

import { motion } from "framer-motion";

import toast from "react-hot-toast";
import DashboardLayout from "../../layout/DashboardLayout";

import {
    BriefcaseIcon,
    AcademicCapIcon,
    AdjustmentsHorizontalIcon,
    PlayCircleIcon,
} from "@heroicons/react/24/outline";

import {
    startInterview,
    generateQuestions,
} from "../../api/interview";


export default function InterviewSetup() {

    const navigate = useNavigate();


    // =====================================================
    // FORM STATE
    // =====================================================

    const [role, setRole] =
        useState("Frontend Developer");

    const [experience, setExperience] =
        useState("Fresher");

    const [difficulty, setDifficulty] =
        useState("Medium");

    const [questionCount, setQuestionCount] =
        useState(10);

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState("");


    // =====================================================
    // OPTIONS
    // =====================================================

    const roles = [
        "Frontend Developer",
        "Backend Developer",
        "Full Stack Developer",
        "React Developer",
        "Python Developer",
        "Java Developer",
        "Node.js Developer",
        "DevOps Engineer",
        "Data Analyst",
        "HR Interview",
    ];


    const experiences = [
        "Fresher",
        "1 Year",
        "2 Years",
        "3 Years",
        "5 Years",
        "8+ Years",
    ];


    const difficulties = [
        "Easy",
        "Medium",
        "Hard",
    ];


    // =====================================================
    // START INTERVIEW
    // =====================================================

    const handleStartInterview = async () => {

        // Prevent double clicking
        if (loading) {
            return;
        }


        try {

            setLoading(true);

            setError("");


            console.log(
                "================================="
            );

            console.log(
                "STARTING INTERVIEW"
            );

            console.log(
                "Role:",
                role
            );

            console.log(
                "Experience:",
                experience
            );

            console.log(
                "Difficulty:",
                difficulty
            );

            console.log(
                "Question Count:",
                questionCount
            );

            console.log(
                "================================="
            );


            // =================================================
            // STEP 1
            // CREATE INTERVIEW
            // =================================================

            const result =
                await startInterview({

                    role,

                    experience,

                    difficulty,

                });


            console.log(
                "START INTERVIEW RESULT:",
                result
            );


            // =================================================
            // STEP 2
            // VALIDATE RESPONSE
            // =================================================

            if (!result) {

                throw new Error(
                    "No response received from backend."
                );

            }


            console.log(
                "Backend interview_id:",
                result.interview_id
            );


            if (!result.interview_id) {

                throw new Error(
                    result.message ||
                    "Interview ID was not returned by backend."
                );

            }


            // =================================================
            // STEP 3
            // GET INTERVIEW ID
            // =================================================

            const interviewId =
                Number(
                    result.interview_id
                );


            if (
                !Number.isInteger(
                    interviewId
                ) ||
                interviewId <= 0
            ) {

                throw new Error(
                    "Invalid Interview ID received from backend."
                );

            }


            console.log(
                "VALID INTERVIEW ID:",
                interviewId
            );


            // =================================================
            // STEP 4
            // SAVE INTERVIEW ID
            // =================================================

            localStorage.setItem(
                "interviewId",
                String(interviewId)
            );


            console.log(
                "Interview ID saved:",
                interviewId
            );


            // =================================================
            // STEP 5
            // GENERATE QUESTIONS
            // =================================================

            console.log(
                "Generating questions..."
            );


            const questionResult =
                await generateQuestions({

                    interview_id:
                        interviewId,

                    role,

                    experience,

                    difficulty,

                    question_count:
                        Number(questionCount),

                });


            console.log(
                "QUESTION RESULT:",
                questionResult
            );


            // =================================================
            // STEP 6
            // VALIDATE QUESTIONS
            // =================================================

            if (!questionResult) {

                throw new Error(
                    "No response received while generating questions."
                );

            }


            if (
                !Array.isArray(
                    questionResult.questions
                )
            ) {

                throw new Error(
                    "Questions were not returned by backend."
                );

            }


            if (
                questionResult.questions.length === 0
            ) {

                throw new Error(
                    "No questions were generated."
                );

            }


            console.log(
                "Questions generated:",
                questionResult.questions.length
            );


            // =================================================
            // STEP 7
            // SAVE QUESTIONS
            // =================================================

            localStorage.setItem(
                "questions",
                JSON.stringify(
                    questionResult.questions
                )
            );


            // =================================================
            // STEP 8
            // SAVE INTERVIEW DATA
            // =================================================

            localStorage.setItem(
                "interviewRole",
                role
            );

            localStorage.setItem(
                "interviewExperience",
                experience
            );

            localStorage.setItem(
                "interviewDifficulty",
                difficulty
            );


            // =================================================
            // STEP 9
            // NAVIGATE TO INTERVIEW SESSION
            // =================================================

            console.log(
                "Navigating to interview session..."
            );


            navigate(
                "/interview/session",
                {
                    replace: true,

                    state: {

                        interviewId:

                            interviewId,

                        questions:

                            questionResult.questions,

                        role,

                        experience,

                        difficulty,

                    },
                }
            );


            toast.success(
                "Interview started successfully!"
            );

        }

        catch (error) {

            console.error(
                "================================="
            );

            console.error(
                "INTERVIEW START ERROR:",
                error
            );

            console.error(
                "================================="
            );


            const message =
                error?.message ||
                "Unable to start interview.";


            setError(
                message
            );


            toast.error(
                message
            );

        }

        finally {

            setLoading(false);

        }

    };


    // =====================================================
    // UI
    // =====================================================

    return (

          <DashboardLayout>
        <div
            className="
                min-h-screen
                bg-slate-950
                text-white
                px-4
                py-10
            "
        >

            <motion.div

                initial={{
                    opacity: 0,
                    y: 20,
                }}

                animate={{
                    opacity: 1,
                    y: 0,
                }}

                transition={{
                    duration: 0.4,
                }}

                className="
                    mx-auto
                    max-w-4xl
                    rounded-3xl
                    border
                    border-slate-800
                    bg-slate-900
                    p-6
                    md:p-10
                    shadow-2xl
                "
            >

                {/* =========================================
                    HEADER
                ========================================== */}

                <div className="mb-10">

                    <h1
                        className="
                            text-3xl
                            md:text-4xl
                            font-black
                        "
                    >
                        Setup Your AI Interview
                    </h1>

                    <p
                        className="
                            mt-3
                            text-slate-400
                        "
                    >
                        Select your role, experience,
                        difficulty and number of questions.
                    </p>

                </div>


                {/* =========================================
                    ERROR
                ========================================== */}

                {error && (

                    <div
                        className="
                            mb-6
                            rounded-xl
                            border
                            border-red-500/30
                            bg-red-500/10
                            px-4
                            py-3
                            text-red-400
                        "
                    >
                        {error}
                    </div>

                )}


                {/* =========================================
                    ROLE
                ========================================== */}

                <div className="mb-6">

                    <label
                        className="
                            mb-2
                            flex
                            items-center
                            gap-2
                            font-semibold
                        "
                    >

                        <BriefcaseIcon
                            className="h-5 w-5"
                        />

                        Job Role

                    </label>


                    <select

                        value={role}

                        onChange={(e) =>
                            setRole(e.target.value)
                        }

                        className="
                            w-full
                            rounded-xl
                            border
                            border-slate-700
                            bg-slate-800
                            px-4
                            py-3
                            outline-none
                            focus:border-blue-500
                        "
                    >

                        {roles.map(
                            (item) => (

                                <option
                                    key={item}
                                    value={item}
                                >
                                    {item}
                                </option>

                            )
                        )}

                    </select>

                </div>


                {/* =========================================
                    EXPERIENCE
                ========================================== */}

                <div className="mb-6">

                    <label
                        className="
                            mb-2
                            flex
                            items-center
                            gap-2
                            font-semibold
                        "
                    >

                        <AcademicCapIcon
                            className="h-5 w-5"
                        />

                        Experience

                    </label>


                    <select

                        value={experience}

                        onChange={(e) =>
                            setExperience(
                                e.target.value
                            )
                        }

                        className="
                            w-full
                            rounded-xl
                            border
                            border-slate-700
                            bg-slate-800
                            px-4
                            py-3
                            outline-none
                            focus:border-blue-500
                        "
                    >

                        {experiences.map(
                            (item) => (

                                <option
                                    key={item}
                                    value={item}
                                >
                                    {item}
                                </option>

                            )
                        )}

                    </select>

                </div>


                {/* =========================================
                    DIFFICULTY
                ========================================== */}

                <div className="mb-6">

                    <label
                        className="
                            mb-2
                            flex
                            items-center
                            gap-2
                            font-semibold
                        "
                    >

                        <AdjustmentsHorizontalIcon
                            className="h-5 w-5"
                        />

                        Difficulty

                    </label>


                    <select

                        value={difficulty}

                        onChange={(e) =>
                            setDifficulty(
                                e.target.value
                            )
                        }

                        className="
                            w-full
                            rounded-xl
                            border
                            border-slate-700
                            bg-slate-800
                            px-4
                            py-3
                            outline-none
                            focus:border-blue-500
                        "
                    >

                        {difficulties.map(
                            (item) => (

                                <option
                                    key={item}
                                    value={item}
                                >
                                    {item}
                                </option>

                            )
                        )}

                    </select>

                </div>


                {/* =========================================
                    QUESTION COUNT
                ========================================== */}

                <div className="mb-8">

                    <label
                        className="
                            mb-2
                            block
                            font-semibold
                        "
                    >
                        Number of Questions
                    </label>


                    <select

                        value={questionCount}

                        onChange={(e) =>
                            setQuestionCount(
                                Number(
                                    e.target.value
                                )
                            )
                        }

                        className="
                            w-full
                            rounded-xl
                            border
                            border-slate-700
                            bg-slate-800
                            px-4
                            py-3
                            outline-none
                            focus:border-blue-500
                        "
                    >

                        <option value={5}>
                            5 Questions
                        </option>

                        <option value={10}>
                            10 Questions
                        </option>

                        <option value={15}>
                            15 Questions
                        </option>

                        <option value={20}>
                            20 Questions
                        </option>

                    </select>

                </div>


                {/* =========================================
                    START BUTTON
                ========================================== */}

                <button

                    type="button"

                    onClick={
                        handleStartInterview
                    }

                    disabled={loading}

                    className="
                        flex
                        w-full
                        items-center
                        justify-center
                        gap-3
                        rounded-xl
                        bg-blue-600
                        px-6
                        py-4
                        font-bold
                        transition
                        hover:bg-blue-500
                        disabled:cursor-not-allowed
                        disabled:opacity-50
                    "
                >

                    <PlayCircleIcon
                        className="h-6 w-6"
                    />

                    {loading
                        ? "Starting Interview..."
                        : "Start Interview"
                    }

                </button>

            </motion.div>

        </div>
        </DashboardLayout>

    );

}
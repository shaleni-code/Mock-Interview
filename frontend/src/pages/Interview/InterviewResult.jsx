import { useEffect, useState } from "react";

import {
    useLocation,
    useNavigate,
} from "react-router-dom";

import {
    ArrowLeftIcon,
} from "@heroicons/react/24/outline";

import ScoreCard from "../../components/report/ScoreCard";
import RadarChartCard from "../../components/report/RadarChartCard";
import SkillsBarChart from "../../components/report/SkillsBarChart";
import QuestionTable from "../../components/report/QuestionTable";
import StrengthCard from "../../components/report/StrengthCard";
import RecommendationCard from "../../components/report/RecommendationCard";
import ReportActions from "../../components/report/ReportActions";
import DashboardLayout from "../../layout/DashboardLayout";

import {
    getInterviewReport,
} from "../../api/interview";


export default function InterviewResult() {

    const location = useLocation();

    const navigate = useNavigate();


    // ==========================================================
    // INTERVIEW ID
    // ==========================================================

    const interviewId =
        location.state?.interviewId ||
        localStorage.getItem("completedInterviewId") ||
        localStorage.getItem("interviewId");


    // ==========================================================
    // REPORT STATE
    // ==========================================================

    const [data, setData] = useState(
        location.state?.report || null
    );


    const [loading, setLoading] = useState(
        !location.state?.report
    );


    const [error, setError] = useState("");


    // ==========================================================
    // LOAD REPORT
    // ==========================================================

    useEffect(() => {

        const loadReport = async () => {

            try {

                setError("");


                // ==================================================
                // 1. NAVIGATION STATE
                // ==================================================

                if (location.state?.report) {

                    console.log(
                        "✅ Report loaded from navigation state"
                    );

                    console.log(
                        "Report:",
                        location.state.report
                    );


                    setData(
                        location.state.report
                    );


                    localStorage.setItem(
                        "interviewReport",
                        JSON.stringify(
                            location.state.report
                        )
                    );


                    setLoading(false);

                    return;

                }


                // ==================================================
                // 2. LOCAL STORAGE
                // ==================================================

                const savedReport =
                    localStorage.getItem(
                        "interviewReport"
                    );


                if (savedReport) {

                    try {

                        const parsedReport =
                            JSON.parse(
                                savedReport
                            );


                        if (parsedReport) {

                            console.log(
                                "✅ Report loaded from localStorage"
                            );


                            setData(
                                parsedReport
                            );


                            setLoading(false);

                            return;

                        }

                    } catch (storageError) {

                        console.error(
                            "Invalid saved report:",
                            storageError
                        );


                        localStorage.removeItem(
                            "interviewReport"
                        );

                    }

                }


                // ==================================================
                // 3. BACKEND
                // ==================================================

                if (!interviewId) {

                    console.error(
                        "❌ Interview ID not found"
                    );


                    setError(
                        "Interview ID not found. Unable to load report."
                    );


                    setLoading(false);

                    return;

                }


                console.log(
                    "🔄 Loading report from backend..."
                );


                console.log(
                    "Interview ID:",
                    interviewId
                );


                const result =
                    await getInterviewReport(
                        interviewId
                    );


                console.log(
                    "✅ Backend report response:",
                    result
                );


                if (
                    result &&
                    result.report
                ) {

                    setData(
                        result.report
                    );


                    localStorage.setItem(
                        "interviewReport",
                        JSON.stringify(
                            result.report
                        )
                    );


                    localStorage.setItem(
                        "completedInterviewId",
                        String(interviewId)
                    );


                    setLoading(false);

                    return;

                }


                // ==================================================
                // REPORT NOT FOUND
                // ==================================================

                setError(
                    "Interview report was not found."
                );


                setLoading(false);

            } catch (err) {

                console.error(
                    "❌ REPORT LOAD ERROR:",
                    err
                );


                setError(
                    err?.message ||
                    "Unable to load interview report."
                );


                setLoading(false);

            }

        };


        loadReport();

    }, [
        location.state,
        interviewId,
    ]);

// ==========================================================
// LOADING
// ==========================================================

if (loading) {
    return (
        <DashboardLayout>

            <div
                className="
                    min-h-[70vh]
                    flex
                    items-center
                    justify-center
                    text-white
                    p-6
                "
            >

                <div className="text-center">

                    <div
                        className="
                            w-12
                            h-12
                            border-4
                            border-slate-700
                            border-t-blue-500
                            rounded-full
                            animate-spin
                            mx-auto
                            mb-6
                        "
                    />

                    <h2
                        className="
                            text-2xl
                            font-bold
                        "
                    >
                        Loading Interview Report...
                    </h2>

                    <p
                        className="
                            text-slate-400
                            mt-2
                        "
                    >
                        Please wait while we load your results.
                    </p>

                </div>

            </div>

        </DashboardLayout>
    );
}


// ==========================================================
// ERROR
// ==========================================================

if (error && !data) {
    return (
        <DashboardLayout>

            <div
                className="
                    min-h-[70vh]
                    flex
                    items-center
                    justify-center
                    text-white
                    p-6
                "
            >

                <div
                    className="
                        max-w-lg
                        w-full
                        bg-slate-900
                        border
                        border-red-900
                        rounded-2xl
                        p-8
                        text-center
                        shadow-2xl
                    "
                >

                    <div
                        className="
                            mx-auto
                            mb-5
                            flex
                            h-16
                            w-16
                            items-center
                            justify-center
                            rounded-full
                            bg-red-500/10
                            text-red-400
                            text-3xl
                        "
                    >
                        !
                    </div>

                    <h2
                        className="
                            text-2xl
                            font-bold
                            text-red-400
                            mb-4
                        "
                    >
                        Unable to Load Report
                    </h2>

                    <p
                        className="
                            text-slate-300
                            mb-6
                        "
                    >
                        {error}
                    </p>

                    <button
                        type="button"
                        onClick={() => window.location.reload()}
                        className="
                            bg-blue-600
                            hover:bg-blue-700
                            px-6
                            py-3
                            rounded-xl
                            font-semibold
                            transition
                        "
                    >
                        Try Again
                    </button>

                </div>

            </div>

        </DashboardLayout>
    );
}


// ==========================================================
// SAFETY
// ==========================================================

if (!data) {
    return (
        <DashboardLayout>

            <div
                className="
                    min-h-[70vh]
                    flex
                    items-center
                    justify-center
                    text-white
                    p-6
                "
            >

                <div
                    className="
                        rounded-2xl
                        border
                        border-slate-800
                        bg-slate-900
                        px-8
                        py-10
                        text-center
                    "
                >

                    <h2 className="text-xl font-bold">
                        Report not available.
                    </h2>

                    <p className="mt-2 text-slate-400">
                        No interview report data was found.
                    </p>

                </div>

            </div>

        </DashboardLayout>
    );
}


// ==========================================================
// NORMALIZE REPORT DATA
// ==========================================================

const scores = data?.scores || {};


// ==========================================================
// OVERALL SCORE
// ==========================================================

const overallScore =
    data?.overall_score ??
    scores?.overall ??
    data?.overall ??
    0;


// ==========================================================
// COMMUNICATION SCORE
// ==========================================================

const communicationScore =
    data?.communication_score ??
    scores?.communication ??
    data?.communication ??
    0;


// ==========================================================
// TECHNICAL SCORE
// ==========================================================

const technicalScore =
    data?.technical_score ??
    scores?.technical ??
    data?.technical ??
    0;


// ==========================================================
// CONFIDENCE SCORE
// ==========================================================

const confidenceScore =
    data?.confidence_score ??
    scores?.confidence ??
    data?.confidence ??
    0;


// ==========================================================
// SKILLS
// ==========================================================

const skills =
    data?.skills || {

        communication:
            communicationScore,

        technical:
            technicalScore,

        confidence:
            confidenceScore,

    };


// ==========================================================
// QUESTIONS
// ==========================================================

const questions =
    Array.isArray(data?.questions)
        ? data.questions
        : [];


// ==========================================================
// STRENGTHS
// ==========================================================

const strengths =
    Array.isArray(data?.strengths)
        ? data.strengths
        : [];


// ==========================================================
// RECOMMENDATIONS
// ==========================================================

const recommendations =
    Array.isArray(data?.recommendations)
        ? data.recommendations
        : [];


// ==========================================================
// RENDER REPORT
// ==========================================================

return (

    <DashboardLayout>

        <div
            className="
                min-h-screen
                bg-slate-950
                text-white
            "
        >

            <div
                className="
                    mx-auto
                    max-w-7xl
                    p-4
                    sm:p-6
                    lg:p-8
                    space-y-8
                "
            >

                {/* ==================================================
                    TITLE
                ================================================== */}

                <div>

                    <p
                        className="
                            text-sm
                            font-medium
                            text-cyan-400
                            mb-2
                        "
                    >
                        AI INTERVIEW
                    </p>

                    <h1
                        className="
                            text-3xl
                            sm:text-4xl
                            md:text-5xl
                            font-black
                            tracking-tight
                        "
                    >
                        Interview Report
                    </h1>

                    <p
                        className="
                            mt-3
                            max-w-2xl
                            text-slate-400
                        "
                    >
                        Review your interview performance,
                        identify your strengths, and improve
                        your future answers.
                    </p>

                </div>


                {/* ==================================================
                    OVERALL SCORE
                ================================================== */}

                <ScoreCard
                    score={overallScore}
                />


                {/* ==================================================
                    RADAR CHART
                ================================================== */}

                <RadarChartCard
                    data={skills}
                />


                {/* ==================================================
                    SKILLS
                ================================================== */}

                <SkillsBarChart
                    data={skills}
                />


                {/* ==================================================
                    QUESTIONS
                ================================================== */}

                <QuestionTable
                    questions={questions}
                />


                {/* ==================================================
                    STRENGTHS
                ================================================== */}

                <StrengthCard
                    strengths={strengths}
                />


                {/* ==================================================
                    RECOMMENDATIONS
                ================================================== */}

                <RecommendationCard
                    recommendations={recommendations}
                />


                {/* ==================================================
                    ACTIONS
                ================================================== */}

                <ReportActions
                    report={data}
                />

            </div>

        </div>

    </DashboardLayout>
);
}
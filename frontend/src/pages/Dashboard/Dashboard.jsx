import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    FaClipboardList,
    FaChartLine,
    FaFilePdf,
    FaArrowRight,
} from "react-icons/fa";

import DashboardLayout from "../../layout/DashboardLayout";
import DashboardCard from "../../components/dashboard/DashboardCard";
import PerformanceChart from "../../components/dashboard/PerformanceChart";
import ProgressRing from "../../components/dashboard/ProgressRing";
import RecentInterviewTable from "../../components/dashboard/RecentInterviewTable";


export default function Dashboard() {

    const [loading, setLoading] = useState(true);

    /* ============================================================
       DASHBOARD STATS
    ============================================================ */

    const [stats] = useState({
        interviews: 12,
        average: 82,
        best: 94,
        time: "6h 42m",
    });


    /* ============================================================
       PERFORMANCE DATA
    ============================================================ */

    const [performanceData] = useState([
        {
            name: "Mon",
            score: 72,
        },
        {
            name: "Tue",
            score: 76,
        },
        {
            name: "Wed",
            score: 80,
        },
        {
            name: "Thu",
            score: 78,
        },
        {
            name: "Fri",
            score: 86,
        },
        {
            name: "Sat",
            score: 90,
        },
        {
            name: "Sun",
            score: 82,
        },
    ]);


    /* ============================================================
       RECENT INTERVIEWS
    ============================================================ */

    const [interviews] = useState([
        {
            role: "React Developer",
            score: 91,
            date: "Today",
            status: "Good",
        },
        {
            role: "Python Developer",
            score: 84,
            date: "Yesterday",
            status: "Good",
        },
        {
            role: "Full Stack Developer",
            score: 78,
            date: "2 days ago",
            status: "Average",
        },
        {
            role: "Frontend Developer",
            score: 88,
            date: "4 days ago",
            status: "Good",
        },
    ]);


    /* ============================================================
       LOAD DASHBOARD
    ============================================================ */

    useEffect(() => {

        const timer = setTimeout(() => {
            setLoading(false);
        }, 500);

        return () => clearTimeout(timer);

    }, []);


    /* ============================================================
       LOADING SCREEN
       
       IMPORTANT:
       DashboardNavbar is NOT placed here.
       DashboardLayout is responsible for dashboard navigation.
    ============================================================ */

    if (loading) {

        return (
            <DashboardLayout>

                <div className="flex min-h-[60vh] items-center justify-center">

                    <div className="text-center">

                        <div
                            className="
                                mx-auto
                                mb-4
                                h-12
                                w-12
                                animate-spin
                                rounded-full
                                border-4
                                border-slate-700
                                border-t-cyan-400
                            "
                        />

                        <p className="text-slate-400">
                            Loading dashboard...
                        </p>

                    </div>

                </div>

            </DashboardLayout>
        );
    }


    /* ============================================================
       DASHBOARD
    ============================================================ */

    return (
        <DashboardLayout>

            {/* ======================================================
                WELCOME HEADER
            ====================================================== */}

            <div className="mb-8">

                <h1 className="text-3xl font-bold text-white">
                    Welcome back 👋
                </h1>

                <p className="mt-2 text-slate-400">
                    Track your interview performance and improve
                    your skills with AI.
                </p>

            </div>


            {/* ======================================================
                STATISTICS
            ====================================================== */}

            <div
                className="
                    grid
                    grid-cols-1
                    gap-5
                    sm:grid-cols-2
                    xl:grid-cols-4
                "
            >

                <DashboardCard
                    title="Interviews"
                    value={stats.interviews}
                    icon={<FaClipboardList />}
                    color="from-cyan-500 to-blue-600"
                />

                <DashboardCard
                    title="Average Score"
                    value={`${stats.average}%`}
                    icon={<FaChartLine />}
                    color="from-violet-500 to-purple-600"
                />

                <DashboardCard
                    title="Best Score"
                    value={`${stats.best}%`}
                    icon="🏆"
                    color="from-emerald-500 to-green-600"
                />

                <DashboardCard
                    title="Practice Time"
                    value={stats.time}
                    icon="⏱️"
                    color="from-orange-500 to-red-500"
                />

            </div>


            {/* ======================================================
                PERFORMANCE
            ====================================================== */}

            <div
                className="
                    mt-8
                    grid
                    grid-cols-1
                    gap-6
                    xl:grid-cols-3
                "
            >

                <div className="xl:col-span-2">

                    <PerformanceChart
                        data={performanceData}
                    />

                </div>

                <ProgressRing
                    value={stats.average}
                    title="Overall Score"
                />

            </div>


            {/* ======================================================
                AI PERFORMANCE ANALYSIS
            ====================================================== */}

            <div className="mt-8">

                <h2 className="mb-5 text-2xl font-bold text-white">
                    AI Performance Analysis
                </h2>

                <div
                    className="
                        grid
                        grid-cols-1
                        gap-5
                        sm:grid-cols-2
                        xl:grid-cols-4
                    "
                >

                    <DashboardCard
                        title="Confidence"
                        value="87%"
                        icon="🎯"
                        color="from-cyan-500 to-blue-600"
                    />

                    <DashboardCard
                        title="Eye Contact"
                        value="91%"
                        icon="👁️"
                        color="from-purple-500 to-pink-600"
                    />

                    <DashboardCard
                        title="Speech"
                        value="84%"
                        icon="🎙️"
                        color="from-emerald-500 to-teal-600"
                    />

                    <DashboardCard
                        title="Emotion"
                        value="89%"
                        icon="😊"
                        color="from-orange-500 to-yellow-500"
                    />

                </div>

            </div>


            {/* ======================================================
                RECENT INTERVIEWS
            ====================================================== */}

            <div className="mt-8">

                <RecentInterviewTable
                    interviews={interviews}
                />

            </div>


            {/* ======================================================
                AI RECOMMENDATIONS
            ====================================================== */}

            <div className="mt-8">

                <h2 className="mb-5 text-2xl font-bold text-white">
                    AI Recommendations
                </h2>

                <div
                    className="
                        grid
                        grid-cols-1
                        gap-5
                        md:grid-cols-3
                    "
                >

                    <Recommendation
                        icon="👁️"
                        title="Improve Eye Contact"
                        text="Try maintaining eye contact with the camera for longer periods."
                    />

                    <Recommendation
                        icon="🎙️"
                        title="Reduce Filler Words"
                        text="Replace words like 'um', 'uh' and 'like' with short pauses."
                    />

                    <Recommendation
                        icon="⭐"
                        title="Use STAR Method"
                        text="Structure behavioral answers using Situation, Task, Action and Result."
                    />

                </div>

            </div>


            {/* ======================================================
                QUICK ACTIONS
            ====================================================== */}

            <div className="mt-8 pb-10">

                <h2 className="mb-5 text-2xl font-bold text-white">
                    Quick Actions
                </h2>

                <div
                    className="
                        grid
                        grid-cols-1
                        gap-4
                        md:grid-cols-3
                    "
                >

                    <QuickAction
                        to="/interview-setup"
                        icon={<FaClipboardList />}
                        title="Start Interview"
                        description="Begin a new AI mock interview"
                    />

                    <QuickAction
                        to="/analytics"
                        icon={<FaChartLine />}
                        title="View Analytics"
                        description="Analyze your performance"
                    />

                    <QuickAction
                        to="/interview/result"
                        icon={<FaFilePdf />}
                        title="View Reports"
                        description="Review interview reports"
                    />

                </div>

            </div>

        </DashboardLayout>
    );
}


/* ================================================================
   RECOMMENDATION COMPONENT
================================================================ */

function Recommendation({
    icon,
    title,
    text,
}) {

    return (
        <div
            className="
                rounded-2xl
                border
                border-slate-800
                bg-slate-900
                p-6
                transition
                hover:border-cyan-500/30
            "
        >

            <div className="mb-4 text-3xl">
                {icon}
            </div>

            <h3 className="text-lg font-bold text-white">
                {title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-400">
                {text}
            </p>

        </div>
    );
}


/* ================================================================
   QUICK ACTION COMPONENT
================================================================ */

function QuickAction({
    to,
    icon,
    title,
    description,
}) {

    return (
        <Link
            to={to}
            className="
                group
                flex
                items-center
                justify-between
                rounded-2xl
                border
                border-slate-800
                bg-slate-900
                p-5
                transition
                hover:border-cyan-500/50
                hover:bg-slate-800
            "
        >

            <div className="flex items-center gap-4">

                <div
                    className="
                        flex
                        h-12
                        w-12
                        items-center
                        justify-center
                        rounded-xl
                        bg-cyan-500/10
                        text-cyan-400
                    "
                >
                    {icon}
                </div>

                <div>

                    <h3 className="font-semibold text-white">
                        {title}
                    </h3>

                    <p className="mt-1 text-sm text-slate-400">
                        {description}
                    </p>

                </div>

            </div>

            <FaArrowRight
                className="
                    text-slate-500
                    transition
                    group-hover:translate-x-1
                    group-hover:text-cyan-400
                "
            />

        </Link>
    );
}
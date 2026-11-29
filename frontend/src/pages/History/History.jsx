import React from "react";
import {
    FaHistory,
    FaEye,
    FaChartLine
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import DashboardLayout from "../../layout/DashboardLayout";

export default function History() {

    const navigate = useNavigate();

    const interviews = [
        {
            id: 1,
            role: "React Developer",
            score: 91,
            date: "13 Aug 2026",
            status: "Good"
        },
        {
            id: 2,
            role: "Python Developer",
            score: 84,
            date: "12 Aug 2026",
            status: "Good"
        },
        {
            id: 3,
            role: "Full Stack Developer",
            score: 78,
            date: "10 Aug 2026",
            status: "Average"
        },
        {
            id: 4,
            role: "Frontend Developer",
            score: 88,
            date: "08 Aug 2026",
            status: "Good"
        }
    ];

    return (
        <DashboardLayout>

            <div className="min-h-screen bg-slate-950 text-white">

                {/* ==================================================
                    HEADER
                ================================================== */}

                <div className="mb-8">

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
                            <FaHistory className="text-xl" />
                        </div>

                        <div>

                            <h1 className="text-3xl font-bold text-white">
                                Interview History
                            </h1>

                            <p className="mt-1 text-slate-400">
                                View your previous AI mock interviews.
                            </p>

                        </div>

                    </div>

                </div>


                {/* ==================================================
                    STATISTICS
                ================================================== */}

                <div
                    className="
                        mb-8
                        grid
                        grid-cols-1
                        gap-5
                        sm:grid-cols-2
                        lg:grid-cols-3
                    "
                >

                    {/* Total Interviews */}

                    <div
                        className="
                            rounded-2xl
                            border
                            border-slate-800
                            bg-slate-900
                            p-5
                        "
                    >

                        <div className="flex items-center justify-between">

                            <div>

                                <p className="text-sm text-slate-400">
                                    Total Interviews
                                </p>

                                <h2 className="mt-2 text-3xl font-bold text-white">
                                    {interviews.length}
                                </h2>

                            </div>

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
                                <FaHistory />
                            </div>

                        </div>

                    </div>


                    {/* Average Score */}

                    <div
                        className="
                            rounded-2xl
                            border
                            border-slate-800
                            bg-slate-900
                            p-5
                        "
                    >

                        <div className="flex items-center justify-between">

                            <div>

                                <p className="text-sm text-slate-400">
                                    Average Score
                                </p>

                                <h2 className="mt-2 text-3xl font-bold text-cyan-400">
                                    {Math.round(
                                        interviews.reduce(
                                            (sum, item) => sum + item.score,
                                            0
                                        ) / interviews.length
                                    )}%
                                </h2>

                            </div>

                            <div
                                className="
                                    flex
                                    h-12
                                    w-12
                                    items-center
                                    justify-center
                                    rounded-xl
                                    bg-purple-500/10
                                    text-purple-400
                                "
                            >
                                <FaChartLine />
                            </div>

                        </div>

                    </div>


                    {/* Best Score */}

                    <div
                        className="
                            rounded-2xl
                            border
                            border-slate-800
                            bg-slate-900
                            p-5
                        "
                    >

                        <div className="flex items-center justify-between">

                            <div>

                                <p className="text-sm text-slate-400">
                                    Best Score
                                </p>

                                <h2 className="mt-2 text-3xl font-bold text-emerald-400">
                                    {Math.max(
                                        ...interviews.map(
                                            (item) => item.score
                                        )
                                    )}%
                                </h2>

                            </div>

                            <div
                                className="
                                    flex
                                    h-12
                                    w-12
                                    items-center
                                    justify-center
                                    rounded-xl
                                    bg-emerald-500/10
                                    text-emerald-400
                                "
                            >
                                🏆
                            </div>

                        </div>

                    </div>

                </div>


                {/* ==================================================
                    INTERVIEW TABLE
                ================================================== */}

                <div
                    className="
                        overflow-hidden
                        rounded-2xl
                        border
                        border-slate-800
                        bg-slate-900
                    "
                >

                    {/* Table Header */}

                    <div
                        className="
                            flex
                            items-center
                            justify-between
                            border-b
                            border-slate-800
                            px-6
                            py-5
                        "
                    >

                        <div>

                            <h2 className="text-xl font-bold text-white">
                                Previous Interviews
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Review your previous interview performance.
                            </p>

                        </div>

                    </div>


                    {/* Table */}

                    <div className="overflow-x-auto">

                        <table className="w-full">

                            <thead
                                className="
                                    border-b
                                    border-slate-800
                                    bg-slate-950/50
                                "
                            >

                                <tr>

                                    <th
                                        className="
                                            px-6
                                            py-4
                                            text-left
                                            text-sm
                                            font-semibold
                                            text-slate-400
                                        "
                                    >
                                        Interview
                                    </th>

                                    <th
                                        className="
                                            px-6
                                            py-4
                                            text-left
                                            text-sm
                                            font-semibold
                                            text-slate-400
                                        "
                                    >
                                        Score
                                    </th>

                                    <th
                                        className="
                                            px-6
                                            py-4
                                            text-left
                                            text-sm
                                            font-semibold
                                            text-slate-400
                                        "
                                    >
                                        Date
                                    </th>

                                    <th
                                        className="
                                            px-6
                                            py-4
                                            text-left
                                            text-sm
                                            font-semibold
                                            text-slate-400
                                        "
                                    >
                                        Status
                                    </th>

                                    <th
                                        className="
                                            px-6
                                            py-4
                                            text-right
                                            text-sm
                                            font-semibold
                                            text-slate-400
                                        "
                                    >
                                        Action
                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {interviews.map((interview) => (

                                    <tr
                                        key={interview.id}
                                        className="
                                            border-b
                                            border-slate-800
                                            last:border-0
                                            transition
                                            hover:bg-slate-800/40
                                        "
                                    >

                                        {/* Interview */}

                                        <td className="px-6 py-5">

                                            <div className="flex items-center gap-3">

                                                <div
                                                    className="
                                                        flex
                                                        h-10
                                                        w-10
                                                        items-center
                                                        justify-center
                                                        rounded-xl
                                                        bg-cyan-500/10
                                                        text-cyan-400
                                                    "
                                                >
                                                    <FaChartLine />
                                                </div>

                                                <div>

                                                    <p className="font-semibold text-white">
                                                        {interview.role}
                                                    </p>

                                                    <p className="text-xs text-slate-500">
                                                        AI Mock Interview
                                                    </p>

                                                </div>

                                            </div>

                                        </td>


                                        {/* Score */}

                                        <td className="px-6 py-5">

                                            <span
                                                className="
                                                    font-bold
                                                    text-cyan-400
                                                "
                                            >
                                                {interview.score}%
                                            </span>

                                        </td>


                                        {/* Date */}

                                        <td
                                            className="
                                                px-6
                                                py-5
                                                text-sm
                                                text-slate-400
                                            "
                                        >
                                            {interview.date}
                                        </td>


                                        {/* Status */}

                                        <td className="px-6 py-5">

                                            <span
                                                className={`
                                                    rounded-full
                                                    px-3
                                                    py-1
                                                    text-xs
                                                    font-semibold

                                                    ${
                                                        interview.status ===
                                                        "Good"
                                                            ? `
                                                                bg-emerald-500/10
                                                                text-emerald-400
                                                            `
                                                            : `
                                                                bg-yellow-500/10
                                                                text-yellow-400
                                                            `
                                                    }
                                                `}
                                            >
                                                {interview.status}
                                            </span>

                                        </td>


                                        {/* Action */}

                                        <td
                                            className="
                                                px-6
                                                py-5
                                                text-right
                                            "
                                        >

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    navigate(
                                                        `/interview/result?id=${interview.id}`
                                                    )
                                                }
                                                className="
                                                    inline-flex
                                                    items-center
                                                    gap-2
                                                    rounded-lg
                                                    bg-cyan-500/10
                                                    px-4
                                                    py-2
                                                    text-sm
                                                    font-semibold
                                                    text-cyan-400
                                                    transition
                                                    hover:bg-cyan-500
                                                    hover:text-white
                                                "
                                            >

                                                <FaEye />

                                                View

                                            </button>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </DashboardLayout>
    );
}
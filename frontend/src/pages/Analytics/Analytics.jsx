import React from "react";
import DashboardLayout from "../../layout/DashboardLayout";

export default function Analytics() {
    return (
        <DashboardLayout>

            <div className="min-h-screen bg-slate-950 text-white">

                {/* ==================================================
                    HEADER
                ================================================== */}

                <div className="mb-8">

                    <h1 className="text-3xl font-bold">
                        Analytics
                    </h1>

                    <p className="mt-2 text-slate-400">
                        Analyze your interview performance and progress.
                    </p>

                </div>


                {/* ==================================================
                    STATISTICS
                ================================================== */}

                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

                    {/* Average Score */}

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

                        <p className="text-sm text-slate-400">
                            Average Score
                        </p>

                        <h2 className="mt-2 text-3xl font-bold text-cyan-400">
                            82%
                        </h2>

                        <p className="mt-2 text-xs text-slate-500">
                            Overall interview performance
                        </p>

                    </div>


                    {/* Confidence */}

                    <div
                        className="
                            rounded-2xl
                            border
                            border-slate-800
                            bg-slate-900
                            p-6
                            transition
                            hover:border-purple-500/30
                        "
                    >

                        <p className="text-sm text-slate-400">
                            Confidence
                        </p>

                        <h2 className="mt-2 text-3xl font-bold text-purple-400">
                            87%
                        </h2>

                        <p className="mt-2 text-xs text-slate-500">
                            Confidence while answering
                        </p>

                    </div>


                    {/* Eye Contact */}

                    <div
                        className="
                            rounded-2xl
                            border
                            border-slate-800
                            bg-slate-900
                            p-6
                            transition
                            hover:border-green-500/30
                        "
                    >

                        <p className="text-sm text-slate-400">
                            Eye Contact
                        </p>

                        <h2 className="mt-2 text-3xl font-bold text-green-400">
                            91%
                        </h2>

                        <p className="mt-2 text-xs text-slate-500">
                            Camera eye-contact score
                        </p>

                    </div>

                </div>


                {/* ==================================================
                    PERFORMANCE OVERVIEW
                ================================================== */}

                <div className="mt-8">

                    <h2 className="mb-5 text-2xl font-bold">
                        Performance Overview
                    </h2>

                    <div
                        className="
                            rounded-2xl
                            border
                            border-slate-800
                            bg-slate-900
                            p-6
                        "
                    >

                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

                            {/* Technical */}

                            <div>
                                <p className="text-sm text-slate-400">
                                    Technical
                                </p>

                                <p className="mt-2 text-2xl font-bold text-white">
                                    84%
                                </p>

                                <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
                                    <div
                                        className="h-full rounded-full bg-cyan-500"
                                        style={{ width: "84%" }}
                                    />
                                </div>
                            </div>


                            {/* Communication */}

                            <div>
                                <p className="text-sm text-slate-400">
                                    Communication
                                </p>

                                <p className="mt-2 text-2xl font-bold text-white">
                                    86%
                                </p>

                                <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
                                    <div
                                        className="h-full rounded-full bg-purple-500"
                                        style={{ width: "86%" }}
                                    />
                                </div>
                            </div>


                            {/* Grammar */}

                            <div>
                                <p className="text-sm text-slate-400">
                                    Grammar
                                </p>

                                <p className="mt-2 text-2xl font-bold text-white">
                                    81%
                                </p>

                                <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
                                    <div
                                        className="h-full rounded-full bg-green-500"
                                        style={{ width: "81%" }}
                                    />
                                </div>
                            </div>


                            {/* Fluency */}

                            <div>
                                <p className="text-sm text-slate-400">
                                    Fluency
                                </p>

                                <p className="mt-2 text-2xl font-bold text-white">
                                    88%
                                </p>

                                <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
                                    <div
                                        className="h-full rounded-full bg-orange-500"
                                        style={{ width: "88%" }}
                                    />
                                </div>
                            </div>

                        </div>

                    </div>

                </div>


                {/* ==================================================
                    IMPROVEMENT AREAS
                ================================================== */}

                <div className="mt-8 pb-10">

                    <h2 className="mb-5 text-2xl font-bold">
                        Improvement Areas
                    </h2>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

                        {/* Eye Contact */}

                        <div
                            className="
                                rounded-2xl
                                border
                                border-slate-800
                                bg-slate-900
                                p-6
                            "
                        >

                            <div className="mb-4 text-3xl">
                                👁️
                            </div>

                            <h3 className="text-lg font-bold">
                                Eye Contact
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-slate-400">
                                Your eye contact is good. Try looking directly
                                at the camera consistently while answering.
                            </p>

                        </div>


                        {/* Speech */}

                        <div
                            className="
                                rounded-2xl
                                border
                                border-slate-800
                                bg-slate-900
                                p-6
                            "
                        >

                            <div className="mb-4 text-3xl">
                                🎙️
                            </div>

                            <h3 className="text-lg font-bold">
                                Speech
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-slate-400">
                                Reduce filler words and use short pauses
                                between important points.
                            </p>

                        </div>


                        {/* Technical */}

                        <div
                            className="
                                rounded-2xl
                                border
                                border-slate-800
                                bg-slate-900
                                p-6
                            "
                        >

                            <div className="mb-4 text-3xl">
                                💻
                            </div>

                            <h3 className="text-lg font-bold">
                                Technical Skills
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-slate-400">
                                Practice explaining technical concepts with
                                simple examples and structured answers.
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </DashboardLayout>
    );
}
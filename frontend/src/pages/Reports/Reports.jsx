import React from "react";
import { FaFilePdf, FaDownload } from "react-icons/fa";
import DashboardLayout from "../../layout/DashboardLayout";

export default function Reports() {
    return (
        <DashboardLayout>
        <div className="min-h-screen bg-slate-950 p-6 text-white lg:p-8">

            <div className="mb-8">
                <h1 className="text-3xl font-bold">
                    Interview Reports
                </h1>

                <p className="mt-2 text-slate-400">
                    Review and download your interview reports.
                </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                    <div className="flex items-center gap-4">

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
                            <FaFilePdf className="text-xl" />
                        </div>

                        <div>
                            <h2 className="font-semibold">
                                React Developer Interview
                            </h2>

                            <p className="text-sm text-slate-500">
                                Score: 91% • Today
                            </p>
                        </div>

                    </div>

                    <button
                        type="button"
                        className="flex items-center justify-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-white transition hover:bg-cyan-400"
                    >
                        <FaDownload />
                        Download Report
                    </button>

                </div>

            </div>

        </div>
        </DashboardLayout>
    );
}
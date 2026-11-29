import {
    FaVideo,
    FaChartLine,
    FaTrophy,
    FaClock
} from "react-icons/fa";

import DashboardCard from "./DashboardCard";

export default function InterviewStats({
    stats = {}
}) {

    return (

        <div className="
            grid
            grid-cols-1
            sm:grid-cols-2
            xl:grid-cols-4
            gap-5
        ">

            <DashboardCard
                title="Total Interviews"
                value={stats.interviews ?? 0}
                icon={<FaVideo />}
                color="from-cyan-500 to-blue-600"
            />

            <DashboardCard
                title="Average Score"
                value={`${stats.averageScore ?? 0}%`}
                icon={<FaChartLine />}
                color="from-violet-500 to-purple-600"
            />

            <DashboardCard
                title="Best Score"
                value={`${stats.bestScore ?? 0}%`}
                icon={<FaTrophy />}
                color="from-amber-500 to-orange-600"
            />

            <DashboardCard
                title="Practice Time"
                value={stats.totalTime ?? "0h 0m"}
                icon={<FaClock />}
                color="from-emerald-500 to-green-600"
            />

        </div>

    );
}
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid
} from "recharts";

export default function PerformanceChart({
    data = []
}) {

    return (

        <div className="
            bg-slate-900
            border
            border-slate-800
            rounded-2xl
            p-6
            shadow-xl
            h-full
        ">

            <div className="
                flex
                justify-between
                items-center
                mb-6
            ">

                <div>

                    <h2 className="
                        text-xl
                        font-bold
                        text-white
                    ">
                        Performance Trend
                    </h2>

                    <p className="
                        text-sm
                        text-slate-500
                        mt-1
                    ">
                        Your interview score progression
                    </p>

                </div>

                <span className="
                    px-3
                    py-1
                    rounded-full
                    text-xs
                    bg-cyan-500/10
                    text-cyan-400
                ">
                    Last 6 Interviews
                </span>

            </div>


            <ResponsiveContainer
                width="100%"
                height={300}
            >

                <LineChart
                    data={data}
                    margin={{
                        top: 10,
                        right: 10,
                        left: -20,
                        bottom: 0
                    }}
                >

                    <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="#1e293b"
                    />

                    <XAxis
                        dataKey="name"
                        stroke="#64748b"
                    />

                    <YAxis
                        domain={[0, 100]}
                        stroke="#64748b"
                    />

                    <Tooltip
                        contentStyle={{
                            backgroundColor: "#0f172a",
                            border: "1px solid #1e293b",
                            borderRadius: "12px",
                            color: "#fff"
                        }}
                    />

                    <Line
                        type="monotone"
                        dataKey="score"
                        stroke="#22d3ee"
                        strokeWidth={3}
                        dot={{
                            r: 5
                        }}
                        activeDot={{
                            r: 7
                        }}
                    />

                </LineChart>

            </ResponsiveContainer>

        </div>
    );
}
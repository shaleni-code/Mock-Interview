import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function SkillsBarChart({ data }) {

  const chartData = [
    { skill: "Communication", score: data.communication },
    { skill: "Confidence", score: data.confidence },
    { skill: "Technical", score: data.technical },
    { skill: "Grammar", score: data.grammar },
    { skill: "Fluency", score: data.fluency },
  ];

  return (
    <div className="rounded-3xl bg-slate-900 p-8">

      <h2 className="text-2xl font-bold">
        Skills Breakdown
      </h2>

      <div className="mt-8 h-96">

        <ResponsiveContainer>

          <BarChart data={chartData}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="skill" />

            <YAxis domain={[0, 100]} />

            <Tooltip />

            <Bar
              dataKey="score"
              fill="#06b6d4"
              radius={[8, 8, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}
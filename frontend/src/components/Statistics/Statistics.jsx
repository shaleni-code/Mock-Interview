import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import {
  UserGroupIcon,
  BriefcaseIcon,
  ChartBarIcon,
  DocumentChartBarIcon,
  CpuChipIcon,
  TrophyIcon,
} from "@heroicons/react/24/outline";

const stats = [
  {
    id: 1,
    title: "Registered Users",
    value: 25000,
    suffix: "+",
    icon: UserGroupIcon,
    color: "from-cyan-500 to-blue-500",
  },
  {
    id: 2,
    title: "Mock Interviews",
    value: 180000,
    suffix: "+",
    icon: BriefcaseIcon,
    color: "from-indigo-500 to-violet-500",
  },
  {
    id: 3,
    title: "AI Questions Generated",
    value: 1500000,
    suffix: "+",
    icon: CpuChipIcon,
    color: "from-emerald-500 to-teal-500",
  },
  {
    id: 4,
    title: "Performance Reports",
    value: 96000,
    suffix: "+",
    icon: DocumentChartBarIcon,
    color: "from-orange-500 to-red-500",
  },
  {
    id: 5,
    title: "Success Rate",
    value: 98,
    suffix: "%",
    icon: TrophyIcon,
    color: "from-pink-500 to-rose-500",
  },
  {
    id: 6,
    title: "Partner Companies",
    value: 500,
    suffix: "+",
    icon: ChartBarIcon,
    color: "from-sky-500 to-cyan-500",
  },
];

export default function Statistics() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-slate-950 py-24"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[150px]" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-indigo-500/10 blur-[180px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-sm font-semibold text-cyan-300">
            Platform Statistics
          </span>

          <h2 className="mt-6 text-4xl font-bold text-white md:text-5xl">
            Trusted by
            <span className="block text-cyan-400">
              Thousands of Job Seekers
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            Practice with AI, improve your confidence, and prepare for your
            dream company using our intelligent interview platform.
          </p>
        </motion.div>

        {/* Statistics Grid */}
        <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.08,
                  duration: 0.45,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                className="rounded-3xl border border-slate-800 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:border-cyan-500/50"
              >
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${item.color}`}
                >
                  <Icon className="h-8 w-8 text-white" />
                </div>

                <div className="mt-8">
                  <h3 className="text-5xl font-extrabold text-white">
                    {inView ? (
                      <CountUp
                        end={item.value}
                        duration={2.5}
                        separator=","
                      />
                    ) : (
                      0
                    )}
                    {item.suffix}
                  </h3>

                  <p className="mt-3 text-lg text-slate-400">
                    {item.title}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-24 rounded-3xl border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 via-slate-900 to-indigo-500/10 p-10"
        >
          <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
            <div>
              <h3 className="text-3xl font-bold text-white">
                Ready to Boost Your Interview Confidence?
              </h3>

              <p className="mt-4 max-w-2xl text-slate-400">
                Join thousands of professionals preparing for interviews with
                AI-powered practice sessions, instant scoring, and detailed
                performance reports.
              </p>
            </div>

            <button className="rounded-xl bg-cyan-500 px-8 py-4 text-lg font-semibold text-white transition hover:bg-cyan-400 hover:shadow-xl hover:shadow-cyan-500/30">
              Start Free Interview
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}// See chat for full generated Statistics.jsx

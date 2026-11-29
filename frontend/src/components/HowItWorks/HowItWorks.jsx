import { motion } from "framer-motion";
import {
  DocumentArrowUpIcon,
  CpuChipIcon,
  VideoCameraIcon,
  ChartPieIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline";

const steps = [
  {
    id: "01",
    title: "Upload Your Resume",
    description:
      "Upload your resume or choose your target role. AI analyzes your skills, experience, and technologies to personalize the interview.",
    icon: DocumentArrowUpIcon,
    color: "from-cyan-500 to-blue-500",
  },
  {
    id: "02",
    title: "Generate AI Questions",
    description:
      "Our AI creates technical, HR, aptitude, and behavioral questions tailored to your selected role and experience level.",
    icon: CpuChipIcon,
    color: "from-violet-500 to-indigo-500",
  },
  {
    id: "03",
    title: "Take the Interview",
    description:
      "Answer questions using your microphone and webcam. AI evaluates speech, confidence, eye contact, and communication skills in real time.",
    icon: VideoCameraIcon,
    color: "from-emerald-500 to-teal-500",
  },
  {
    id: "04",
    title: "Receive AI Report",
    description:
      "Get an instant report with scores, strengths, weaknesses, confidence analysis, and personalized recommendations for improvement.",
    icon: ChartPieIcon,
    color: "from-orange-500 to-red-500",
  },
];

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-slate-900 py-24">

      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-20 top-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[150px]" />
        <div className="absolute right-10 bottom-0 h-96 w-96 rounded-full bg-blue-600/10 blur-[180px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-sm font-semibold text-cyan-300">
            How It Works
          </span>

          <h2 className="mt-6 text-4xl font-bold text-white md:text-5xl">
            Prepare for Interviews in
            <span className="block text-cyan-400">
              Four Simple Steps
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            From resume analysis to AI evaluation, every interview is designed
            to simulate a real hiring experience and help you improve.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mt-24">

          {/* Desktop Line */}
          <div className="absolute left-1/2 top-0 hidden h-full w-1 -translate-x-1/2 rounded bg-slate-700 lg:block" />

          <div className="space-y-20">

            {steps.map((step, index) => {
              const Icon = step.icon;
              const reverse = index % 2 === 1;

              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15,
                  }}
                  viewport={{ once: true }}
                  className={`grid items-center gap-10 lg:grid-cols-2 ${
                    reverse ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  {/* Card */}
                  <div className="rounded-3xl border border-slate-800 bg-white/5 p-8 backdrop-blur-xl transition duration-300 hover:border-cyan-500/40 hover:bg-slate-800">

                    <div
                      className={`inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${step.color}`}
                    >
                      <Icon className="h-8 w-8 text-white" />
                    </div>

                    <div className="mt-6 text-cyan-400 text-sm font-semibold">
                      STEP {step.id}
                    </div>

                    <h3 className="mt-2 text-3xl font-bold text-white">
                      {step.title}
                    </h3>

                    <p className="mt-5 leading-8 text-slate-400">
                      {step.description}
                    </p>
                  </div>

                  {/* Timeline Node */}
                  <div className="relative flex items-center justify-center">

                    <div className="hidden lg:flex h-24 w-24 items-center justify-center rounded-full border-4 border-cyan-500 bg-slate-950 text-3xl font-bold text-cyan-400 shadow-lg shadow-cyan-500/20">
                      {step.id}
                    </div>

                    <div className="lg:hidden flex items-center gap-3 rounded-xl bg-slate-800 px-6 py-4 text-white">
                      <span className="text-cyan-400 font-bold">
                        {step.id}
                      </span>

                      <ArrowRightIcon className="h-5 w-5 text-cyan-400" />
                    </div>

                  </div>

                </motion.div>
              );
            })}

          </div>

        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: .95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: .5 }}
          viewport={{ once: true }}
          className="mt-24 rounded-3xl border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 via-slate-900 to-indigo-500/10 p-10 text-center"
        >
          <h3 className="text-3xl font-bold text-white">
            Your Dream Job Starts with Practice
          </h3>

          <p className="mx-auto mt-4 max-w-3xl text-lg text-slate-400">
            Experience realistic AI interviews, improve your communication
            skills, and track your progress with detailed performance reports.
          </p>

          <button className="mt-8 rounded-xl bg-cyan-500 px-8 py-4 text-lg font-semibold text-white transition hover:bg-cyan-400 hover:shadow-xl hover:shadow-cyan-500/30">
            Start Free Interview
          </button>
        </motion.div>

      </div>
    </section>
  );
}// See chat for full generated HowItWorks.jsx

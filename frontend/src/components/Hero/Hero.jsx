import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRightIcon,
  PlayCircleIcon,
  SparklesIcon,
  MicrophoneIcon,
  VideoCameraIcon,
  ChartBarIcon,
  CheckBadgeIcon,
} from "@heroicons/react/24/solid";

const stats = [
  {
    value: "25K+",
    title: "Mock Interviews",
  },
  {
    value: "98%",
    title: "Success Rate",
  },
  {
    value: "4.9★",
    title: "User Rating",
  },
];

const features = [
  {
    icon: <MicrophoneIcon className="w-7 h-7" />,
    title: "Voice AI",
    description: "Real-time speech recognition",
  },
  {
    icon: <VideoCameraIcon className="w-7 h-7" />,
    title: "Webcam Analysis",
    description: "Confidence & eye-contact tracking",
  },
  {
    icon: <ChartBarIcon className="w-7 h-7" />,
    title: "AI Evaluation",
    description: "Detailed scoring & feedback",
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-24">

      {/* Background */}

      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-indigo-600/20 blur-[150px]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] bg-[size:45px_45px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .8 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 mb-8">

              <SparklesIcon className="w-5 h-5 text-cyan-400" />

              <span className="text-cyan-300 text-sm font-medium">
                AI Powered Interview Preparation
              </span>

            </div>

            <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight text-white">

              Land Your

              <span className="block text-cyan-400">
                Dream Job
              </span>

              with AI Mock Interviews

            </h1>

            <p className="mt-8 text-lg text-slate-300 leading-8 max-w-2xl">

              Practice company-level interview questions with an intelligent AI
              interviewer. Improve communication, technical knowledge,
              confidence, body language and receive instant personalized
              feedback after every interview.

            </p>

            <div className="flex flex-wrap gap-5 mt-10">

              <Link
                to="/interview/setup"
                className="inline-flex items-center gap-3 rounded-xl bg-cyan-500 px-8 py-4 font-semibold text-white transition hover:scale-105 hover:bg-cyan-400"
              >
                Start Mock Interview

                <ArrowRightIcon className="w-5 h-5" />
              </Link>

              <button className="inline-flex items-center gap-3 rounded-xl border border-slate-600 px-8 py-4 font-semibold text-white transition hover:border-cyan-400 hover:bg-slate-900">

                <PlayCircleIcon className="w-6 h-6" />

                Watch Demo

              </button>

            </div>

            <div className="mt-16 grid grid-cols-3 gap-8">

              {stats.map((item) => (
                <div key={item.title}>
                  <h2 className="text-4xl font-bold text-cyan-400">
                    {item.value}
                  </h2>

                  <p className="mt-2 text-slate-400">
                    {item.title}
                  </p>
                </div>
              ))}

            </div>

          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, scale: .9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: .8 }}
            className="relative"
          >

            {/* Glass Card */}

            <div className="rounded-3xl border border-slate-700 bg-white/5 backdrop-blur-xl p-8 shadow-2xl">

              <div className="flex items-center justify-between">

                <div>

                  <h3 className="text-2xl font-bold text-white">
                    Live Interview
                  </h3>

                  <p className="text-slate-400 mt-1">
                    AI Interview Assistant
                  </p>

                </div>

                <span className="rounded-full bg-green-500 px-4 py-2 text-sm font-semibold text-white">
                  LIVE
                </span>

              </div>

              {/* Camera */}

              <div className="mt-8 rounded-2xl border border-cyan-500 bg-slate-900 h-80 flex flex-col items-center justify-center">

                <VideoCameraIcon className="w-24 h-24 text-cyan-400" />

                <h3 className="mt-6 text-2xl font-bold text-white">
                  Camera Preview
                </h3>

                <p className="mt-2 text-slate-400">
                  Webcam Confidence Analysis
                </p>

              </div>

              {/* Feature Cards */}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">

                {features.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl bg-slate-900 p-5 border border-slate-700 hover:border-cyan-500 transition"
                  >

                    <div className="w-14 h-14 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                      {item.icon}
                    </div>

                    <h4 className="mt-5 text-lg font-semibold text-white">
                      {item.title}
                    </h4>

                    <p className="mt-2 text-sm text-slate-400">
                      {item.description}
                    </p>

                  </div>
                ))}

              </div>

              {/* AI Score */}

              <div className="mt-8 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 p-6">

                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-white/80">
                      Predicted Interview Score
                    </p>

                    <h2 className="mt-2 text-5xl font-bold text-white">
                      92%
                    </h2>

                  </div>

                  <CheckBadgeIcon className="w-20 h-20 text-white" />

                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}// See chat for full generated Hero.jsx

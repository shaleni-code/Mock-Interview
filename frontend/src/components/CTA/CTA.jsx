import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRightIcon,
  PlayCircleIcon,
  CheckCircleIcon,
  SparklesIcon,
} from "@heroicons/react/24/solid";

const benefits = [
  "AI Generated Interview Questions",
  "Voice & Webcam Interview",
  "Instant AI Evaluation",
  "Download PDF Report",
];

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-24">

      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-[180px]" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-indigo-600/20 blur-[180px]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-3xl border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 via-slate-900 to-blue-600/10 backdrop-blur-xl"
        >
          <div className="grid items-center gap-12 lg:grid-cols-2 p-10 lg:p-16">

            {/* Left */}
            <div>

              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2">
                <SparklesIcon className="h-5 w-5 text-cyan-400" />

                <span className="text-sm font-semibold text-cyan-300">
                  Ready to Begin?
                </span>
              </div>

              <h2 className="mt-8 text-4xl font-bold leading-tight text-white md:text-5xl">
                Start Your
                <span className="block text-cyan-400">
                  AI Mock Interview
                </span>
                Today
              </h2>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
                Practice real interview questions, improve your confidence,
                receive AI-generated feedback, and get interview-ready for your
                dream company.
              </p>

              <div className="mt-10 grid gap-4">

                {benefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-center gap-3"
                  >
                    <CheckCircleIcon className="h-6 w-6 text-cyan-400" />

                    <span className="text-slate-300">
                      {benefit}
                    </span>
                  </div>
                ))}

              </div>

            </div>

            {/* Right */}
            <div className="flex flex-col justify-center">

              <div className="rounded-3xl border border-slate-700 bg-slate-900/70 p-8">

                <h3 className="text-2xl font-bold text-white">
                  Get Started Free
                </h3>

                <p className="mt-3 leading-7 text-slate-400">
                  No credit card required. Create your account and experience a
                  complete AI-powered interview with instant evaluation.
                </p>

                <div className="mt-8 flex flex-col gap-4">

                  <Link
                    to="/register"
                    className="flex items-center justify-center gap-3 rounded-xl bg-cyan-500 px-6 py-4 text-lg font-semibold text-white transition hover:bg-cyan-400 hover:shadow-xl hover:shadow-cyan-500/20"
                  >
                    Start Free Interview

                    <ArrowRightIcon className="h-5 w-5" />
                  </Link>

                  <Link
                    to="/dashboard"
                    className="flex items-center justify-center gap-3 rounded-xl border border-slate-600 px-6 py-4 text-lg font-semibold text-white transition hover:border-cyan-400 hover:bg-slate-800"
                  >
                    <PlayCircleIcon className="h-6 w-6" />

                    View Demo Dashboard
                  </Link>

                </div>

                <div className="mt-8 rounded-2xl bg-slate-800 p-6">

                  <div className="flex items-center justify-between">

                    <div>
                      <p className="text-sm text-slate-400">
                        AI Interview Score
                      </p>

                      <h3 className="mt-2 text-5xl font-bold text-cyan-400">
                        95%
                      </h3>
                    </div>

                    <div className="rounded-full bg-cyan-500/20 px-4 py-2 text-sm font-semibold text-cyan-300">
                      Excellent
                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}// See chat for full generated CTA.jsx

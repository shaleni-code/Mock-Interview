import { motion } from "framer-motion";
import {
  CpuChipIcon,
  MicrophoneIcon,
  VideoCameraIcon,
  DocumentTextIcon,
  ChartBarIcon,
  ShieldCheckIcon,
  ClockIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";

const features = [
  {
    title: "AI Interview Questions",
    description:
      "Generate role-specific technical and HR interview questions powered by AI.",
    icon: CpuChipIcon,
  },
  {
    title: "Voice Recognition",
    description:
      "Answer naturally using your microphone with real-time speech-to-text.",
    icon: MicrophoneIcon,
  },
  {
    title: "Webcam Analysis",
    description:
      "Evaluate confidence, posture, eye contact, and facial expressions.",
    icon: VideoCameraIcon,
  },
  {
    title: "Resume Based Interview",
    description:
      "Upload your resume and receive personalized interview questions.",
    icon: DocumentTextIcon,
  },
  {
    title: "AI Performance Report",
    description:
      "Receive detailed strengths, weaknesses, and improvement suggestions.",
    icon: ChartBarIcon,
  },
  {
    title: "Secure Practice",
    description:
      "Your interview sessions and reports remain private and secure.",
    icon: ShieldCheckIcon,
  },
  {
    title: "Real-Time Evaluation",
    description:
      "Instantly score each answer without waiting for manual reviews.",
    icon: ClockIcon,
  },
  {
    title: "Personalized Feedback",
    description:
      "AI recommends learning resources based on your interview performance.",
    icon: SparklesIcon,
  },
];

export default function Features() {
  return (
    <section  id="features" className="relative py-24 bg-slate-950 overflow-hidden">

      {/* Background Glow */}

      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-[140px]" />
        <div className="absolute right-0 bottom-10 h-96 w-96 rounded-full bg-blue-600/10 blur-[160px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-sm font-semibold text-cyan-300">
            Platform Features
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl font-bold text-white">
            Everything You Need To Crack
            <span className="block text-cyan-400">
              Your Next Interview
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-400 leading-8">
            Our AI-powered interview platform combines voice recognition,
            webcam intelligence, resume analysis, and instant evaluation
            into one seamless experience.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -8,
                }}
                className="group rounded-3xl border border-slate-800 bg-white/5 backdrop-blur-xl p-8 transition-all duration-300 hover:border-cyan-500/50 hover:bg-slate-900/80"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400 transition group-hover:bg-cyan-500 group-hover:text-white">
                  <Icon className="h-8 w-8" />
                </div>

                <h3 className="mt-8 text-2xl font-semibold text-white">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                  {feature.description}
                </p>

                <div className="mt-8 flex items-center text-cyan-400 font-medium">
                  Learn More
                  <span className="ml-2 transition-transform duration-300 group-hover:translate-x-2">
                    →
                  </span>
                </div>
              </motion.div>
            );
          })}

        </div>

        {/* Bottom Banner */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-24 rounded-3xl border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 via-slate-900 to-blue-500/10 p-10"
        >
          <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">

            <div>
              <h3 className="text-3xl font-bold text-white">
                Ready to Start Your AI Interview?
              </h3>

              <p className="mt-3 max-w-2xl text-slate-400">
                Practice unlimited interviews, receive instant AI feedback,
                and improve your confidence before your real interview.
              </p>
            </div>

            <button className="rounded-xl bg-cyan-500 px-8 py-4 text-lg font-semibold text-white transition hover:bg-cyan-400 hover:shadow-xl hover:shadow-cyan-500/20">
              Start Free Interview
            </button>

          </div>
        </motion.div>

      </div>
    </section>
  );
}// See chat for full generated Features.jsx

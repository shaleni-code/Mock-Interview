import { motion } from "framer-motion";
import {
  FaceSmileIcon,
  EyeIcon,
  UserCircleIcon,
} from "@heroicons/react/24/outline";

export default function ConfidenceAnalyzer({
  confidence = 92,
  eyeContact = 90,
  smile = 82,
  posture = 95,
  emotion = "Confident",
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="rounded-3xl border border-slate-800 bg-slate-900 p-8"
    >
      <div className="flex items-center gap-3">

        <FaceSmileIcon className="h-8 w-8 text-cyan-400"/>

        <h2 className="text-2xl font-bold">
          Webcam Analysis
        </h2>

      </div>

      <p className="mt-2 text-slate-400">
        Real-time AI confidence estimation
      </p>

      {/* Confidence Circle */}

      <div className="mt-8 flex justify-center">

        <div className="relative h-44 w-44">

          <svg
            className="h-44 w-44 -rotate-90"
            viewBox="0 0 160 160"
          >
            <circle
              cx="80"
              cy="80"
              r="70"
              stroke="#1e293b"
              strokeWidth="10"
              fill="none"
            />

            <circle
              cx="80"
              cy="80"
              r="70"
              stroke="#06b6d4"
              strokeWidth="10"
              fill="none"
              strokeLinecap="round"
              strokeDasharray="440"
              strokeDashoffset={
                440 - (440 * confidence) / 100
              }
            />

          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">

            <span className="text-4xl font-bold text-cyan-400">
              {confidence}%
            </span>

            <span className="text-slate-400">
              Confidence
            </span>

          </div>

        </div>

      </div>

      {/* Metrics */}

      <div className="mt-10 space-y-6">

        <Metric
          icon={<EyeIcon className="h-5 w-5"/>}
          title="Eye Contact"
          value={eyeContact}
          color="bg-cyan-500"
        />

        <Metric
          icon={<FaceSmileIcon className="h-5 w-5"/>}
          title="Smile"
          value={smile}
          color="bg-green-500"
        />

        <Metric
          icon={<UserCircleIcon className="h-5 w-5"/>}
          title="Posture"
          value={posture}
          color="bg-blue-500"
        />

      </div>

      <div className="mt-8 rounded-2xl bg-slate-800 p-5">

        <h3 className="text-lg font-semibold text-cyan-400">

          AI Emotion

        </h3>

        <p className="mt-2 text-slate-300">

          {emotion}

        </p>

      </div>

    </motion.div>
  );
}

function Metric({
  icon,
  title,
  value,
  color,
}) {
  return (
    <div>

      <div className="mb-2 flex items-center justify-between">

        <div className="flex items-center gap-2">

          {icon}

          <span>{title}</span>

        </div>

        <span className="font-semibold text-cyan-400">

          {value}%

        </span>

      </div>

      <div className="h-3 rounded-full bg-slate-800">

        <div
          className={`h-3 rounded-full ${color}`}
          style={{
            width: `${value}%`,
          }}
        />

      </div>

    </div>
  );
}
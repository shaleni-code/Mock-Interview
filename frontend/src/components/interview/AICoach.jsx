import { motion } from "framer-motion";
import {
  SparklesIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/outline";

export default function AICoach({
  transcript = "",
  confidence = 0,
  eyeContact = 0,
  fillerWords = 0,
}) {
  const tips = [];

  // Confidence
  if (confidence < 70) {
    tips.push({
      type: "warning",
      text: "Speak with more confidence and maintain a steady tone.",
    });
  } else {
    tips.push({
      type: "success",
      text: "Excellent confidence while answering.",
    });
  }

  // Eye Contact
  if (eyeContact < 85) {
    tips.push({
      type: "warning",
      text: "Maintain better eye contact with the camera.",
    });
  } else {
    tips.push({
      type: "success",
      text: "Great eye contact throughout the interview.",
    });
  }

  // Filler Words
  if (fillerWords > 3) {
    tips.push({
      type: "warning",
      text: "Reduce filler words like 'um', 'uh', and 'actually'.",
    });
  } else {
    tips.push({
      type: "success",
      text: "Minimal filler words detected.",
    });
  }

  // Transcript Length
  if (transcript.split(" ").length < 25) {
    tips.push({
      type: "warning",
      text: "Provide more detailed explanations with examples.",
    });
  } else {
    tips.push({
      type: "success",
      text: "Your answers contain good detail.",
    });
  }

  // Always show
  tips.push({
    type: "info",
    text: "Finish every answer with a concise conclusion.",
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-600/20 via-slate-900 to-indigo-700/20 p-8 shadow-xl"
    >
      <div className="flex items-center gap-3">
        <div className="rounded-full bg-cyan-500/20 p-3">
          <SparklesIcon className="h-7 w-7 text-cyan-400" />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white">
            AI Interview Coach
          </h2>

          <p className="text-sm text-slate-400">
            Real-time personalized suggestions
          </p>
        </div>
      </div>

      <div className="mt-8 space-y-4">
        {tips.map((tip, index) => (
          <div
            key={index}
            className={`flex items-start gap-3 rounded-2xl border p-4 transition-all ${
              tip.type === "success"
                ? "border-green-500/30 bg-green-500/10"
                : tip.type === "warning"
                ? "border-yellow-500/30 bg-yellow-500/10"
                : "border-cyan-500/30 bg-cyan-500/10"
            }`}
          >
            {tip.type === "success" ? (
              <CheckCircleIcon className="mt-1 h-6 w-6 text-green-400" />
            ) : tip.type === "warning" ? (
              <ExclamationTriangleIcon className="mt-1 h-6 w-6 text-yellow-400" />
            ) : (
              <SparklesIcon className="mt-1 h-6 w-6 text-cyan-400" />
            )}

            <p className="text-slate-200">{tip.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-cyan-500/20 bg-slate-900/60 p-5">
        <h3 className="mb-3 font-semibold text-cyan-400">
          Live AI Metrics
        </h3>

        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-3xl font-bold text-cyan-400">
              {confidence}%
            </p>
            <p className="text-sm text-slate-400">Confidence</p>
          </div>

          <div>
            <p className="text-3xl font-bold text-green-400">
              {eyeContact}%
            </p>
            <p className="text-sm text-slate-400">Eye Contact</p>
          </div>

          <div>
            <p className="text-3xl font-bold text-yellow-400">
              {fillerWords}
            </p>
            <p className="text-sm text-slate-400">Fillers</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
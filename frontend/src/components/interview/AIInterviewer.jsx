import { motion } from "framer-motion";
import { CpuChipIcon } from "@heroicons/react/24/outline";

export default function AIInterviewer({
  question,
  currentQuestion,
  totalQuestions,
  aiState = "Listening",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900"
    >
      <div className="bg-gradient-to-r from-cyan-600 to-blue-700 p-6">

        <div className="flex items-center gap-4">

          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20">

            <CpuChipIcon className="h-8 w-8 text-white"/>

          </div>

          <div>

            <h2 className="text-2xl font-bold text-white">
              AI Interview Assistant
            </h2>

            <p className="text-cyan-100">
              LIVE
            </p>

          </div>

        </div>

      </div>

      <div className="p-8">

        <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-6">

          <h3 className="mb-3 text-lg font-semibold text-cyan-300">
            Question {currentQuestion + 1} / {totalQuestions}
          </h3>

          <p className="text-lg leading-8 text-slate-200">
            {question}
          </p>

        </div>

        <div className="mt-6 flex items-center gap-3">

          <div className="h-3 w-3 animate-pulse rounded-full bg-green-400"/>

          <span className="font-semibold text-green-400">
            {aiState}
          </span>

        </div>

      </div>

    </motion.div>
  );
}
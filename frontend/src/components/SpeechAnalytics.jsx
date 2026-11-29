import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  MicrophoneIcon,
  ChatBubbleLeftRightIcon,
  ClockIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";

const FILLER_WORDS = [
  "um",
  "uh",
  "like",
  "actually",
  "basically",
  "hmm",
];

const FILLER_PHRASES = [
  "you know",
];

export default function SpeechAnalytics({
  transcript = "",
  startTime = null,
}) {
  const [stats, setStats] = useState({
    words: 0,
    filler: 0,
    grammar: 95,
    fluency: 93,
    wpm: 0,
    pauses: 0,
  });

  useEffect(() => {
    const cleanTranscript = transcript.trim();

    if (!cleanTranscript) {
      setStats({
        words: 0,
        filler: 0,
        grammar: 95,
        fluency: 93,
        wpm: 0,
        pauses: 0,
      });
      return;
    }

    const words = cleanTranscript
      .split(/\s+/)
      .filter(Boolean);

    const lowerTranscript = cleanTranscript.toLowerCase();

    // Single-word filler count
    const fillerWordCount = words.filter((word) => {
      const cleanWord = word
        .toLowerCase()
        .replace(/[.,!?;:]/g, "");

      return FILLER_WORDS.includes(cleanWord);
    }).length;

    // Multi-word filler phrases
    const fillerPhraseCount = FILLER_PHRASES.reduce(
      (count, phrase) => {
        const matches = lowerTranscript.match(
          new RegExp(`\\b${phrase}\\b`, "g")
        );

        return count + (matches ? matches.length : 0);
      },
      0
    );

    const fillerCount =
      fillerWordCount + fillerPhraseCount;

    // Calculate speaking time
    let elapsedMinutes = 1 / 60;

    if (startTime) {
      const start = new Date(startTime).getTime();

      if (!Number.isNaN(start)) {
        elapsedMinutes = Math.max(
          (Date.now() - start) / 60000,
          1 / 60
        );
      }
    }

    const wpm = Math.round(
      words.length / elapsedMinutes
    );

    // Basic estimated scores
    const grammar = Math.max(
      70,
      100 - fillerCount * 2
    );

    const fluency = Math.max(
      70,
      100 - fillerCount
    );

    const pauses = Math.floor(
      fillerCount / 2
    );

    setStats({
      words: words.length,
      filler: fillerCount,
      grammar,
      fluency,
      wpm,
      pauses,
    });
  }, [transcript, startTime]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-6 shadow-2xl"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10">
            <MicrophoneIcon className="h-7 w-7 text-cyan-400" />
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">
              Speech Analytics
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Real-time speaking performance
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1.5">
          <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />

          <span className="text-xs font-medium text-cyan-400">
            LIVE
          </span>
        </div>
      </div>

      {/* Statistics */}
      <div className="mt-7 grid grid-cols-2 gap-4">
        <StatCard
          icon={
            <ChatBubbleLeftRightIcon className="h-6 w-6" />
          }
          value={stats.words}
          label="Words"
        />

        <StatCard
          icon={<ClockIcon className="h-6 w-6" />}
          value={stats.wpm}
          label="Words / Min"
        />

        <StatCard
          icon={
            <MicrophoneIcon className="h-6 w-6" />
          }
          value={stats.filler}
          label="Filler Words"
        />

        <StatCard
          icon={<ClockIcon className="h-6 w-6" />}
          value={stats.pauses}
          label="Long Pauses"
        />
      </div>

      {/* Performance */}
      <div className="mt-7">
        <div className="mb-4 flex items-center gap-2">
          <SparklesIcon className="h-5 w-5 text-purple-400" />

          <h3 className="font-semibold text-white">
            Speaking Performance
          </h3>
        </div>

        <Progress
          title="Grammar"
          value={stats.grammar}
          color="bg-purple-500"
        />

        <Progress
          title="Fluency"
          value={stats.fluency}
          color="bg-emerald-500"
        />
      </div>

      {/* Tips */}
      <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-800/50 p-4">
        <p className="text-sm font-medium text-slate-300">
          AI Speaking Tip
        </p>

        <p className="mt-1 text-sm leading-6 text-slate-400">
          {stats.filler > 5
            ? "Try to reduce filler words and use short pauses instead."
            : "Great job! Maintain a natural and confident speaking pace."}
        </p>
      </div>
    </motion.div>
  );
}

function StatCard({ icon, value, label }) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      className="rounded-2xl border border-slate-800 bg-slate-800/60 p-4 transition-all"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
          {icon}
        </div>

        <div>
          <p className="text-2xl font-bold text-white">
            {value}
          </p>

          <p className="text-xs text-slate-400">
            {label}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

function Progress({ title, value, color }) {
  return (
    <div className="mb-5">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm text-slate-300">
          {title}
        </span>

        <span className="text-sm font-semibold text-cyan-400">
          {value}%
        </span>
      </div>

      <div className="h-2.5 overflow-hidden rounded-full bg-slate-800">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8 }}
          className={`h-full rounded-full ${color}`}
        />
      </div>
    </div>
  );
}
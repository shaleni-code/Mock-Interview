import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MagnifyingGlassIcon,
  PlusIcon,
  MinusIcon,
} from "@heroicons/react/24/outline";

const faqs = [
  {
    id: 1,
    question: "What is an AI Mock Interview?",
    answer:
      "An AI Mock Interview simulates a real interview experience using artificial intelligence. It asks technical and HR questions, listens to your answers, and provides instant feedback with performance scores.",
  },
  {
    id: 2,
    question: "Is the interview generated based on my resume?",
    answer:
      "Yes. After uploading your resume, AI analyzes your skills, projects, experience, and technologies to generate personalized interview questions.",
  },
  {
    id: 3,
    question: "Can I practice interviews for different job roles?",
    answer:
      "Absolutely. You can practice Frontend, Backend, Full Stack, Python, Java, Data Analyst, DevOps, HR, UI/UX, and many other interview types.",
  },
  {
    id: 4,
    question: "Does AI evaluate my answers?",
    answer:
      "Yes. AI evaluates your technical accuracy, communication skills, confidence, grammar, and overall answer quality, then generates a detailed report.",
  },
  {
    id: 5,
    question: "Does the platform support voice interviews?",
    answer:
      "Yes. Voice recognition converts your spoken answers into text, allowing a natural interview experience.",
  },
  {
    id: 6,
    question: "Can AI analyze my webcam?",
    answer:
      "Yes. Webcam analysis can evaluate eye contact, posture, facial expressions, and confidence during the interview session.",
  },
  {
    id: 7,
    question: "Will I receive a performance report?",
    answer:
      "After every interview, you'll receive a detailed report containing overall score, strengths, weaknesses, improvement suggestions, and answer-by-answer evaluation.",
  },
  {
    id: 8,
    question: "Can I download my report?",
    answer:
      "Yes. Performance reports can be downloaded as PDF files for future reference and progress tracking.",
  },
  {
    id: 9,
    question: "Is there a limit on practice interviews?",
    answer:
      "Free users receive a limited number of interviews, while premium plans provide unlimited practice sessions and advanced analytics.",
  },
  {
    id: 10,
    question: "Which companies are these interviews designed for?",
    answer:
      "Questions are inspired by interview patterns from leading companies including Google, Microsoft, Amazon, Meta, Infosys, TCS, Accenture, and many startups.",
  },
];

export default function FAQ() {
  const [search, setSearch] = useState("");
  const [openItem, setOpenItem] = useState(1);

  const filteredFaqs = useMemo(() => {
    return faqs.filter(
      (item) =>
        item.question.toLowerCase().includes(search.toLowerCase()) ||
        item.answer.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const toggleItem = (id) => {
    setOpenItem((prev) => (prev === id ? null : id));
  };

  return (
    <section className="relative overflow-hidden bg-slate-900 py-24">

      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-10 h-80 w-80 rounded-full bg-cyan-500/10 blur-[150px]" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-indigo-500/10 blur-[180px]" />
      </div>

      <div className="mx-auto max-w-5xl px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-sm font-semibold text-cyan-300">
            Frequently Asked Questions
          </span>

          <h2 className="mt-6 text-4xl font-bold text-white md:text-5xl">
            Everything You Need
            <span className="block text-cyan-400">
              Before Starting
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            Find answers to the most common questions about AI-powered mock
            interviews, evaluation, reports, and interview preparation.
          </p>
        </motion.div>

        {/* Search */}
        <div className="relative mx-auto mt-12 max-w-xl">
          <MagnifyingGlassIcon className="absolute left-4 top-4 h-5 w-5 text-slate-400" />

          <input
            type="text"
            placeholder="Search FAQs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-2xl border border-slate-700 bg-slate-800 py-4 pl-12 pr-4 text-white outline-none transition focus:border-cyan-500"
          />
        </div>

        {/* Accordion */}
        <div className="mt-12 space-y-5">
          {filteredFaqs.map((faq) => {
            const expanded = openItem === faq.id;

            return (
              <motion.div
                key={faq.id}
                layout
                className="overflow-hidden rounded-2xl border border-slate-800 bg-white/5 backdrop-blur-xl"
              >
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={`faq-panel-${faq.id}`}
                  onClick={() => toggleItem(faq.id)}
                  className="flex w-full items-center justify-between px-6 py-5 text-left"
                >
                  <span className="pr-4 text-lg font-semibold text-white">
                    {faq.question}
                  </span>

                  {expanded ? (
                    <MinusIcon className="h-6 w-6 text-cyan-400" />
                  ) : (
                    <PlusIcon className="h-6 w-6 text-cyan-400" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      id={`faq-panel-${faq.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="border-t border-slate-800 px-6 py-5">
                        <p className="leading-8 text-slate-400">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {filteredFaqs.length === 0 && (
          <div className="mt-12 rounded-2xl border border-slate-800 bg-slate-800/40 p-8 text-center">
            <p className="text-slate-400">
              No FAQs matched your search.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}// See chat for full generated FAQ.jsx

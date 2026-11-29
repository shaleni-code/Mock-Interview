import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  StarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CheckBadgeIcon,
} from "@heroicons/react/24/solid";

const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Frontend Developer",
    company: "Google",
    image: "https://i.pravatar.cc/300?img=11",
    rating: 5,
    feedback:
      "The AI interviewer felt surprisingly realistic. The detailed feedback on communication and technical answers helped me improve significantly before my real interview.",
    score: "96%",
  },
  {
    id: 2,
    name: "Priya Verma",
    role: "Python Developer",
    company: "Microsoft",
    image: "https://i.pravatar.cc/300?img=32",
    rating: 5,
    feedback:
      "Resume-based questions and instant scoring made preparation much more effective. I received an offer within three weeks of practicing.",
    score: "94%",
  },
  {
    id: 3,
    name: "Amit Singh",
    role: "Full Stack Developer",
    company: "Amazon",
    image: "https://i.pravatar.cc/300?img=15",
    rating: 5,
    feedback:
      "Confidence tracking and AI suggestions helped me identify weak areas that I never noticed during self-practice.",
    score: "98%",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const previousSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="relative overflow-hidden bg-slate-900 py-24">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[160px]" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[180px]" />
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
            Success Stories
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            Loved by
            <span className="block text-cyan-400">
              Thousands of Candidates
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            Candidates from leading technology companies use our AI platform to
            prepare for interviews and improve their confidence.
          </p>
        </motion.div>

        {/* Slider */}
        <div className="relative mt-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={testimonials[current].id}
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -80 }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl border border-slate-800 bg-white/5 p-10 backdrop-blur-xl"
            >
              <div className="grid items-center gap-10 lg:grid-cols-2">
                {/* Profile */}
                <div className="flex flex-col items-center text-center lg:text-left lg:items-start">
                  <img
                    src={testimonials[current].image}
                    alt={testimonials[current].name}
                    className="h-36 w-36 rounded-full border-4 border-cyan-500 object-cover"
                  />

                  <h3 className="mt-6 text-3xl font-bold text-white">
                    {testimonials[current].name}
                  </h3>

                  <p className="mt-2 text-cyan-400">
                    {testimonials[current].role}
                  </p>

                  <p className="mt-1 text-slate-400">
                    {testimonials[current].company}
                  </p>

                  <div className="mt-5 flex gap-1">
                    {Array.from({
                      length: testimonials[current].rating,
                    }).map((_, index) => (
                      <StarIcon
                        key={index}
                        className="h-6 w-6 text-yellow-400"
                      />
                    ))}
                  </div>
                </div>

                {/* Review */}
                <div>
                  <div className="rounded-2xl bg-slate-800 p-8">
                    <p className="text-lg leading-9 text-slate-300">
                      "{testimonials[current].feedback}"
                    </p>

                    <div className="mt-10 flex items-center justify-between">
                      <div>
                        <p className="text-slate-400">
                          Interview Score
                        </p>

                        <h3 className="mt-2 text-5xl font-bold text-cyan-400">
                          {testimonials[current].score}
                        </h3>
                      </div>

                      <CheckBadgeIcon className="h-20 w-20 text-cyan-400" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <button
            onClick={previousSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full bg-slate-800 p-3 text-white transition hover:bg-cyan-500"
          >
            <ChevronLeftIcon className="h-6 w-6" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full bg-slate-800 p-3 text-white transition hover:bg-cyan-500"
          >
            <ChevronRightIcon className="h-6 w-6" />
          </button>
        </div>

        {/* Indicators */}
        <div className="mt-10 flex justify-center gap-3">
          {testimonials.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setCurrent(index)}
              className={`h-3 rounded-full transition-all ${
                current === index
                  ? "w-10 bg-cyan-400"
                  : "w-3 bg-slate-600"
              }`}
            />
          ))}
        </div>

        {/* Company Logos */}
        <div className="mt-24 grid grid-cols-2 gap-8 text-center text-lg font-semibold text-slate-500 md:grid-cols-4 lg:grid-cols-6">
          <div>Google</div>
          <div>Microsoft</div>
          <div>Amazon</div>
          <div>Meta</div>
          <div>Infosys</div>
          <div>TCS</div>
        </div>
      </div>
    </section>
  );
}// See chat for full generated Testimonials.jsx

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  CodeBracketIcon,
  ServerStackIcon,
  CircleStackIcon,
  CpuChipIcon,
  CommandLineIcon,
  CloudIcon,
  PaintBrushIcon,
  UserGroupIcon,
  ChartBarIcon,
  DevicePhoneMobileIcon,
  ClockIcon,
  StarIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline";

const categories = [
  {
    id: 1,
    title: "Frontend Developer",
    icon: CodeBracketIcon,
    difficulty: "Intermediate",
    duration: "30 Min",
    tech: ["React", "JavaScript", "HTML", "CSS", "Tailwind"],
    color: "from-cyan-500 to-blue-500",
  },
  {
    id: 2,
    title: "Backend Developer",
    icon: ServerStackIcon,
    difficulty: "Intermediate",
    duration: "35 Min",
    tech: ["Node.js", "Express", "API", "MongoDB"],
    color: "from-green-500 to-emerald-500",
  },
  {
    id: 3,
    title: "Full Stack Developer",
    icon: CircleStackIcon,
    difficulty: "Advanced",
    duration: "45 Min",
    tech: ["React", "Node", "SQL", "REST API"],
    color: "from-purple-500 to-indigo-500",
  },
  {
    id: 4,
    title: "Python Developer",
    icon: CpuChipIcon,
    difficulty: "Intermediate",
    duration: "40 Min",
    tech: ["Python", "Flask", "Django", "OOP"],
    color: "from-yellow-500 to-orange-500",
  },
  {
    id: 5,
    title: "Java Developer",
    icon: CommandLineIcon,
    difficulty: "Advanced",
    duration: "45 Min",
    tech: ["Java", "Spring Boot", "JPA", "SQL"],
    color: "from-red-500 to-pink-500",
  },
  {
    id: 6,
    title: "DevOps Engineer",
    icon: CloudIcon,
    difficulty: "Advanced",
    duration: "50 Min",
    tech: ["Docker", "Kubernetes", "AWS", "CI/CD"],
    color: "from-sky-500 to-indigo-500",
  },
  {
    id: 7,
    title: "UI / UX Designer",
    icon: PaintBrushIcon,
    difficulty: "Beginner",
    duration: "25 Min",
    tech: ["Figma", "UX", "Design", "Prototype"],
    color: "from-pink-500 to-rose-500",
  },
  {
    id: 8,
    title: "HR Interview",
    icon: UserGroupIcon,
    difficulty: "Easy",
    duration: "20 Min",
    tech: ["Communication", "Behavior", "Leadership"],
    color: "from-teal-500 to-cyan-500",
  },
  {
    id: 9,
    title: "Data Analyst",
    icon: ChartBarIcon,
    difficulty: "Intermediate",
    duration: "35 Min",
    tech: ["Excel", "SQL", "Power BI", "Python"],
    color: "from-indigo-500 to-blue-500",
  },
  {
    id: 10,
    title: "Android Developer",
    icon: DevicePhoneMobileIcon,
    difficulty: "Intermediate",
    duration: "35 Min",
    tech: ["Kotlin", "Android", "Firebase"],
    color: "from-lime-500 to-green-500",
  },
];

export default function InterviewCategories() {
  return (
    <section className="bg-slate-950 py-24">
      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-sm font-semibold text-cyan-300">
            Interview Categories
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            Choose Your
            <span className="block text-cyan-400">
              Dream Career
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            Practice interviews designed for real companies and receive
            AI-powered evaluation after every session.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {categories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.05,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -8,
                }}
                className="group rounded-3xl border border-slate-800 bg-white/5 backdrop-blur-xl transition duration-300 hover:border-cyan-500 hover:bg-slate-900"
              >
                <div className="p-8">

                  <div
                    className={`flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-r ${category.color}`}
                  >
                    <Icon className="h-10 w-10 text-white" />
                  </div>

                  <h3 className="mt-8 text-2xl font-bold text-white">
                    {category.title}
                  </h3>

                  <div className="mt-6 flex items-center justify-between">

                    <span className="rounded-full bg-cyan-500/20 px-4 py-1 text-sm font-medium text-cyan-300">
                      {category.difficulty}
                    </span>

                    <div className="flex items-center gap-2 text-slate-400">
                      <ClockIcon className="h-5 w-5" />
                      {category.duration}
                    </div>

                  </div>

                  <div className="mt-8 flex flex-wrap gap-2">

                    {category.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg bg-slate-800 px-3 py-2 text-sm text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}

                  </div>

                  <div className="mt-8 flex items-center gap-2 text-yellow-400">
                    <StarIcon className="h-5 w-5 fill-yellow-400" />
                    <StarIcon className="h-5 w-5 fill-yellow-400" />
                    <StarIcon className="h-5 w-5 fill-yellow-400" />
                    <StarIcon className="h-5 w-5 fill-yellow-400" />
                    <StarIcon className="h-5 w-5 fill-yellow-400" />
                    <span className="ml-2 text-slate-400">
                      Popular
                    </span>
                  </div>

                  <Link
                    to={`/interview/setup/${category.id}`}
                    className="mt-8 flex items-center justify-center gap-3 rounded-xl bg-cyan-500 px-6 py-4 text-lg font-semibold text-white transition hover:bg-cyan-400"
                  >
                    Start Interview

                    <ArrowRightIcon className="h-5 w-5" />
                  </Link>

                </div>
              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}// See chat for full generated InterviewCategories.jsx

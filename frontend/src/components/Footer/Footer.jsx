import { Link } from "react-router-dom";
import {
  CpuChipIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";

import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaYoutube,
  FaInstagram,
} from "react-icons/fa";

const quickLinks = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "Dashboard",
    path: "/dashboard",
  },
  {
    name: "Mock Interview",
    path: "/interview/setup",
  },
  {
    name: "Reports",
    path: "/reports",
  },
  {
    name: "Pricing",
    path: "/pricing",
  },
];

const resources = [
  {
    name: "Interview Questions",
    path: "/questions",
  },
  {
    name: "Resume Analyzer",
    path: "/resume-analyzer",
  },
  {
    name: "Career Roadmap",
    path: "/roadmap",
  },
  {
    name: "Coding Practice",
    path: "/practice",
  },
  {
    name: "Support",
    path: "/support",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-slate-800 bg-slate-950">

      {/* Background Glow */}

      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-[140px]" />

      <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-blue-500/10 blur-[150px]" />

      <div className="mx-auto max-w-7xl px-6 py-20">

        <div className="grid gap-12 lg:grid-cols-4">

          {/* Company */}

          <div>

            <Link
              to="/"
              className="flex items-center gap-3"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-500">
                <CpuChipIcon className="h-8 w-8 text-white" />
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white">
                  AI Interview
                </h2>

                <p className="text-sm text-slate-400">
                  Mock Interview Platform
                </p>
              </div>

            </Link>

            <p className="mt-6 leading-8 text-slate-400">
              Practice real interview questions, improve your confidence,
              receive AI-powered feedback, and prepare for your dream job with
              a complete interview experience.
            </p>

            <div className="mt-8 flex gap-4">

              <a
                href="#"
                className="rounded-xl bg-slate-800 p-3 text-slate-300 transition hover:bg-cyan-500 hover:text-white"
              >
                <FaGithub size={20} />
              </a>

              <a
                href="#"
                className="rounded-xl bg-slate-800 p-3 text-slate-300 transition hover:bg-cyan-500 hover:text-white"
              >
                <FaLinkedin size={20} />
              </a>

              <a
                href="#"
                className="rounded-xl bg-slate-800 p-3 text-slate-300 transition hover:bg-cyan-500 hover:text-white"
              >
                <FaTwitter size={20} />
              </a>

              <a
                href="#"
                className="rounded-xl bg-slate-800 p-3 text-slate-300 transition hover:bg-cyan-500 hover:text-white"
              >
                <FaYoutube size={20} />
              </a>

              <a
                href="#"
                className="rounded-xl bg-slate-800 p-3 text-slate-300 transition hover:bg-cyan-500 hover:text-white"
              >
                <FaInstagram size={20} />
              </a>

            </div>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="mb-6 text-xl font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-4">

              {quickLinks.map((item) => (
                <li key={item.path}>

                  <Link
                    to={item.path}
                    className="text-slate-400 transition hover:pl-2 hover:text-cyan-400"
                  >
                    {item.name}
                  </Link>

                </li>
              ))}

            </ul>

          </div>

          {/* Resources */}

          <div>

            <h3 className="mb-6 text-xl font-semibold text-white">
              Resources
            </h3>

            <ul className="space-y-4">

              {resources.map((item) => (
                <li key={item.path}>

                  <Link
                    to={item.path}
                    className="text-slate-400 transition hover:pl-2 hover:text-cyan-400"
                  >
                    {item.name}
                  </Link>

                </li>
              ))}

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="mb-6 text-xl font-semibold text-white">
              Contact Us
            </h3>

            <div className="space-y-6">

              <div className="flex items-start gap-4">

                <EnvelopeIcon className="mt-1 h-6 w-6 text-cyan-400" />

                <div>

                  <h4 className="font-medium text-white">
                    Email
                  </h4>

                  <p className="text-slate-400">
                    support@aiinterview.com
                  </p>

                </div>

              </div>

              <div className="flex items-start gap-4">

                <PhoneIcon className="mt-1 h-6 w-6 text-cyan-400" />

                <div>

                  <h4 className="font-medium text-white">
                    Phone
                  </h4>

                  <p className="text-slate-400">
                    +91 98765 43210
                  </p>

                </div>

              </div>

              <div className="flex items-start gap-4">

                <MapPinIcon className="mt-1 h-6 w-6 text-cyan-400" />

                <div>

                  <h4 className="font-medium text-white">
                    Address
                  </h4>

                  <p className="text-slate-400">
                    Lucknow, Uttar Pradesh, India
                  </p>

                </div>

              </div>

            </div>

            {/* Newsletter */}

            <div className="mt-10">

              <h4 className="mb-4 text-lg font-semibold text-white">
                Newsletter
              </h4>

              <form className="space-y-4">

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-cyan-500"
                />

                <button
                  type="submit"
                  className="w-full rounded-xl bg-cyan-500 py-3 font-semibold text-white transition hover:bg-cyan-400"
                >
                  Subscribe
                </button>

              </form>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-center md:flex-row">

          <p className="text-slate-500">
            © {new Date().getFullYear()} AI Interview Platform. All Rights Reserved.
          </p>

          <div className="flex gap-6">

            <Link
              to="/privacy"
              className="text-slate-500 transition hover:text-cyan-400"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="text-slate-500 transition hover:text-cyan-400"
            >
              Terms of Service
            </Link>

            <Link
              to="/cookies"
              className="text-slate-500 transition hover:text-cyan-400"
            >
              Cookies
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}// See chat for full generated Footer.jsx

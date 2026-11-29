import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Bars3Icon,
  XMarkIcon,
  CpuChipIcon,
} from "@heroicons/react/24/outline";

const menuItems = [
  {
    name: "Home",
    id: "home",
  },
  {
    name: "Features",
    id: "features",
  },
  {
    name: "How It Works",
    id: "how-it-works",
  },
  {
    name: "History",
    id: "history",
  },
  {
    name: "Contact",
    id: "contact",
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  // ==========================================================
  // SCROLL TO SECTION
  // ==========================================================

  const scrollToSection = (id) => {
    setOpen(false);

    // If already on home page
    if (window.location.pathname === "/") {
      const element = document.getElementById(id);

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }

      // Update URL hash
      window.history.replaceState(
        null,
        "",
        id === "home" ? "/" : `/#${id}`
      );

      return;
    }

    // If coming from another page
    navigate(`/#${id}`);

    // Wait for Home page to render
    setTimeout(() => {
      const element = document.getElementById(id);

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }, 300);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800">

      <div className="max-w-7xl mx-auto px-6">

        <div className="h-20 flex items-center justify-between">

          {/* ==================================================
              LOGO
          ================================================== */}

          <button
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-3 group"
          >

            <div className="w-12 h-12 rounded-xl bg-cyan-500 flex items-center justify-center group-hover:rotate-12 transition duration-300">

              <CpuChipIcon className="w-7 h-7 text-white" />

            </div>

            <div className="text-left">

              <h1 className="text-xl font-bold text-white">
                AI Interview
              </h1>

              <p className="text-xs text-slate-400">
                Mock Interview Platform
              </p>

            </div>

          </button>

          {/* ==================================================
              DESKTOP MENU
          ================================================== */}

          <nav className="hidden lg:flex items-center gap-8">

            {menuItems.map((item) => (

              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="
                  text-slate-300
                  hover:text-cyan-400
                  transition
                  duration-300
                  font-medium
                "
              >
                {item.name}
              </button>

            ))}

          </nav>

          {/* ==================================================
              RIGHT BUTTONS
          ================================================== */}

          <div className="hidden lg:flex items-center gap-4">

            <Link
              to="/login"
              className="
                px-5
                py-2
                rounded-lg
                border
                border-cyan-500
                text-cyan-400
                hover:bg-cyan-500
                hover:text-white
                transition
              "
            >
              Login
            </Link>

            <Link
              to="/register"
              className="
                px-5
                py-2
                rounded-lg
                bg-cyan-500
                hover:bg-cyan-400
                transition
                text-white
                font-semibold
              "
            >
              Register
            </Link>

          </div>

          {/* ==================================================
              MOBILE BUTTON
          ================================================== */}

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-white"
            aria-label="Toggle menu"
          >

            {open ? (
              <XMarkIcon className="w-8 h-8" />
            ) : (
              <Bars3Icon className="w-8 h-8" />
            )}

          </button>

        </div>

      </div>

      {/* ======================================================
          MOBILE MENU
      ====================================================== */}

      <div
        className={`
          lg:hidden
          overflow-hidden
          transition-all
          duration-300
          ${open ? "max-h-[600px]" : "max-h-0"}
        `}
      >

        <div className="bg-slate-900 border-t border-slate-800">

          <nav className="flex flex-col p-6 gap-3">

            {menuItems.map((item) => (

              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="
                  text-left
                  rounded-lg
                  px-4
                  py-3
                  text-slate-300
                  hover:bg-slate-800
                  hover:text-cyan-400
                  transition
                "
              >
                {item.name}
              </button>

            ))}

            <hr className="border-slate-700 my-2" />

            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="
                border
                border-cyan-500
                rounded-lg
                py-3
                text-center
                text-cyan-400
                hover:bg-cyan-500
                hover:text-white
                transition
              "
            >
              Login
            </Link>

            <Link
              to="/register"
              onClick={() => setOpen(false)}
              className="
                bg-cyan-500
                rounded-lg
                py-3
                text-center
                text-white
                font-semibold
                hover:bg-cyan-400
                transition
              "
            >
              Create Account
            </Link>

          </nav>

        </div>

      </div>

    </header>
  );
}
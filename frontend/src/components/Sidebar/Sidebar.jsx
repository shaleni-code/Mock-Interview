import {
    FaHome,
    FaVideo,
    FaChartBar,
    FaFileAlt,
    FaUser,
    FaCog,
    FaSignOutAlt,
    FaHistory,
} from "react-icons/fa";

import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

/* ============================================================
   SIDEBAR MENU
============================================================ */

const menuItems = [
    {
        name: "Dashboard",
        path: "/dashboard",
        icon: <FaHome />,
    },
    {
        name: "Start Interview",
        path: "/interview-setup",
        icon: <FaVideo />,
    },
    {
        name: "Results",
        path: "/interview/result",
        icon: <FaChartBar />,
    },
    {
        name: "Analytics",
        path: "/analytics",
        icon: <FaChartBar />,
    },
    {
        name: "Reports",
        path: "/reports",
        icon: <FaFileAlt />,
    },
    {
        name: "History",
        path: "/history",
        icon: <FaHistory />,
    },
    {
        name: "Profile",
        path: "/profile",
        icon: <FaUser />,
    },
    {
        name: "Settings",
        path: "/settings",
        icon: <FaCog />,
    },
];

/* ============================================================
   SIDEBAR
============================================================ */

export default function Sidebar() {
    const { logout } = useAuth();
    const navigate = useNavigate();

    /* ============================================================
       LOGOUT
    ============================================================ */

    const handleLogout = () => {
        try {
            logout();

            // Redirect to login after logout
            navigate("/login", {
                replace: true,
            });
        } catch (error) {
            console.error("Logout error:", error);
        }
    };

    return (
        <aside
            className="
                hidden
                lg:flex
                w-72
                flex-shrink-0
                flex-col
                min-h-screen
                h-screen
                sticky
                top-0
                bg-slate-900
                border-r
                border-slate-800
            "
        >
            {/* ==================================================
                LOGO
            ================================================== */}

            <div
                className="
                    px-7
                    py-8
                    border-b
                    border-slate-800
                "
            >
                <div className="flex items-center gap-3">

                    <div
                        className="
                            flex
                            h-11
                            w-11
                            items-center
                            justify-center
                            rounded-xl
                            bg-cyan-500
                            text-white
                            text-xl
                        "
                    >
                        <FaVideo />
                    </div>

                    <div>
                        <h1
                            className="
                                text-xl
                                font-bold
                                text-white
                            "
                        >
                            AI Interview
                        </h1>

                        <p
                            className="
                                mt-1
                                text-xs
                                text-slate-500
                            "
                        >
                            Intelligent Interview Coach
                        </p>
                    </div>

                </div>
            </div>

            {/* ==================================================
                NAVIGATION
            ================================================== */}

            <nav
                className="
                    flex-1
                    overflow-y-auto
                    px-4
                    py-6
                    space-y-2
                "
            >
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `
                            group
                            flex
                            items-center
                            gap-4
                            px-5
                            py-3.5
                            rounded-xl
                            border
                            transition-all
                            duration-200
                            ${
                                isActive
                                    ? `
                                        bg-cyan-500/10
                                        text-cyan-400
                                        border-cyan-500/20
                                        shadow-lg
                                        shadow-cyan-500/5
                                      `
                                    : `
                                        border-transparent
                                        text-slate-400
                                        hover:bg-slate-800
                                        hover:text-white
                                      `
                            }
                            `
                        }
                    >
                        {/* Icon */}

                        <span
                            className="
                                flex
                                w-6
                                items-center
                                justify-center
                                text-lg
                                transition-transform
                                duration-200
                                group-hover:scale-110
                            "
                        >
                            {item.icon}
                        </span>

                        {/* Name */}

                        <span className="font-medium">
                            {item.name}
                        </span>
                    </NavLink>
                ))}
            </nav>

            {/* ==================================================
                LOGOUT
            ================================================== */}

            <div
                className="
                    p-4
                    border-t
                    border-slate-800
                "
            >
                <button
                    type="button"
                    onClick={handleLogout}
                    className="
                        w-full
                        flex
                        items-center
                        gap-4
                        px-5
                        py-3.5
                        rounded-xl
                        text-slate-400
                        hover:text-red-400
                        hover:bg-red-500/10
                        transition-all
                        duration-200
                    "
                >
                    <FaSignOutAlt />

                    <span className="font-medium">
                        Logout
                    </span>
                </button>
            </div>
        </aside>
    );
}
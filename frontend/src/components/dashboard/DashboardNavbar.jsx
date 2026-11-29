import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    FaBars,
    FaBell,
    FaChevronDown,
    FaUser,
    FaSignOutAlt,
    FaCog,
    FaTimes,
} from "react-icons/fa";

import { useAuth } from "../../context/AuthContext";

export default function DashboardNavbar({ onMenuClick }) {

    const navigate = useNavigate();
    const { logout, user } = useAuth();

    const [profileOpen, setProfileOpen] = useState(false);
    const [notificationOpen, setNotificationOpen] = useState(false);

    // ============================================================
    // USER DATA
    // ============================================================

    const fullname =
        user?.fullname ||
        user?.name ||
        "User";

    const email =
        user?.email ||
        "";

    const firstLetter =
        fullname.charAt(0).toUpperCase();


    // ============================================================
    // CLOSE MENUS
    // ============================================================

    const closeMenus = () => {
        setProfileOpen(false);
        setNotificationOpen(false);
    };


    // ============================================================
    // LOGOUT
    // ============================================================

    const handleLogout = () => {

        closeMenus();

        logout();

        navigate("/login", {
            replace: true,
        });
    };


    // ============================================================
    // PROFILE
    // ============================================================

    const handleProfile = () => {

        closeMenus();

        navigate("/profile");
    };


    // ============================================================
    // SETTINGS
    // ============================================================

    const handleSettings = () => {

        closeMenus();

        navigate("/settings");
    };


    // ============================================================
    // PROFILE TOGGLE
    // ============================================================

    const toggleProfile = () => {

        setProfileOpen((previous) => !previous);

        setNotificationOpen(false);
    };


    // ============================================================
    // NOTIFICATION TOGGLE
    // ============================================================

    const toggleNotifications = () => {

        setNotificationOpen((previous) => !previous);

        setProfileOpen(false);
    };


    // ============================================================
    // RENDER
    // ============================================================

    return (

        <header
            className="
                sticky
                top-0
                z-50
                h-20
                w-full
                border-b
                border-slate-800
                bg-slate-950
                backdrop-blur-xl
            "
        >

            <div
                className="
                    flex
                    h-full
                    items-center
                    justify-between
                    px-4
                    sm:px-6
                    lg:px-8
                "
            >

                {/* ==================================================
                    LEFT SIDE
                ================================================== */}

                <div className="flex items-center gap-4">

                    {/* Mobile Sidebar Button */}

                    <button
                        type="button"
                        onClick={onMenuClick}
                        className="
                            flex
                            h-10
                            w-10
                            items-center
                            justify-center
                            rounded-xl
                            text-slate-300
                            transition
                            hover:bg-slate-800
                            hover:text-white
                            lg:hidden
                        "
                        aria-label="Open dashboard menu"
                    >

                        <FaBars className="text-lg" />

                    </button>


                    {/* Dashboard Logo / Title */}

                    <div>

                        <h1
                            className="
                                text-lg
                                font-bold
                                text-white
                                sm:text-xl
                            "
                        >
                            AI Interview
                        </h1>

                        <p
                            className="
                                hidden
                                text-xs
                                text-slate-500
                                sm:block
                            "
                        >
                            Intelligent Interview Coach
                        </p>

                    </div>

                </div>


                {/* ==================================================
                    RIGHT SIDE
                ================================================== */}

                <div
                    className="
                        flex
                        items-center
                        gap-2
                        sm:gap-3
                    "
                >

                    {/* ==================================================
                        NOTIFICATION
                    ================================================== */}

                    <div className="relative">

                        <button
                            type="button"
                            onClick={toggleNotifications}
                            className="
                                relative
                                flex
                                h-10
                                w-10
                                items-center
                                justify-center
                                rounded-xl
                                text-slate-400
                                transition
                                hover:bg-slate-800
                                hover:text-white
                            "
                            aria-label="Notifications"
                        >

                            <FaBell className="text-lg" />


                            {/* Notification Indicator */}

                            <span
                                className="
                                    absolute
                                    right-2
                                    top-2
                                    h-2
                                    w-2
                                    rounded-full
                                    bg-cyan-400
                                "
                            />

                        </button>


                        {/* Notification Dropdown */}

                        {notificationOpen && (

                            <div
                                className="
                                    absolute
                                    right-0
                                    mt-3
                                    w-72
                                    overflow-hidden
                                    rounded-2xl
                                    border
                                    border-slate-800
                                    bg-slate-900
                                    shadow-2xl
                                "
                            >

                                <div
                                    className="
                                        flex
                                        items-center
                                        justify-between
                                        border-b
                                        border-slate-800
                                        px-5
                                        py-4
                                    "
                                >

                                    <h3
                                        className="
                                            font-semibold
                                            text-white
                                        "
                                    >
                                        Notifications
                                    </h3>


                                    <button
                                        type="button"
                                        onClick={() =>
                                            setNotificationOpen(false)
                                        }
                                        className="
                                            text-slate-500
                                            transition
                                            hover:text-white
                                        "
                                        aria-label="Close notifications"
                                    >

                                        <FaTimes />

                                    </button>

                                </div>


                                <div className="p-5">

                                    <p
                                        className="
                                            text-sm
                                            text-slate-400
                                        "
                                    >
                                        No new notifications.
                                    </p>

                                </div>

                            </div>

                        )}

                    </div>


                    {/* ==================================================
                        PROFILE
                    ================================================== */}

                    <div className="relative">

                        <button
                            type="button"
                            onClick={toggleProfile}
                            className="
                                flex
                                items-center
                                gap-2
                                rounded-xl
                                px-2
                                py-2
                                transition
                                hover:bg-slate-800
                                sm:gap-3
                            "
                            aria-label="Open profile menu"
                        >

                            {/* Avatar */}

                            <div
                                className="
                                    flex
                                    h-10
                                    w-10
                                    items-center
                                    justify-center
                                    rounded-full
                                    bg-gradient-to-br
                                    from-cyan-400
                                    to-blue-600
                                    text-sm
                                    font-bold
                                    text-white
                                "
                            >
                                {firstLetter}
                            </div>


                            {/* User Information */}

                            <div
                                className="
                                    hidden
                                    text-left
                                    md:block
                                "
                            >

                                <p
                                    className="
                                        max-w-[140px]
                                        truncate
                                        text-sm
                                        font-semibold
                                        text-white
                                    "
                                >
                                    {fullname}
                                </p>


                                <p
                                    className="
                                        max-w-[140px]
                                        truncate
                                        text-xs
                                        text-slate-500
                                    "
                                >
                                    {email}
                                </p>

                            </div>


                            {/* Arrow */}

                            <FaChevronDown
                                className={`
                                    hidden
                                    text-xs
                                    text-slate-500
                                    transition
                                    sm:block
                                    ${
                                        profileOpen
                                            ? "rotate-180"
                                            : ""
                                    }
                                `}
                            />

                        </button>


                        {/* ==================================================
                            PROFILE DROPDOWN
                        ================================================== */}

                        {profileOpen && (

                            <div
                                className="
                                    absolute
                                    right-0
                                    mt-3
                                    w-64
                                    overflow-hidden
                                    rounded-2xl
                                    border
                                    border-slate-800
                                    bg-slate-900
                                    shadow-2xl
                                "
                            >

                                {/* User Header */}

                                <div
                                    className="
                                        border-b
                                        border-slate-800
                                        px-5
                                        py-4
                                    "
                                >

                                    <div
                                        className="
                                            flex
                                            items-center
                                            gap-3
                                        "
                                    >

                                        <div
                                            className="
                                                flex
                                                h-11
                                                w-11
                                                flex-shrink-0
                                                items-center
                                                justify-center
                                                rounded-full
                                                bg-gradient-to-br
                                                from-cyan-400
                                                to-blue-600
                                                font-bold
                                                text-white
                                            "
                                        >
                                            {firstLetter}
                                        </div>


                                        <div className="min-w-0">

                                            <p
                                                className="
                                                    truncate
                                                    font-semibold
                                                    text-white
                                                "
                                            >
                                                {fullname}
                                            </p>


                                            <p
                                                className="
                                                    truncate
                                                    text-xs
                                                    text-slate-500
                                                "
                                            >
                                                {email}
                                            </p>

                                        </div>

                                    </div>

                                </div>


                                {/* Profile Menu */}

                                <div className="p-2">

                                    {/* Profile */}

                                    <button
                                        type="button"
                                        onClick={handleProfile}
                                        className="
                                            flex
                                            w-full
                                            items-center
                                            gap-3
                                            rounded-xl
                                            px-4
                                            py-3
                                            text-sm
                                            text-slate-300
                                            transition
                                            hover:bg-slate-800
                                            hover:text-white
                                        "
                                    >

                                        <FaUser />

                                        <span>
                                            Profile
                                        </span>

                                    </button>


                                    {/* Settings */}

                                    <button
                                        type="button"
                                        onClick={handleSettings}
                                        className="
                                            flex
                                            w-full
                                            items-center
                                            gap-3
                                            rounded-xl
                                            px-4
                                            py-3
                                            text-sm
                                            text-slate-300
                                            transition
                                            hover:bg-slate-800
                                            hover:text-white
                                        "
                                    >

                                        <FaCog />

                                        <span>
                                            Settings
                                        </span>

                                    </button>


                                    {/* Divider */}

                                    <div
                                        className="
                                            my-2
                                            border-t
                                            border-slate-800
                                        "
                                    />


                                    {/* Logout */}

                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="
                                            flex
                                            w-full
                                            items-center
                                            gap-3
                                            rounded-xl
                                            px-4
                                            py-3
                                            text-sm
                                            text-red-400
                                            transition
                                            hover:bg-red-500/10
                                        "
                                    >

                                        <FaSignOutAlt />

                                        <span>
                                            Logout
                                        </span>

                                    </button>

                                </div>

                            </div>

                        )}

                    </div>

                </div>

            </div>

        </header>
    );
}
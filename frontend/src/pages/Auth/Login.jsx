import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

import {
    EyeIcon,
    EyeSlashIcon,
    EnvelopeIcon,
    LockClosedIcon,
} from "@heroicons/react/24/outline";

import { useAuth } from "../../context/AuthContext";
import { loginUser } from "../../services/authService";

export default function Login() {

    const navigate = useNavigate();

    const { login } = useAuth();

    // ==========================================================
    // FORM STATE
    // ==========================================================

    const [formData, setFormData] = useState({
        email: "",
        password: "",
        remember: false,
    });

    const [showPassword, setShowPassword] = useState(false);

    const [loading, setLoading] = useState(false);

    // ==========================================================
    // HANDLE INPUT
    // ==========================================================

    const handleChange = (e) => {

        const {
            name,
            value,
            checked,
            type,
        } = e.target;

        setFormData((prev) => ({
            ...prev,

            [name]:
                type === "checkbox"
                    ? checked
                    : value,
        }));
    };

    // ==========================================================
    // LOGIN
    // ==========================================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        // ------------------------------------------------------
        // VALIDATION
        // ------------------------------------------------------

        const email =
            formData.email.trim();

        const password =
            formData.password.trim();

        if (!email) {

            toast.error(
                "Email is required."
            );

            return;
        }

        if (!password) {

            toast.error(
                "Password is required."
            );

            return;
        }
try {

    setLoading(true);

    console.log("Logging in...");

    const response = await loginUser({
        email,
        password,
    });

    console.log(
        "LOGIN RESPONSE:",
        response
    );

    // ======================================================
    // CHECK BACKEND RESPONSE
    // ======================================================

    if (!response) {

        throw new Error(
            "No response received from server."
        );
    }

    if (!response.success) {

        throw new Error(
            response.message ||
            "Invalid email or password."
        );
    }

    // ======================================================
    // TOKEN
    // ======================================================

    const token =
        response.token ||
        response.access_token;

    if (!token) {

        console.error(
            "TOKEN NOT FOUND:",
            response
        );

        throw new Error(
            "Login successful but authentication token was not returned."
        );
    }

    // ======================================================
    // USER
    // ======================================================

    const user =
        response.user || null;

    // ======================================================
    // SAVE TOKEN
    // ======================================================

    localStorage.setItem(
        "token",
        token
    );

    // Remove old token names
    localStorage.removeItem(
        "access_token"
    );

    localStorage.removeItem(
        "authToken"
    );

    // ======================================================
    // SAVE USER
    // ======================================================

    if (user) {

        localStorage.setItem(
            "user",
            JSON.stringify(user)
        );
    }

    // ======================================================
    // AUTH CONTEXT
    // ======================================================

    login(
        user,
        token
    );

    console.log(
        "LOGIN SUCCESS"
    );

    console.log(
        "USER:",
        user
    );

    console.log(
        "TOKEN SAVED:",
        Boolean(
            localStorage.getItem("token")
        )
    );

    toast.success(
        response.message ||
        "Login successful!"
    );

    // ======================================================
    // DASHBOARD
    // ======================================================

    navigate(
        "/dashboard",
        {
            replace: true,
        }
    );

} catch (error) {

    console.error(
        "LOGIN ERROR:",
        error
    );

    toast.error(
        error?.message ||
        "Login failed."
    );

} finally {

    setLoading(false);
}
    };

    // ==========================================================
    // UI
    // ==========================================================

    return (

        <div className="
            min-h-screen
            bg-slate-950
            flex
            items-center
            justify-center
            px-6
            relative
            overflow-hidden
        ">

            {/* ==================================================
                BACKGROUND
            ================================================== */}

            <div className="
                absolute
                inset-0
                -z-10
            ">

                <div className="
                    absolute
                    left-0
                    top-0
                    h-96
                    w-96
                    rounded-full
                    bg-cyan-500/20
                    blur-[160px]
                " />

                <div className="
                    absolute
                    right-0
                    bottom-0
                    h-96
                    w-96
                    rounded-full
                    bg-indigo-600/20
                    blur-[180px]
                " />

                <div className="
                    absolute
                    inset-0
                    bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)]
                    bg-[size:40px_40px]
                " />

            </div>


            {/* ==================================================
                LOGIN CARD
            ================================================== */}

            <motion.div

                initial={{
                    opacity: 0,
                    y: 35,
                }}

                animate={{
                    opacity: 1,
                    y: 0,
                }}

                transition={{
                    duration: 0.5,
                }}

                className="
                    w-full
                    max-w-md
                    rounded-3xl
                    border
                    border-slate-800
                    bg-slate-900/70
                    backdrop-blur-xl
                    p-8
                    shadow-2xl
                "
            >

                {/* ==================================================
                    HEADER
                ================================================== */}

                <div className="text-center">

                    <div className="
                        mx-auto
                        mb-6
                        flex
                        h-20
                        w-20
                        items-center
                        justify-center
                        rounded-full
                        bg-cyan-500/20
                    ">

                        <LockClosedIcon
                            className="
                                h-10
                                w-10
                                text-cyan-400
                            "
                        />

                    </div>

                    <h1 className="
                        text-4xl
                        font-bold
                        text-white
                    ">
                        Welcome Back
                    </h1>

                    <p className="
                        mt-3
                        text-slate-400
                    ">
                        Login to continue your AI Interview journey
                    </p>

                </div>


                {/* ==================================================
                    FORM
                ================================================== */}

                <form
                    onSubmit={handleSubmit}
                    className="
                        mt-8
                        space-y-6
                    "
                >

                    {/* ==================================================
                        EMAIL
                    ================================================== */}

                    <div>

                        <label className="
                            mb-2
                            block
                            text-sm
                            font-medium
                            text-slate-300
                        ">
                            Email Address
                        </label>

                        <div className="relative">

                            <EnvelopeIcon
                                className="
                                    absolute
                                    left-4
                                    top-4
                                    h-5
                                    w-5
                                    text-slate-400
                                "
                            />

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter email"
                                value={formData.email}
                                onChange={handleChange}
                                autoComplete="email"
                                disabled={loading}
                                className="
                                    w-full
                                    rounded-xl
                                    border
                                    border-slate-700
                                    bg-slate-800
                                    py-3
                                    pl-12
                                    pr-4
                                    text-white
                                    outline-none
                                    transition
                                    focus:border-cyan-500
                                    disabled:cursor-not-allowed
                                    disabled:opacity-60
                                "
                            />

                        </div>

                    </div>


                    {/* ==================================================
                        PASSWORD
                    ================================================== */}

                    <div>

                        <label className="
                            mb-2
                            block
                            text-sm
                            font-medium
                            text-slate-300
                        ">
                            Password
                        </label>

                        <div className="relative">

                            <LockClosedIcon
                                className="
                                    absolute
                                    left-4
                                    top-4
                                    h-5
                                    w-5
                                    text-slate-400
                                "
                            />

                            <input
                                type={
                                    showPassword
                                        ? "text"
                                        : "password"
                                }
                                name="password"
                                placeholder="Enter password"
                                value={formData.password}
                                onChange={handleChange}
                                autoComplete="current-password"
                                disabled={loading}
                                className="
                                    w-full
                                    rounded-xl
                                    border
                                    border-slate-700
                                    bg-slate-800
                                    py-3
                                    pl-12
                                    pr-12
                                    text-white
                                    outline-none
                                    transition
                                    focus:border-cyan-500
                                    disabled:cursor-not-allowed
                                    disabled:opacity-60
                                "
                            />

                            <button
                                type="button"
                                onClick={() =>
                                    setShowPassword(
                                        (prev) => !prev
                                    )
                                }
                                disabled={loading}
                                className="
                                    absolute
                                    right-4
                                    top-3
                                    text-slate-400
                                    hover:text-white
                                "
                            >

                                {showPassword ? (

                                    <EyeSlashIcon
                                        className="
                                            h-6
                                            w-6
                                        "
                                    />

                                ) : (

                                    <EyeIcon
                                        className="
                                            h-6
                                            w-6
                                        "
                                    />

                                )}

                            </button>

                        </div>

                    </div>


                    {/* ==================================================
                        REMEMBER / FORGOT
                    ================================================== */}

                    <div className="
                        flex
                        items-center
                        justify-between
                    ">

                        <label className="
                            flex
                            items-center
                            gap-2
                            text-sm
                            text-slate-400
                        ">

                            <input
                                type="checkbox"
                                name="remember"
                                checked={
                                    formData.remember
                                }
                                onChange={handleChange}
                                disabled={loading}
                                className="
                                    rounded
                                    border-slate-600
                                    bg-slate-800
                                "
                            />

                            Remember Me

                        </label>

                        <Link
                            to="/forgot-password"
                            className="
                                text-sm
                                text-cyan-400
                                hover:text-cyan-300
                            "
                        >
                            Forgot Password?
                        </Link>

                    </div>


                    {/* ==================================================
                        LOGIN BUTTON
                    ================================================== */}

                    <button
                        type="submit"
                        disabled={loading}
                        className="
                            w-full
                            rounded-xl
                            bg-cyan-500
                            py-3
                            text-lg
                            font-semibold
                            text-white
                            transition
                            hover:bg-cyan-400
                            disabled:cursor-not-allowed
                            disabled:opacity-60
                        "
                    >

                        {loading
                            ? "Logging in..."
                            : "Login"
                        }

                    </button>

                </form>


                {/* ==================================================
                    DIVIDER
                ================================================== */}

                <div className="
                    my-8
                    flex
                    items-center
                ">

                    <div className="
                        h-px
                        flex-1
                        bg-slate-700
                    " />

                    <span className="
                        mx-4
                        text-sm
                        text-slate-500
                    ">
                        OR
                    </span>

                    <div className="
                        h-px
                        flex-1
                        bg-slate-700
                    " />

                </div>


                {/* ==================================================
                    GOOGLE
                ================================================== */}

                <button
                    type="button"
                    disabled={loading}
                    onClick={() =>
                        toast("Google login is not configured yet.")
                    }
                    className="
                        w-full
                        rounded-xl
                        border
                        border-slate-700
                        py-3
                        text-white
                        transition
                        hover:bg-slate-800
                        disabled:cursor-not-allowed
                        disabled:opacity-60
                    "
                >
                    Continue with Google
                </button>


                {/* ==================================================
                    REGISTER / CANCEL
                ================================================== */}

                <p className="
                    mt-8
                    text-center
                    text-slate-400
                ">

                    Don't have an account?

                    <Link
                        to="/register"
                        className="
                            ml-2
                            font-semibold
                            text-cyan-400
                            hover:text-cyan-300
                        "
                    >
                        Register
                    </Link>

                    <span className="mx-2 text-slate-600">
                        |
                    </span>

                    <Link
                        to="/"
                        className="
                            font-semibold
                            text-cyan-400
                            hover:text-cyan-300
                        "
                    >
                        Cancel
                    </Link>

                </p>

            </motion.div>

        </div>
    );
}
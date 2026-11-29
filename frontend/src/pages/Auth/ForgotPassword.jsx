import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  EnvelopeIcon,
  LockClosedIcon,
  EyeIcon,
  EyeSlashIcon,
  KeyIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";

export default function ForgotPassword() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const sendOTP = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error("Please enter your email.");
      return;
    }

    toast.success("OTP sent successfully.");
    setStep(2);
  };

  const verifyOTP = (e) => {
    e.preventDefault();

    if (otp.length !== 6) {
      toast.error("Enter a valid 6 digit OTP.");
      return;
    }

    toast.success("OTP Verified");
    setStep(3);
  };

  const resetPassword = (e) => {
    e.preventDefault();

    if (password.length < 6) {
      toast.error("Password must contain at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    toast.success("Password Reset Successfully");
    setStep(4);

    setTimeout(() => {
      navigate("/login");
    }, 2500);
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-6">

      {/* Background */}

      <div className="absolute inset-0 -z-10">

        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-[180px]" />

        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-indigo-500/20 blur-[180px]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:40px_40px]" />

      </div>

      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: .5 }}
        className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900/70 p-8 backdrop-blur-xl"
      >
        <div className="text-center">

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-cyan-500/20">

            <KeyIcon className="h-10 w-10 text-cyan-400" />

          </div>

          <h1 className="mt-5 text-3xl font-bold text-white">
            Forgot Password
          </h1>

          <p className="mt-3 text-slate-400">
            Recover your account securely.
          </p>

        </div>

        {/* STEP 1 */}

        {step === 1 && (
          <form
            onSubmit={sendOTP}
            className="mt-8 space-y-5"
          >
            <div>

              <label className="mb-2 block text-slate-300">
                Email Address
              </label>

              <div className="relative">

                <EnvelopeIcon className="absolute left-4 top-4 h-5 w-5 text-slate-400" />

                <input
                  type="email"
                  placeholder="Enter registered email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 py-3 pl-12 pr-4 text-white outline-none focus:border-cyan-500"
                />

              </div>

            </div>

            <button
              className="w-full rounded-xl bg-cyan-500 py-3 font-semibold text-white hover:bg-cyan-400"
            >
              Send OTP
            </button>

          </form>
        )}

        {/* STEP 2 */}

        {step === 2 && (
          <form
            onSubmit={verifyOTP}
            className="mt-8 space-y-5"
          >
            <label className="block text-slate-300">
              Enter OTP
            </label>

            <input
              type="text"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="123456"
              className="w-full rounded-xl border border-slate-700 bg-slate-800 py-3 text-center text-2xl tracking-[10px] text-white outline-none focus:border-cyan-500"
            />

            <button
              className="w-full rounded-xl bg-cyan-500 py-3 font-semibold text-white hover:bg-cyan-400"
            >
              Verify OTP
            </button>

          </form>
        )}

        {/* STEP 3 */}

        {step === 3 && (
          <form
            onSubmit={resetPassword}
            className="mt-8 space-y-5"
          >
            <div className="relative">

              <LockClosedIcon className="absolute left-4 top-4 h-5 w-5 text-slate-400" />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="New Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-800 py-3 pl-12 pr-12 text-white outline-none focus:border-cyan-500"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-3"
              >
                {showPassword ? (
                  <EyeSlashIcon className="h-6 w-6 text-slate-400" />
                ) : (
                  <EyeIcon className="h-6 w-6 text-slate-400" />
                )}
              </button>

            </div>

            <div className="relative">

              <LockClosedIcon className="absolute left-4 top-4 h-5 w-5 text-slate-400" />

              <input
                type={showConfirm ? "text" : "password"}
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-800 py-3 pl-12 pr-12 text-white outline-none focus:border-cyan-500"
              />

              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-4 top-3"
              >
                {showConfirm ? (
                  <EyeSlashIcon className="h-6 w-6 text-slate-400" />
                ) : (
                  <EyeIcon className="h-6 w-6 text-slate-400" />
                )}
              </button>

            </div>

            <button
              className="w-full rounded-xl bg-cyan-500 py-3 font-semibold text-white hover:bg-cyan-400"
            >
              Reset Password
            </button>

          </form>
        )}

        {/* STEP 4 */}

        {step === 4 && (
          <motion.div
            initial={{ scale: .8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mt-10 text-center"
          >
            <CheckCircleIcon className="mx-auto h-20 w-20 text-green-400" />

            <h2 className="mt-5 text-2xl font-bold text-white">
              Password Updated
            </h2>

            <p className="mt-3 text-slate-400">
              Redirecting to Login...
            </p>

          </motion.div>
        )}

        <div className="mt-8 text-center">

          <Link
            to="/login"
            className="text-cyan-400 hover:text-cyan-300"
          >
            Back to Login
          </Link>

        </div>

      </motion.div>

    </div>
  );
}
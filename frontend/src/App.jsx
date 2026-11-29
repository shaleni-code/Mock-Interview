import { Routes, Route } from "react-router-dom";

/* ============================================================
   PUBLIC PAGES
============================================================ */

import Home from "./pages/Home/Home";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";

/* ============================================================
   DASHBOARD
============================================================ */

import Dashboard from "./pages/Dashboard/Dashboard";

/* ============================================================
   INTERVIEW
============================================================ */

import InterviewSetup from "./pages/Interview/InterviewSetup";
import InterviewSession from "./pages/Interview/InterviewSession";
import InterviewResult from "./pages/Interview/InterviewResult";

/* ============================================================
   DASHBOARD PAGES
============================================================ */

import Analytics from "./pages/Analytics/Analytics";
import Reports from "./pages/Reports/Reports";
import History from "./pages/History/History";
import Profile from "./pages/Profile/Profile";


/* ============================================================
   OTHER
============================================================ */

import NotFound from "./pages/NotFound/NotFound";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";


function App() {

    return (

        <Routes>

            {/* ==================================================
                PUBLIC ROUTES
            ================================================== */}

            <Route
                path="/"
                element={<Home />}
            />

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/register"
                element={<Register />}
            />


            {/* ==================================================
                DASHBOARD
            ================================================== */}

            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                }
            />


            {/* ==================================================
                INTERVIEW
            ================================================== */}

            <Route
                path="/interview-setup"
                element={
                    <ProtectedRoute>
                        <InterviewSetup />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/interview/session"
                element={
                    <ProtectedRoute>
                        <InterviewSession />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/interview/result"
                element={
                    <ProtectedRoute>
                        <InterviewResult />
                    </ProtectedRoute>
                }
            />


            {/* ==================================================
                ANALYTICS
            ================================================== */}

            <Route
                path="/analytics"
                element={
                    <ProtectedRoute>
                        <Analytics />
                    </ProtectedRoute>
                }
            />


            {/* ==================================================
                REPORTS
            ================================================== */}

            <Route
                path="/reports"
                element={
                    <ProtectedRoute>
                        <Reports />
                    </ProtectedRoute>
                }
            />


            {/* ==================================================
                HISTORY
            ================================================== */}

            <Route
                path="/history"
                element={
                    <ProtectedRoute>
                        <History />
                    </ProtectedRoute>
                }
            />


            {/* ==================================================
                PROFILE
            ================================================== */}

            <Route
                path="/profile"
                element={
                    <ProtectedRoute>
                        <Profile />
                    </ProtectedRoute>
                }
            />


          

            {/* ==================================================
                404
            ================================================== */}

            <Route
                path="*"
                element={<NotFound />}
            />

        </Routes>

    );
}

export default App;
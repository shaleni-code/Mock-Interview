
import DashboardNavbar from "../components/Dashboard/DashboardNavbar";
import Sidebar from "../components/Sidebar/Sidebar";
import Footer from "../components/Footer/Footer";

export default function DashboardLayout({ children }) {
    return (
        <div className="min-h-screen bg-slate-950 text-white flex">

            {/* ================= SIDEBAR ================= */}

            <Sidebar />

            {/* ================= MAIN CONTENT ================= */}

            <div className="flex-1 min-w-0 flex flex-col">

                {/* Navbar */}

                <DashboardNavbar />

                {/* Page Content */}

                <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">

                    {children}

                </main>

                {/* Footer */}

                <Footer />

            </div>

        </div>
    );
}
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaUserCircle, FaEnvelope, FaUserShield, FaSignOutAlt, FaArrowLeft, FaTachometerAlt } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-slate-50 gap-4">
        <h2 className="text-2xl font-bold text-slate-800">You must be logged in to view profile</h2>
        <Link to="/login" className="text-yellow-600 font-semibold hover:underline">
          Go to Login Page
        </Link>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const hasDashboardAccess = user && [
    "superadmin", "admin", "pastor", "elder", "treasurer", "chorister", 
    "lessonteacher", "ministryleader", "eventcoordinator", "mediateam"
  ].includes(user.role.toLowerCase().replace(/[\s_-]+/g, ""));

  return (
    <>
      <Navbar />
      <section className="min-h-screen py-28 bg-slate-50 relative overflow-hidden flex items-center justify-center">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-md w-full px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-slate-100 p-8 md:p-10 rounded-3xl shadow-xl space-y-8"
          >
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-yellow-50 border-2 border-yellow-500/20 text-yellow-600 mb-6">
                <FaUserCircle size={56} />
              </div>
              <h1 className="text-2xl font-black text-slate-800 tracking-tight leading-tight">
                {user.name}
              </h1>
              <span className="inline-block mt-2 text-xs font-bold uppercase tracking-widest text-yellow-600 bg-yellow-50 px-4 py-1.5 rounded-full border border-yellow-200">
                {user.role}
              </span>
            </div>

            <div className="space-y-4 border-t border-slate-200/60 pt-6 text-sm text-slate-600">
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-slate-400 shrink-0" />
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Email Address</h4>
                  <p className="font-semibold text-slate-700 mt-0.5">{user.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <FaUserShield className="text-slate-400 shrink-0" />
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Role Rank</h4>
                  <p className="font-semibold text-slate-700 mt-0.5">{user.role}</p>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-6 border-t border-slate-200/60">
              {hasDashboardAccess && (
                <Link
                  to="/dashboard"
                  className="w-full bg-slate-900 hover:bg-yellow-500 text-white hover:text-slate-900 py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition shadow-md active:scale-95 flex items-center justify-center gap-2 duration-200"
                >
                  <FaTachometerAlt />
                  Admin Control Panel
                </Link>
              )}

              <button
                onClick={handleLogout}
                className="w-full bg-rose-50 hover:bg-rose-100 text-rose-600 py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition active:scale-95 flex items-center justify-center gap-2 duration-200 cursor-pointer"
              >
                <FaSignOutAlt />
                Log Out Session
              </button>
            </div>
          </motion.div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default Profile;

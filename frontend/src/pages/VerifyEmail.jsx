import { useState } from "react";
import axios from "axios";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaEnvelope, FaLockOpen, FaSpinner, FaArrowLeft, FaCheckCircle } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function VerifyEmail() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const [email, setEmail] = useState(location.state?.email || "");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await axios.post("http://localhost:5000/api/auth/verify-email", {
        email,
        code,
      });

      setSuccess(true);
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Verification failed. Please check the code.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <section className="min-h-screen flex items-center justify-center bg-slate-50 py-28 relative overflow-hidden">
        {/* Decorative Glow */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-md w-full px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-slate-100 p-8 md:p-10 rounded-3xl shadow-xl"
          >
            <div className="text-center mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-yellow-600 bg-yellow-50 px-4 py-2 rounded-full border border-yellow-200">
                Security
              </span>
              <h2 className="text-3xl font-black text-slate-800 mt-6 tracking-tight">
                Verify Email
              </h2>
              <p className="text-slate-500 mt-2 text-sm leading-relaxed">
                Enter the six-digit verification code sent to your registered email address.
              </p>
            </div>

            {success ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto border border-emerald-100 animate-bounce">
                  <FaCheckCircle size={32} />
                </div>
                <h3 className="text-lg font-bold text-slate-800">Email Verified!</h3>
                <p className="text-slate-500 text-xs">Redirecting to login portal...</p>
              </div>
            ) : (
              <form onSubmit={handleVerify} className="space-y-5">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Email Address</label>
                  <div className="relative">
                    <FaEnvelope className="absolute left-4 top-4 text-slate-400" />
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Verification Code</label>
                  <div className="relative">
                    <FaLockOpen className="absolute left-4 top-4 text-slate-400" />
                    <input
                      type="text"
                      required
                      placeholder="Enter 6-digit code"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition text-center tracking-widest font-mono font-bold text-lg"
                    />
                  </div>
                </div>

                {error && (
                  <div className="p-4 rounded-xl bg-rose-50 border border-rose-100 text-rose-700 text-xs font-semibold">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-slate-900 hover:bg-yellow-500 text-white hover:text-slate-900 py-4 rounded-xl font-bold tracking-wide transition shadow active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <FaSpinner className="animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    "Verify Account"
                  )}
                </button>

                <div className="text-center pt-4 border-t border-slate-100 text-xs text-slate-400">
                  <Link to="/login" className="inline-flex items-center gap-1 hover:text-yellow-600 font-semibold transition">
                    <FaArrowLeft size={10} /> Back to Sign In
                  </Link>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default VerifyEmail;
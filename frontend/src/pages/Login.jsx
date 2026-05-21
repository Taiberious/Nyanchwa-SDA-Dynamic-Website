import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import { FaEnvelope, FaLock, FaSpinner, FaSignInAlt } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const userData = await login(email, password);
      if (userData.role === "Super Admin" || userData.role === "Treasurer" || userData.role === "Pastor" || userData.role === "Elder") {
        navigate("/dashboard");
      } else {
        navigate("/");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <section className="min-h-screen flex items-center justify-center bg-slate-50 py-28 relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-md w-full px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-slate-100 p-8 md:p-10 rounded-3xl shadow-xl"
          >
            <div className="text-center mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-yellow-600 bg-yellow-50 px-4 py-2 rounded-full border border-yellow-200">
                Secure Portal
              </span>
              <h2 className="text-3xl font-black text-slate-800 mt-6 tracking-tight">
                Welcome Back
              </h2>
              <p className="text-slate-500 mt-2 text-sm leading-relaxed">
                Log in to access members directories, lessons, and dashboard tools.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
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

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Password</label>
                <div className="relative">
                  <FaLock className="absolute left-4 top-4 text-slate-400" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition"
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
                    Signing In...
                  </>
                ) : (
                  <>
                    <FaSignInAlt size={14} />
                    Sign In
                  </>
                )}
              </button>

              <div className="text-center pt-4 border-t border-slate-100 flex justify-between text-xs text-slate-400">
                <Link to="/register" className="hover:text-yellow-600 font-semibold transition">
                  Create Account
                </Link>
                <a href="#" className="hover:text-yellow-600 transition">
                  Forgot Password?
                </a>
              </div>
            </form>
          </motion.div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default Login;

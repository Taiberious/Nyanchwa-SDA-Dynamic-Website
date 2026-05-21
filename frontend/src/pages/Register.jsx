import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import { FaUser, FaEnvelope, FaLock, FaUserTag, FaSpinner, FaUserPlus } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "Member",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await register(formData);
      if (["Super Admin", "Treasurer", "Pastor", "Elder"].includes(formData.role)) {
        navigate("/dashboard");
      } else {
        navigate("/");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Try using a unique email.");
    } finally {
      setLoading(false);
    }
  };

  const roles = [
    "Super Admin",
    "Pastor",
    "Elder",
    "Deacon",
    "Deaconess",
    "Treasurer",
    "Youth Leader",
    "Chorister",
    "Sabbath School Teacher",
    "Media Team",
    "Member",
    "Visitor",
  ];

  return (
    <>
      <Navbar />
      <section className="min-h-screen flex items-center justify-center bg-slate-50 py-28 relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-md w-full px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-slate-100 p-8 md:p-10 rounded-3xl shadow-xl"
          >
            <div className="text-center mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-yellow-600 bg-yellow-50 px-4 py-2 rounded-full border border-yellow-200">
                Join Us
              </span>
              <h2 className="text-3xl font-black text-slate-800 mt-6 tracking-tight">
                Create Account
              </h2>
              <p className="text-slate-500 mt-2 text-sm leading-relaxed">
                Register as a member or ministry leader to access church portal tools.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Full Name</label>
                <div className="relative">
                  <FaUser className="absolute left-4 top-4 text-slate-400" />
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Email Address</label>
                <div className="relative">
                  <FaEnvelope className="absolute left-4 top-4 text-slate-400" />
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Church Role</label>
                <div className="relative">
                  <FaUserTag className="absolute left-4 top-4 text-slate-400" />
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 bg-white transition"
                  >
                    {roles.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Password</label>
                <div className="relative">
                  <FaLock className="absolute left-4 top-4 text-slate-400" />
                  <input
                    type="password"
                    name="password"
                    required
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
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
                    Registering...
                  </>
                ) : (
                  <>
                    <FaUserPlus size={14} />
                    Register Account
                  </>
                )}
              </button>

              <div className="text-center pt-4 border-t border-slate-100 text-xs text-slate-400">
                Already have an account?{" "}
                <Link to="/login" className="hover:text-yellow-600 font-semibold transition">
                  Sign In
                </Link>
              </div>
            </form>
          </motion.div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default Register;

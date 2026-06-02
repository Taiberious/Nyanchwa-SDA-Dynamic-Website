import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { motion } from "framer-motion";
import { FaUser, FaEnvelope, FaLock, FaUserTag, FaSpinner, FaUserPlus, FaEye, FaEyeSlash } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Register() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "member",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { register, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleGoogleResponse = async (response) => {
    try {
      setLoading(true);
      setError("");
      const resData = await loginWithGoogle(response.credential);
      if (["admin", "pastor", "elder", "chorister", "lesson_teacher", "ministry_leader", "treasurer", "event_coordinator", "media_team", "super_admin", "Super Admin", "Pastor", "Elder", "Media Team"].includes(resData.user.role)) {
        navigate("/dashboard");
      } else {
        navigate("/");
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Google Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    script.onload = () => {
      if (window.google) {
        window.google.accounts.id.initialize({
          client_id: "572423152395-pob504chpm3bc34053juam12oa49m4nr.apps.googleusercontent.com",
          callback: handleGoogleResponse,
        });
        window.google.accounts.id.renderButton(
          document.getElementById("googleRegisterDiv"),
          { theme: "outline", size: "large", width: "100%" }
        );
      }
    };

    return () => {
      document.body.removeChild(script);
    };
  }, []);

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
      const res = await register(formData);
      alert(res.message || "Registration successful! Please verify your email.");
      navigate("/verify-email", { state: { email: formData.email } });
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Try using a unique email.");
    } finally {
      setLoading(false);
    }
  };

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
                {t("joinUs")}
              </span>
              <h2 className="text-3xl font-black text-slate-800 mt-6 tracking-tight">
                {t("createAccount")}
              </h2>
              <p className="text-slate-500 mt-2 text-sm leading-relaxed">
                {t("registerMessage")}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">{t("fullName")}</label>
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
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">{t("email")}</label>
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
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">{t("password")}</label>
                <div className="relative">
                  <FaLock className="absolute left-4 top-4 text-slate-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    required
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full pl-12 pr-12 py-4 rounded-xl border border-slate-200 outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-4 text-slate-400 hover:text-slate-650 transition cursor-pointer"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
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
                    {t("loading")}
                  </>
                ) : (
                  <>
                    <FaUserPlus size={14} />
                    {t("registerBtn")}
                  </>
                )}
              </button>

              <div className="flex items-center my-4">
                <div className="flex-1 border-t border-slate-200"></div>
                <span className="px-3 text-xs text-slate-400 uppercase font-semibold">Or / Ama</span>
                <div className="flex-1 border-t border-slate-200"></div>
              </div>

              <div id="googleRegisterDiv" className="w-full flex justify-center py-1"></div>

              <div className="text-center pt-4 border-t border-slate-100 text-xs text-slate-400">
                {t("alreadyHaveAccount")}{" "}
                <Link to="/login" className="hover:text-yellow-600 font-semibold transition">
                  {t("login")}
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

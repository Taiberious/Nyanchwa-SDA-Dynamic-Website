import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { motion } from "framer-motion";
import { FaEnvelope, FaLock, FaSpinner, FaSignInAlt, FaEye, FaEyeSlash } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Login() {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [unverifiedEmail, setUnverifiedEmail] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { login, loginWithGoogle } = useAuth();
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
          document.getElementById("googleSignInDiv"),
          { theme: "outline", size: "large", width: "100%" }
        );
      }
    };

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setUnverifiedEmail("");

    try {
      const userData = await login(email, password);
      if (["admin", "pastor", "elder", "chorister", "lesson_teacher", "ministry_leader", "treasurer", "event_coordinator", "media_team", "super_admin", "Super Admin", "Pastor", "Elder", "Media Team"].includes(userData.role)) {
        navigate("/dashboard");
      } else {
        navigate("/");
      }
    } catch (err) {
      if (err.response?.data?.needsVerification) {
        setError("Your account is not verified yet.");
        setUnverifiedEmail(err.response.data.email || email);
      } else {
        setError(err.response?.data?.message || "Invalid email or password. Please try again.");
      }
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
                {t("welcomeBack")}
              </h2>
              <p className="text-slate-500 mt-2 text-sm leading-relaxed">
                {t("loginMessage")}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">{t("email")}</label>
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
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">{t("password")}</label>
                <div className="relative">
                  <FaLock className="absolute left-4 top-4 text-slate-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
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
                <div className="p-4 rounded-xl bg-rose-50 border border-rose-100 text-rose-700 text-xs font-semibold space-y-2">
                  <p>{error}</p>
                  {unverifiedEmail && (
                    <button
                      type="button"
                      onClick={() => navigate("/verify-email", { state: { email: unverifiedEmail } })}
                      className="text-yellow-600 hover:text-yellow-700 underline font-bold uppercase tracking-wider block text-left text-[10px] mt-1 cursor-pointer"
                    >
                      Click here to enter verification code
                    </button>
                  )}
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
                    <FaSignInAlt size={14} />
                    {t("login")}
                  </>
                )}
              </button>

              <div className="flex items-center my-4">
                <div className="flex-1 border-t border-slate-200"></div>
                <span className="px-3 text-xs text-slate-400 uppercase font-semibold">Or / Ama</span>
                <div className="flex-1 border-t border-slate-200"></div>
              </div>

              <div id="googleSignInDiv" className="w-full flex justify-center py-1"></div>

              <div className="text-center pt-4 border-t border-slate-100 flex justify-between text-xs text-slate-400">
                <Link to="/register" className="hover:text-yellow-600 font-semibold transition">
                  {t("createAccount")}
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

import { useState } from "react";
import axios from "axios";
import { FaFacebook, FaYoutube, FaTwitter, FaInstagram, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaPaperPlane } from "react-icons/fa";

function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("Subscribing...");
    try {
      await axios.post("http://localhost:5000/api/announcements/subscribe", { email: email.trim() });
      setSuccess(true);
      setStatus("Successfully subscribed!");
      setEmail("");
      setTimeout(() => setStatus(""), 5000);
    } catch (err) {
      setSuccess(false);
      setStatus(err.response?.data?.message || "Subscription failed. Try again.");
    }
  };

  return (
    <footer className="bg-slate-950 text-white pt-20 pb-10 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16 pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="md:col-span-4 space-y-6">
            <span className="text-2xl font-black tracking-tight text-white uppercase">
              NYANCHWA <span className="text-emerald-400">SDA</span>
            </span>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Preparing hearts for Christ’s soon return through vibrant worship, bible education, and active hospital community missionary care.
            </p>
            {/* Social Media Link Icons */}
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-xl bg-white/5 hover:bg-emerald-500 hover:text-slate-950 flex items-center justify-center transition duration-200">
                <FaFacebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-white/5 hover:bg-emerald-500 hover:text-slate-950 flex items-center justify-center transition duration-200">
                <FaYoutube size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-white/5 hover:bg-emerald-500 hover:text-slate-950 flex items-center justify-center transition duration-200">
                <FaTwitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-white/5 hover:bg-emerald-500 hover:text-slate-950 flex items-center justify-center transition duration-200">
                <FaInstagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-wider text-emerald-400">Quick Links</h4>
            <ul className="space-y-3 text-slate-400 text-sm font-medium">
              <li><a href="/" className="hover:text-emerald-450 transition">Home</a></li>
              <li><a href="/#about" className="hover:text-emerald-450 transition">About Us</a></li>
              <li><a href="/ministries" className="hover:text-emerald-450 transition">Departments</a></li>
              <li><a href="/lessons" className="hover:text-emerald-450 transition">Lessons</a></li>
              <li><a href="/hymnals" className="hover:text-emerald-450 transition">Hymnals</a></li>
              <li><a href="/giving" className="hover:text-emerald-450 transition">Giving</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-3 space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-wider text-emerald-400">Contact Us</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li className="flex gap-3">
                <FaMapMarkerAlt size={14} className="text-emerald-400 shrink-0 mt-1" />
                <span>Next to Nyanchwa Hospital Rd, Kisii, Kenya</span>
              </li>
              <li className="flex gap-3">
                <FaPhoneAlt size={12} className="text-emerald-400 shrink-0 mt-1" />
                <span>+254 700 000 000</span>
              </li>
              <li className="flex gap-3">
                <FaEnvelope size={12} className="text-emerald-400 shrink-0 mt-1" />
                <span>info@nyanchwasdachurch.org</span>
              </li>
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div className="md:col-span-3 space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-wider text-emerald-400">Friday Bulletin</h4>
            <p className="text-slate-400 text-xs leading-relaxed">
              Subscribe to receive weekly sermon notes, church announcements, and upcoming events every Friday.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500 rounded-xl py-3 pl-4 pr-10 text-xs text-slate-200 placeholder-slate-500 outline-none transition"
                />
                <button
                  type="submit"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-emerald-400 hover:text-emerald-300 transition cursor-pointer"
                >
                  <FaPaperPlane size={12} />
                </button>
              </div>
              {status && (
                <p className={`text-[10px] font-medium transition ${success ? "text-emerald-400" : "text-rose-400"}`}>
                  {status}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Legal block */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs">
          <span>© 2026 Nyanchwa Mission Hospital SDA Church. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-400 transition">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400 transition">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

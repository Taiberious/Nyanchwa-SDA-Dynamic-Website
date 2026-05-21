import { FaFacebook, FaYoutube, FaTwitter, FaInstagram, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-950 text-white pt-20 pb-10 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-yellow-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-6">
            <span className="text-2xl font-black tracking-tight text-white">
              NYANCHWA <span className="text-yellow-500">SDA</span>
            </span>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Preparing hearts for Christ’s soon return through vibrant worship, bible education, and active hospital community missionary care.
            </p>
            {/* Social Media Link Icons */}
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-xl bg-white/5 hover:bg-yellow-500 hover:text-black flex items-center justify-center transition duration-200">
                <FaFacebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-white/5 hover:bg-yellow-500 hover:text-black flex items-center justify-center transition duration-200">
                <FaYoutube size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-white/5 hover:bg-yellow-500 hover:text-black flex items-center justify-center transition duration-200">
                <FaTwitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-white/5 hover:bg-yellow-500 hover:text-black flex items-center justify-center transition duration-200">
                <FaInstagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-wider text-yellow-500">Quick Links</h4>
            <ul className="space-y-3 text-slate-400 text-sm font-medium">
              <li><a href="#" className="hover:text-white transition">Home</a></li>
              <li><a href="#about" className="hover:text-white transition">About Our Church</a></li>
              <li><a href="#ministries" className="hover:text-white transition">Departments</a></li>
              <li><a href="#sermons" className="hover:text-white transition">Watch Sermons</a></li>
              <li><a href="#events" className="hover:text-white transition">Upcoming Events</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-wider text-yellow-500">Contact Us</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li className="flex gap-3">
                <FaMapMarkerAlt size={14} className="text-yellow-500 shrink-0 mt-1" />
                <span>Next to Nyanchwa Hospital Rd, Kisii, Kenya</span>
              </li>
              <li className="flex gap-3">
                <FaPhoneAlt size={12} className="text-yellow-500 shrink-0 mt-1" />
                <span>+254 700 000 000</span>
              </li>
              <li className="flex gap-3">
                <FaEnvelope size={12} className="text-yellow-500 shrink-0 mt-1" />
                <span>info@nyanchwasdachurch.org</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal block */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs">
          <span>© 2026 Nyanchwa Mission Hospital SDA Church. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

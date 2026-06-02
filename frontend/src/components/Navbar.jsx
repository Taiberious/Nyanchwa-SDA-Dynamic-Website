import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";
import { FaBroadcastTower, FaBars, FaTimes, FaTachometerAlt, FaSignOutAlt, FaSearch } from "react-icons/fa";

function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage, t } = useLanguage();
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const searchTargets = [
    { name: "Home / Mwanzo", path: "/", keywords: "home main mwanzo index portal page" },
    { name: "About Us / Kuhusu Sisi", path: "/#about", keywords: "about elder pastor history leadership viongozi" },
    { name: "Ministries / Idara za Kanisa", path: "/ministries", keywords: "ministries youth music choir idara pathfinders children hospital outreach pathfinder" },
    { name: "Sabbath School Lessons / Masomo ya Sabato", path: "/lessons", keywords: "lessons sabbath school lessons mwongozo wa sabato kujifunza" },
    { name: "Sermons Library / Maktaba ya Mahubiri", path: "/media-team", keywords: "sermons media team youtube videos sermons mahubiri video nyimbo" },
    { name: "Prayer Wall / Ukuta wa Maombi", path: "/prayer-wall", keywords: "prayer wall prayers requests maombi ukuta shukrani list" },
    { name: "Gallery Photos / Picha za Matukio", path: "/gallery", keywords: "gallery photos matukio picha images" },
    { name: "Giving / Tithes & Offerings (Kutoa)", path: "/giving", keywords: "giving tithes offerings m-pesa giving kutoa zaka dhabihu sadaka" },
    { name: "SDA Hymnals / Nyimbo za Kristo", path: "/hymnals", keywords: "hymnals nyimbo za kristo sda hymnal books songs praise" },
    { name: "Member Login / Kuingia Portali", path: "/login", keywords: "login ingia signin portal account member" },
    { name: "Register Account / Fungua Akaunti", path: "/register", keywords: "register account jiandikishe signup join member" },
    { name: "Admin & Member Dashboard / Portali", path: "/dashboard", keywords: "dashboard control admin pastor elder chorister lessons announcements profile zaka" }
  ];

  const filteredTargets = searchQuery.trim() === "" 
    ? searchTargets 
    : searchTargets.filter(target => 
        target.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        target.keywords.toLowerCase().includes(searchQuery.toLowerCase())
      );

  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);

    const checkLive = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/sermons/live-status");
        setIsLive(response.data.isLive);
      } catch (err) {
        console.error("Live status check error:", err);
      }
    };
    checkLive();
    const interval = setInterval(checkLive, 60000);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(interval);
    };
  }, []);

  const isHome = location.pathname === "/";

  // Navigation Links translated dynamically
  const navLinks = [
    { name: t("home"), href: "/" },
    { name: t("about"), href: isHome ? "#about" : "/#about" },
    { name: t("ministries"), href: "/ministries" },
    { name: t("lessons"), href: "/lessons" },
    { name: "Prayer Wall", href: "/prayer-wall" },
    { name: t("hymnals"), href: "/hymnals" },
    { name: t("offertory"), href: "/giving" },
    { name: t("mediaTeam"), href: "/media-team" }
  ];

  // Grant dashboard access to Pastor, Treasurer, Media Team, Elder, Chorister, Lesson Teacher, Members etc.
  const hasDashboardAccess = user && [
    "admin",
    "pastor",
    "ministry_leader",
    "treasurer",
    "event_coordinator",
    "media_team",
    "elder",
    "chorister",
    "lesson_teacher",
    "member",
    "Member"
  ].includes(user.role);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled || !isHome
          ? "glass-navbar py-3 shadow-md bg-white/80 dark:bg-slate-900/80 text-slate-800 dark:text-white"
          : "bg-transparent py-5 text-white"
        }`}
    >
      <div className="max-w-full mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group shrink-0">
          <img
            src="/sda_logo.png"
            alt="SDA Logo"
            className="h-9 w-auto object-contain brightness-100 dark:brightness-110 filter select-none transition group-hover:scale-105"
          />
          <span className={`text-xl md:text-2xl font-black tracking-tight ${(scrolled || !isHome) ? "text-slate-900 dark:text-white" : "text-white"} transition-colors duration-350`}>
            NYANCHWA <span className="text-yellow-500">SDA</span>
          </span>
        </Link>

        {/* Desktop Nav Links - Pushed to the right most side using ml-auto mr-8 */}
        <ul className={`hidden xl:flex gap-6 font-semibold text-sm tracking-wide transition-colors duration-350 ml-auto mr-8 ${(scrolled || !isHome) ? "text-slate-600 dark:text-slate-350" : "text-white/90"}`}>
          {navLinks.map((link) => (
            <li key={link.name}>
              {link.href.startsWith("#") || (link.href.includes("#") && isHome) ? (
                <a href={link.href} className="hover:text-yellow-500 transition duration-200">
                  {link.name}
                </a>
              ) : (
                <Link to={link.href.startsWith("/#") ? link.href.substring(1) : link.href} className="hover:text-yellow-500 transition duration-200">
                  {link.name}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* User Portal Action, Language Toggle & Theme Toggle */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          {/* Search Trigger */}
          <button
            onClick={() => setSearchOpen(true)}
            title="Search Navigation"
            className={`p-2.5 rounded-xl border transition ${(scrolled || !isHome) ? "border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-850" : "border-white/20 text-white hover:bg-white/10"
              }`}
          >
            <FaSearch size={14} />
          </button>

          {/* Language Toggle */}
          <button
            onClick={toggleLanguage}
            title={language === "en" ? "Badili kwenda Kiswahili" : "Switch to English"}
            className={`px-3 py-2 text-xs font-bold rounded-xl border transition uppercase flex items-center gap-1.5 ${(scrolled || !isHome) ? "border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-850" : "border-white/20 text-white hover:bg-white/10"
              }`}
          >
            🌐 {language}
          </button>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            title={`Active Theme: ${theme.toUpperCase()} (Click to toggle)`}
            className={`p-2.5 rounded-xl border transition flex items-center justify-center ${(scrolled || !isHome) ? "border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-850" : "border-white/20 text-white hover:bg-white/10"
              }`}
          >
            {theme === "forest" && <span className="text-sm">🌲</span>}
            {theme === "royal" && <span className="text-sm">👑</span>}
            {theme === "light" && <span className="text-sm">☀️</span>}
            {theme === "dark" && <span className="text-sm">🌌</span>}
          </button>

          {/* Plan a Visit Link */}
          <Link
            to="/plan-visit"
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-2xl font-bold text-[10px] tracking-wider uppercase transition active:scale-95 duration-200 bg-emerald-500 hover:bg-emerald-600 text-slate-950 shadow-md shadow-emerald-500/10`}
          >
            Plan a Visit
          </Link>

          {/* Livestream Action Link */}
          <a
            href={isHome ? "#livestream" : "/#livestream"}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl font-bold text-xs tracking-wider uppercase transition active:scale-95 duration-200 ${
              isLive
                ? "bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-600/20"
                : `border hover:bg-slate-50 dark:hover:bg-slate-850 ${
                    (scrolled || !isHome)
                      ? "border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-350"
                      : "border-white/20 text-white hover:bg-white/10"
                  }`
            }`}
          >
            <FaBroadcastTower className={isLive ? "animate-pulse text-white" : "text-slate-400"} />
            {isLive ? "🔴 LIVE NOW" : t("live")}
          </a>

          {/* Secure Login profile link */}
          {user ? (
            <div className="flex items-center gap-3">
              {hasDashboardAccess && (
                <Link
                  to="/dashboard"
                  title="Dashboard Panel"
                  className="w-10 h-10 rounded-xl bg-slate-900 dark:bg-slate-850 border border-slate-800 flex items-center justify-center text-yellow-500 hover:bg-yellow-500 hover:text-slate-900 transition-colors"
                >
                  <FaTachometerAlt size={14} />
                </Link>
              )}
              <Link
                to="/profile"
                className="flex items-center gap-2 text-sm font-semibold hover:text-yellow-500 transition"
              >
                <div className="w-9 h-9 rounded-full bg-yellow-500 text-slate-950 font-bold flex items-center justify-center uppercase">
                  {user.name[0]}
                </div>
              </Link>
              <button
                onClick={logout}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-650/10 hover:bg-rose-600 text-rose-500 hover:text-white border border-rose-500/20 transition duration-200 text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <FaSignOutAlt />
                {t("logout")}
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className={`px-5 py-2.5 rounded-2xl font-bold text-xs tracking-wider uppercase border transition duration-200 ${(scrolled || !isHome)
                  ? "border-slate-900 bg-slate-900 hover:bg-yellow-500 text-white hover:text-slate-950 hover:border-yellow-500"
                  : "border-white hover:bg-white hover:text-slate-950"
                }`}
            >
              {t("login")}
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`xl:hidden p-2 rounded-xl transition duration-200 ${(scrolled || !isHome) ? "text-slate-800 dark:text-white hover:bg-slate-150" : "text-white hover:bg-white/10"
            }`}
        >
          {mobileMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="xl:hidden w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-850 overflow-hidden shadow-xl"
          >
            <ul className="px-6 py-6 space-y-4 font-semibold text-slate-700 dark:text-slate-350 text-base">
              {navLinks.map((link) => (
                <li key={link.name}>
                  {link.href.startsWith("#") || (link.href.includes("#") && isHome) ? (
                    <a
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-2 hover:text-yellow-500 transition duration-200"
                    >
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      to={link.href.startsWith("/#") ? link.href.substring(1) : link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-2 hover:text-yellow-500 transition duration-200"
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}

              <li>
                <Link
                  to="/plan-visit"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-center font-bold rounded-xl text-xs uppercase tracking-wider transition"
                >
                  Plan a Visit
                </Link>
              </li>

              <li className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
                <button
                  onClick={() => {
                    setSearchOpen(true);
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-1.5 text-sm text-slate-550 dark:text-slate-400 font-bold"
                >
                  <FaSearch size={12} /> Search
                </button>
                <button
                  onClick={() => {
                    toggleTheme();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 font-bold"
                >
                  {theme === "forest" && "🌲 Forest theme"}
                  {theme === "royal" && "👑 Royal theme"}
                  {theme === "light" && "☀️ Light theme"}
                  {theme === "dark" && "🌌 Dark theme"}
                </button>
                <button
                  onClick={() => {
                    toggleLanguage();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-2 text-sm font-bold text-slate-500 dark:text-slate-400 uppercase"
                >
                  🌐 {language === "en" ? "Kiswahili" : "English"}
                </button>
                <a
                  href="#livestream"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs tracking-wider uppercase transition ${
                    isLive
                      ? "bg-rose-600 hover:bg-rose-500 text-white animate-pulse"
                      : "bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                  }`}
                >
                  <FaBroadcastTower /> {isLive ? "🔴 Live Now" : "Live"}
                </a>
              </li>

              {user ? (
                <li className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2">
                  <div className="flex gap-2">
                    {hasDashboardAccess && (
                      <Link
                        to="/dashboard"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex-1 bg-slate-950 text-yellow-500 py-3 rounded-xl font-bold text-xs uppercase tracking-wider text-center border border-slate-850"
                      >
                        Dashboard
                      </Link>
                    )}
                    <Link
                      to="/profile"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex-1 bg-slate-900 text-white py-3 rounded-xl font-bold text-xs uppercase tracking-wider text-center"
                    >
                      Profile
                    </Link>
                  </div>
                  <button
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full bg-rose-600 hover:bg-rose-500 text-white py-3 rounded-xl font-bold text-xs uppercase tracking-wider text-center cursor-pointer"
                  >
                    Logout
                  </button>
                </li>
              ) : (
                <li className="pt-4 border-t border-slate-100 dark:border-slate-800">
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-center w-full bg-slate-900 dark:bg-slate-850 hover:bg-yellow-500 text-white hover:text-slate-950 py-3 rounded-2xl font-bold text-sm tracking-wider uppercase transition"
                  >
                    {t("login")}
                  </Link>
                </li>
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* System Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl p-8 relative"
            >
              <button
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery("");
                }}
                className="absolute right-6 top-6 text-slate-400 hover:text-slate-600 dark:hover:text-white transition duration-200 cursor-pointer"
              >
                <FaTimes size={20} />
              </button>

              <h3 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight mb-2">
                Quick Navigation Search
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-xs mb-6 text-left">
                Search and navigate instantly to any section of the Nyanchwa SDA Church system.
              </p>

              <div className="relative mb-6">
                <FaSearch className="absolute left-4 top-4 text-slate-400" />
                <input
                  type="text"
                  autoFocus
                  placeholder="Type pages, roles, or ministries (e.g. hymns, giving, about)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-white outline-none focus:border-yellow-500 dark:focus:border-yellow-500 transition text-sm"
                />
              </div>

              <div className="max-h-64 overflow-y-auto space-y-2 pr-2 text-slate-800 dark:text-white">
                {filteredTargets.map((target, idx) => (
                  <Link
                    key={idx}
                    to={target.path}
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchQuery("");
                    }}
                    className="flex justify-between items-center p-3.5 rounded-xl hover:bg-yellow-500/10 dark:hover:bg-yellow-500/10 border border-transparent hover:border-yellow-500/20 transition group cursor-pointer"
                  >
                    <div className="text-left">
                      <h4 className="font-bold text-slate-800 dark:text-white text-sm group-hover:text-yellow-600 dark:group-hover:text-yellow-500 transition">
                        {target.name}
                      </h4>
                      <p className="text-[10px] text-slate-400 mt-0.5">
                        Path: {target.path}
                      </p>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 group-hover:text-yellow-600 dark:group-hover:text-yellow-500 transition">
                      Go &rarr;
                    </span>
                  </Link>
                ))}
                {filteredTargets.length === 0 && (
                  <p className="text-center py-6 text-slate-500 text-xs">
                    No matching pages found for "{searchQuery}".
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;

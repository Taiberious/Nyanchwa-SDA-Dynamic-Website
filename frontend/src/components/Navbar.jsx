import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { motion, AnimatePresence } from "framer-motion";
import { FaBroadcastTower, FaBars, FaTimes, FaSun, FaMoon, FaUserCircle, FaTachometerAlt } from "react-icons/fa";

function Navbar() {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHome = location.pathname === "/";

  // Navigation Links
  const navLinks = [
    { name: "Home", href: isHome ? "#" : "/" },
    { name: "About", href: isHome ? "#about" : "/#about" },
    { name: "Ministries", href: isHome ? "#ministries" : "/#ministries" },
    { name: "Lessons", href: "/lessons" },
    { name: "Sermons", href: isHome ? "#sermons" : "/#sermons" },
    { name: "Offertory", href: "/giving" },
  ];

  const hasDashboardAccess = user && ["Super Admin", "Treasurer", "Pastor", "Elder"].includes(user.role);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "glass-navbar py-3 shadow-md bg-white/80 dark:bg-slate-900/80 text-slate-800 dark:text-white"
          : "bg-transparent py-5 text-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <span className={`text-2xl font-black tracking-tight ${scrolled ? "text-slate-900 dark:text-white" : "text-white"} transition-colors duration-350`}>
            NYANCHWA <span className="text-yellow-500">SDA</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <ul className={`hidden md:flex gap-6 font-semibold text-sm tracking-wide transition-colors duration-350 ${scrolled ? "text-slate-600 dark:text-slate-350" : "text-white/90"}`}>
          {navLinks.map((link) => (
            <li key={link.name}>
              {link.href.startsWith("#") || link.href.includes("#") ? (
                <a href={link.href} className="hover:text-yellow-500 transition duration-200">
                  {link.name}
                </a>
              ) : (
                <Link to={link.href} className="hover:text-yellow-500 transition duration-200">
                  {link.name}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* User Portal Action & Theme Toggle */}
        <div className="hidden md:flex items-center gap-4">
          {/* Light/Dark Toggle Button */}
          <button
            onClick={toggleTheme}
            className={`p-2.5 rounded-xl border transition ${
              scrolled ? "border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-850" : "border-white/20 text-white hover:bg-white/10"
            }`}
          >
            {theme === "dark" ? <FaSun size={14} className="text-yellow-500" /> : <FaMoon size={14} />}
          </button>

          {/* Livestream Action Link */}
          <a
            href={isHome ? "#livestream" : "/#livestream"}
            className="flex items-center gap-2 bg-rose-600 hover:bg-rose-500 text-white px-5 py-2.5 rounded-2xl font-bold text-xs tracking-wider uppercase transition shadow-lg shadow-rose-600/20 active:scale-95 duration-200"
          >
            <FaBroadcastTower className="animate-pulse" />
            Live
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
                <div className="w-9 h-9 rounded-full bg-yellow-500 text-slate-950 font-bold flex items-center justify-center">
                  {user.name[0]}
                </div>
              </Link>
            </div>
          ) : (
            <Link
              to="/login"
              className={`px-5 py-2.5 rounded-2xl font-bold text-xs tracking-wider uppercase border transition duration-200 ${
                scrolled
                  ? "border-slate-900 bg-slate-900 hover:bg-yellow-500 text-white hover:text-slate-950 hover:border-yellow-500"
                  : "border-white hover:bg-white hover:text-slate-950"
              }`}
            >
              Sign In
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`md:hidden p-2 rounded-xl transition duration-200 ${
            scrolled ? "text-slate-800 dark:text-white hover:bg-slate-150" : "text-white hover:bg-white/10"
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
            className="md:hidden w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-850 overflow-hidden shadow-xl"
          >
            <ul className="px-6 py-6 space-y-4 font-semibold text-slate-700 dark:text-slate-350 text-base">
              {navLinks.map((link) => (
                <li key={link.name}>
                  {link.href.startsWith("#") || link.href.includes("#") ? (
                    <a
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-2 hover:text-yellow-500 transition duration-200"
                    >
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-2 hover:text-yellow-500 transition duration-200"
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
              
              <li className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
                <button
                  onClick={() => {
                    toggleTheme();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400"
                >
                  {theme === "dark" ? <FaSun className="text-yellow-500" /> : <FaMoon />} Mode
                </button>
                <a
                  href="#livestream"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 bg-rose-600 hover:bg-rose-500 text-white px-5 py-2.5 rounded-xl font-bold text-xs tracking-wider uppercase transition"
                >
                  <FaBroadcastTower /> Live
                </a>
              </li>

              {user ? (
                <li className="pt-4 border-t border-slate-100 dark:border-slate-800 flex gap-4">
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
                </li>
              ) : (
                <li className="pt-4 border-t border-slate-100 dark:border-slate-800">
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-center w-full bg-slate-900 dark:bg-slate-850 hover:bg-yellow-500 text-white hover:text-slate-950 py-3 rounded-2xl font-bold text-sm tracking-wider uppercase transition"
                  >
                    Sign In Portal
                  </Link>
                </li>
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;

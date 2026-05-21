import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaChartBar,
  FaUsers,
  FaVideo,
  FaBook,
  FaBullhorn,
  FaMoneyCheckAlt,
  FaSpinner,
  FaCheckCircle,
  FaTrash,
  FaPlusCircle,
  FaSignOutAlt,
  FaTimes,
  FaHome,
} from "react-icons/fa";

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("overview");

  // Global Data lists
  const [stats, setStats] = useState({ members: 0, donations: 0, events: 0, sermons: 0 });
  const [members, setMembers] = useState([]);
  const [donations, setDonations] = useState([]);
  const [sermons, setSermons] = useState([]);
  const [lessons, setLessons] = useState([]);
  const [announcements, setAnnouncements] = useState([]);

  // Loaders
  const [loading, setLoading] = useState(true);
  const [actionSuccess, setActionSuccess] = useState("");

  // Form Fields - Sermon addition
  const [sermonForm, setSermonForm] = useState({
    title: "",
    preacher: "",
    category: "Divine Worship",
    youtubeLink: "",
    audioLink: "",
    pdfLink: "",
    description: "",
    image: "https://images.unsplash.com/photo-1519491050282-cf00c82424b4",
  });

  // Form Fields - Lesson addition
  const [lessonForm, setLessonForm] = useState({
    title: "",
    quarter: "Q2 2026",
    memoryVerse: "",
    memoryVerseReference: "",
    studyGuide: "",
    discussionQuestions: "",
    pdfLink: "",
    date: "2026-05-23",
  });

  // Form Fields - Announcement addition
  const [announcementForm, setAnnouncementForm] = useState({
    title: "",
    message: "",
    category: "Regular",
    pinned: false,
    expiryDate: "",
  });

  useEffect(() => {
    // Redirect if not authorized (Super Admin, Treasurer, Pastor, Elder)
    if (!user) {
      navigate("/login");
      return;
    }
    const allowedRoles = ["Super Admin", "Treasurer", "Pastor", "Elder"];
    if (!allowedRoles.includes(user.role)) {
      navigate("/");
      return;
    }

    const loadDashboardData = async () => {
      try {
        setLoading(true);
        // Fetch all details concurrently
        const [dRes, sRes, lRes, aRes] = await Promise.all([
          axios.get("http://localhost:5000/api/donations"),
          axios.get("http://localhost:5000/api/sermons"),
          axios.get("http://localhost:5000/api/lessons"),
          axios.get("http://localhost:5000/api/announcements"),
        ]);

        setDonations(dRes.data || []);
        setSermons(sRes.data || []);
        setLessons(lRes.data || []);
        setAnnouncements(aRes.data || []);

        // Mock members count & stats calculations
        const totalAmount = (dRes.data || []).reduce((acc, curr) => acc + curr.amount, 0);
        setStats({
          members: 147, // Simulating members list
          donations: totalAmount,
          events: 4,
          sermons: (sRes.data || []).length,
        });
      } catch (error) {
        console.error("Error loading dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, [user, navigate]);

  // Handle Sermon Creation
  const handleSermonAdd = async (e) => {
    e.preventDefault();
    setActionSuccess("");
    try {
      const response = await axios.post("http://localhost:5000/api/sermons", sermonForm);
      if (response.data.success) {
        setActionSuccess("Sermon created successfully!");
        setSermons([response.data.sermon, ...sermons]);
        setSermonForm({
          title: "",
          preacher: "",
          category: "Divine Worship",
          youtubeLink: "",
          audioLink: "",
          pdfLink: "",
          description: "",
          image: "https://images.unsplash.com/photo-1519491050282-cf00c82424b4",
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Handle Lesson Creation
  const handleLessonAdd = async (e) => {
    e.preventDefault();
    setActionSuccess("");
    try {
      // Split questions by commas or linebreaks
      const questionsArray = lessonForm.discussionQuestions
        .split("\n")
        .map((q) => q.trim())
        .filter((q) => q.length > 0);

      const response = await axios.post("http://localhost:5000/api/lessons", {
        ...lessonForm,
        discussionQuestions: questionsArray,
      });

      if (response.data.success) {
        setActionSuccess("Weekly Sabbath School lesson booklet created successfully!");
        setLessons([response.data.lesson, ...lessons]);
        setLessonForm({
          title: "",
          quarter: "Q2 2026",
          memoryVerse: "",
          memoryVerseReference: "",
          studyGuide: "",
          discussionQuestions: "",
          pdfLink: "",
          date: "2026-05-23",
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Handle Announcement Creation
  const handleAnnouncementAdd = async (e) => {
    e.preventDefault();
    setActionSuccess("");
    try {
      const response = await axios.post("http://localhost:5000/api/announcements", announcementForm);
      if (response.data.success) {
        setActionSuccess("Announcement notice board pinned successfully!");
        setAnnouncements([response.data.announcement, ...announcements]);
        setAnnouncementForm({
          title: "",
          message: "",
          category: "Regular",
          pinned: false,
          expiryDate: "",
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-slate-900 text-white">
        <div className="flex flex-col items-center gap-4">
          <FaSpinner className="animate-spin text-4xl text-yellow-500" />
          <span className="text-sm font-semibold tracking-wider uppercase text-slate-400">Loading Secure Workspace...</span>
        </div>
      </div>
    );
  }

  const sidebarLinks = [
    { id: "overview", label: "Overview Stats", icon: <FaChartBar /> },
    { id: "donations", label: "Tithes & Offerings", icon: <FaMoneyCheckAlt /> },
    { id: "sermons", label: "Sermons Mgmt", icon: <FaVideo /> },
    { id: "lessons", label: "Sabbath School", icon: <FaBook /> },
    { id: "announcements", label: "Announcements", icon: <FaBullhorn /> },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-slate-900 p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-800">
        <div className="space-y-8">
          <div className="flex justify-between items-center">
            <span className="text-xl font-black tracking-tight text-white">
              NAMH <span className="text-yellow-500">PORTAL</span>
            </span>
          </div>

          <nav className="space-y-2">
            {sidebarLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  setActiveTab(link.id);
                  setActionSuccess("");
                }}
                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl font-semibold text-sm tracking-wide transition-all duration-200 cursor-pointer ${
                  activeTab === link.id
                    ? "bg-yellow-500 text-slate-900 shadow-md font-bold"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                {link.icon}
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="pt-6 border-t border-slate-800 space-y-4">
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-full bg-yellow-500 text-slate-950 font-bold flex items-center justify-center">
              {user.name[0]}
            </div>
            <div>
              <h4 className="font-bold text-sm leading-none">{user.name}</h4>
              <span className="text-[10px] text-yellow-500 uppercase tracking-widest font-semibold">{user.role}</span>
            </div>
          </div>

          <button
            onClick={() => navigate("/")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-xs uppercase tracking-wider text-slate-400 hover:bg-slate-800 hover:text-white transition duration-200 cursor-pointer"
          >
            <FaHome />
            Visit Homepage
          </button>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-xs uppercase tracking-wider text-rose-400 hover:bg-rose-950/20 transition duration-200 cursor-pointer"
          >
            <FaSignOutAlt />
            Log Out
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className="flex-1 p-8 md:p-12 overflow-y-auto">
        {/* Success Alert Banner */}
        <AnimatePresence>
          {actionSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="mb-8 p-4 bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 rounded-2xl flex justify-between items-center"
            >
              <span className="flex items-center gap-2 font-semibold text-sm">
                <FaCheckCircle /> {actionSuccess}
              </span>
              <button onClick={() => setActionSuccess("")} className="text-emerald-300 hover:text-white">
                <FaTimes />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tab workspace sections */}
        {activeTab === "overview" && (
          <div className="space-y-10">
            <div>
              <h1 className="text-3xl font-black tracking-tight">Overview Dashboard</h1>
              <p className="text-slate-400 text-sm mt-1">Real-time statistics and analytics for church growth.</p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: "Verified Members", val: stats.members, icon: <FaUsers className="text-yellow-500" /> },
                { label: "Total Tithes & Offerings", val: `KSh ${stats.donations.toLocaleString()}`, icon: <FaMoneyCheckAlt className="text-emerald-500" /> },
                { label: "Active Sermons", val: stats.sermons, icon: <FaVideo className="text-blue-500" /> },
                { label: "Pinned Notice board Alerts", val: announcements.length, icon: <FaBullhorn className="text-rose-500" /> },
              ].map((stat, idx) => (
                <div key={idx} className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-lg">{stat.icon}</div>
                  <div>
                    <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider block">{stat.label}</span>
                    <span className="text-2xl font-black mt-2 block">{stat.val}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "donations" && (
          <div className="space-y-8">
            <div>
              <h1 className="text-3xl font-black tracking-tight">Tithes & Offerings Tracker</h1>
              <p className="text-slate-400 text-sm mt-1">Complete financial records submitted via M-Pesa STK push, Bank Transfer, and Cards.</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px] font-black tracking-wider bg-slate-950">
                      <th className="p-5">Contributor</th>
                      <th className="p-5">Type</th>
                      <th className="p-5">Method</th>
                      <th className="p-5">Reference ID</th>
                      <th className="p-5 text-right">Amount (KSh)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {donations.map((d) => (
                      <tr key={d._id} className="hover:bg-slate-800/40 transition">
                        <td className="p-5">
                          <p className="font-bold text-white">{d.name}</p>
                          <span className="text-[10px] text-slate-400">{d.email}</span>
                        </td>
                        <td className="p-5 font-semibold text-yellow-500">{d.type}</td>
                        <td className="p-5">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                            d.method === "M-Pesa" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-violet-500/10 text-violet-400 border border-violet-500/20"
                          }`}>
                            {d.method}
                          </span>
                        </td>
                        <td className="p-5 font-mono text-xs text-slate-350">{d.phone || d.transactionId}</td>
                        <td className="p-5 text-right font-black text-white">KSh {d.amount.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === "sermons" && (
          <div className="grid lg:grid-cols-5 gap-12 items-start">
            {/* Form to add sermon */}
            <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6">
              <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                <FaPlusCircle className="text-yellow-500" /> Publish New Sermon
              </h2>

              <form onSubmit={handleSermonAdd} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Sermon Title</label>
                  <input
                    type="text"
                    required
                    placeholder="E.g. Redemption in Revelation"
                    value={sermonForm.title}
                    onChange={(e) => setSermonForm({ ...sermonForm, title: e.target.value })}
                    className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Preacher/Speaker</label>
                  <input
                    type="text"
                    required
                    placeholder="E.g. Pr. John Omondi"
                    value={sermonForm.preacher}
                    onChange={(e) => setSermonForm({ ...sermonForm, preacher: e.target.value })}
                    className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">YouTube Video Link</label>
                  <input
                    type="text"
                    placeholder="E.g. youtube.com/watch?v=XXXX"
                    value={sermonForm.youtubeLink}
                    onChange={(e) => setSermonForm({ ...sermonForm, youtubeLink: e.target.value })}
                    className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Summary Description</label>
                  <textarea
                    placeholder="Write a brief sermon summary transcript..."
                    rows="3"
                    value={sermonForm.description}
                    onChange={(e) => setSermonForm({ ...sermonForm, description: e.target.value })}
                    className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-slate-950 py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition shadow-md active:scale-95 duration-200 cursor-pointer"
                >
                  Publish Sermon Archive
                </button>
              </form>
            </div>

            {/* List Table of Sermons */}
            <div className="lg:col-span-3 space-y-6">
              <h2 className="text-xl font-bold tracking-tight">Active Sermon Library</h2>
              <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px] font-black tracking-wider bg-slate-950">
                      <th className="p-5">Title & Preacher</th>
                      <th className="p-5">Category</th>
                      <th className="p-5">Media Links</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {sermons.map((s) => (
                      <tr key={s._id} className="hover:bg-slate-850 transition">
                        <td className="p-5">
                          <p className="font-bold text-white">{s.title}</p>
                          <span className="text-xs text-slate-400">By {s.preacher}</span>
                        </td>
                        <td className="p-5 text-yellow-500 font-semibold">{s.category}</td>
                        <td className="p-5 flex gap-2">
                          {s.youtubeLink && <span className="px-2 py-0.5 rounded bg-red-500/10 text-red-400 text-[10px] uppercase font-bold border border-red-500/20">Video</span>}
                          {s.audioLink && <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 text-[10px] uppercase font-bold border border-blue-500/20">Audio</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === "lessons" && (
          <div className="grid lg:grid-cols-5 gap-12 items-start">
            {/* Form to add Sabbath School Lesson */}
            <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6">
              <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                <FaPlusCircle className="text-yellow-500" /> Weekly booklet Creator
              </h2>

              <form onSubmit={handleLessonAdd} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Lesson Title</label>
                  <input
                    type="text"
                    required
                    placeholder="E.g. Three Angels' Messages"
                    value={lessonForm.title}
                    onChange={(e) => setLessonForm({ ...lessonForm, title: e.target.value })}
                    className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Quarter</label>
                    <input
                      type="text"
                      required
                      placeholder="E.g. Q2 2026"
                      value={lessonForm.quarter}
                      onChange={(e) => setLessonForm({ ...lessonForm, quarter: e.target.value })}
                      className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Study Date</label>
                    <input
                      type="date"
                      required
                      value={lessonForm.date}
                      onChange={(e) => setLessonForm({ ...lessonForm, date: e.target.value })}
                      className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Memory Verse</label>
                  <textarea
                    placeholder="Enter weekly memory verse text..."
                    rows="2"
                    value={lessonForm.memoryVerse}
                    onChange={(e) => setLessonForm({ ...lessonForm, memoryVerse: e.target.value })}
                    className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm resize-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Memory Verse Reference</label>
                  <input
                    type="text"
                    placeholder="E.g. Revelation 14:12"
                    value={lessonForm.memoryVerseReference}
                    onChange={(e) => setLessonForm({ ...lessonForm, memoryVerseReference: e.target.value })}
                    className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Study Guide Guidebook</label>
                  <textarea
                    placeholder="Write details of daily lesson discussions..."
                    rows="4"
                    value={lessonForm.studyGuide}
                    onChange={(e) => setLessonForm({ ...lessonForm, studyGuide: e.target.value })}
                    className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm resize-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Discussion Prompts (one per line)</label>
                  <textarea
                    placeholder="E.g. What is creation worship?&#10;How does Sabbath protect our loyalty?"
                    rows="3"
                    value={lessonForm.discussionQuestions}
                    onChange={(e) => setLessonForm({ ...lessonForm, discussionQuestions: e.target.value })}
                    className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-slate-950 py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition shadow-md active:scale-95 duration-200 cursor-pointer"
                >
                  Publish Booklet Page
                </button>
              </form>
            </div>

            {/* List Table of Lessons */}
            <div className="lg:col-span-3 space-y-6">
              <h2 className="text-xl font-bold tracking-tight">Active Sabbath School Booklets</h2>
              <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px] font-black tracking-wider bg-slate-950">
                      <th className="p-5">Title</th>
                      <th className="p-5">Quarter</th>
                      <th className="p-5">Study Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {lessons.map((l) => (
                      <tr key={l._id} className="hover:bg-slate-850 transition">
                        <td className="p-5 font-bold text-white">{l.title}</td>
                        <td className="p-5 text-yellow-500 font-semibold">{l.quarter}</td>
                        <td className="p-5 text-slate-400 font-mono text-xs">{l.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === "announcements" && (
          <div className="grid lg:grid-cols-5 gap-12 items-start">
            {/* Form to add announcement */}
            <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6">
              <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                <FaPlusCircle className="text-yellow-500" /> Pin Notice Board Alert
              </h2>

              <form onSubmit={handleAnnouncementAdd} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Notice Title</label>
                  <input
                    type="text"
                    required
                    placeholder="E.g. Mid-year Camp Meeting"
                    value={announcementForm.title}
                    onChange={(e) => setAnnouncementForm({ ...announcementForm, title: e.target.value })}
                    className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Notice Content Message</label>
                  <textarea
                    placeholder="Provide notice alerts and program timelines..."
                    rows="4"
                    value={announcementForm.message}
                    onChange={(e) => setAnnouncementForm({ ...announcementForm, message: e.target.value })}
                    className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Category</label>
                    <select
                      value={announcementForm.category}
                      onChange={(e) => setAnnouncementForm({ ...announcementForm, category: e.target.value })}
                      className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm text-slate-350"
                    >
                      <option value="Regular">Regular</option>
                      <option value="Urgent">Urgent</option>
                      <option value="Hospital">Hospital</option>
                      <option value="Event">Event</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Expiry Date</label>
                    <input
                      type="date"
                      value={announcementForm.expiryDate}
                      onChange={(e) => setAnnouncementForm({ ...announcementForm, expiryDate: e.target.value })}
                      className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm text-slate-350"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="pinned-checkbox"
                    checked={announcementForm.pinned}
                    onChange={(e) => setAnnouncementForm({ ...announcementForm, pinned: e.target.checked })}
                    className="w-4 h-4 text-yellow-500 rounded border-slate-800 bg-slate-950 outline-none focus:ring-0"
                  />
                  <label htmlFor="pinned-checkbox" className="text-xs font-semibold text-slate-400 uppercase tracking-wider select-none">
                    Pin Alert to Notice Board Top
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-slate-950 py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition shadow-md active:scale-95 duration-200 cursor-pointer"
                >
                  Pin Announcement Notice
                </button>
              </form>
            </div>

            {/* List Table of Announcements */}
            <div className="lg:col-span-3 space-y-6">
              <h2 className="text-xl font-bold tracking-tight">Pinned Notice Board Notices</h2>
              <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px] font-black tracking-wider bg-slate-950">
                      <th className="p-5">Notice Detail</th>
                      <th className="p-5">Category</th>
                      <th className="p-5">Pinned Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {announcements.map((a) => (
                      <tr key={a._id} className="hover:bg-slate-850 transition">
                        <td className="p-5">
                          <p className="font-bold text-white">{a.title}</p>
                          <p className="text-xs text-slate-400 mt-1 line-clamp-1">{a.message}</p>
                        </td>
                        <td className="p-5">
                          <span className={`px-2 py-0.5 rounded text-[9px] uppercase font-bold border ${
                            a.category === "Urgent" ? "bg-rose-500/10 text-rose-400 border-rose-500/20" : "bg-slate-500/10 text-slate-400 border-slate-50/20"
                          }`}>
                            {a.category}
                          </span>
                        </td>
                        <td className="p-5 text-slate-400 text-xs">
                          {a.pinned ? <span className="text-yellow-500 font-bold uppercase text-[10px] tracking-wider">Yes (Pinned)</span> : "No"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default Dashboard;

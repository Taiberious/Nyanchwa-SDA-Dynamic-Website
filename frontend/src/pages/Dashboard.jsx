import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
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
  FaEdit,
  FaPlusCircle,
  FaSignOutAlt,
  FaTimes,
  FaHome,
  FaEnvelope,
  FaLayerGroup,
  FaImages,
  FaLock,
  FaDownload,
  FaTasks,
  FaHandsHelping
} from "react-icons/fa";
import CommunicationModal from "../components/CommunicationModal";

const allSidebarLinks = [
  { id: "overview", label: "Overview Stats", icon: <FaChartBar />, roles: ["admin", "pastor", "elder", "ministry_leader", "treasurer", "Super Admin", "Pastor", "Elder", "event_coordinator", "event_organizer"] },
  { id: "member_dashboard", label: "My Dashboard", icon: <FaHome />, roles: ["member", "Member"] },
  { id: "member_ministries", label: "My Ministries", icon: <FaLayerGroup />, roles: ["member", "Member"] },
  { id: "member_tasks", label: "My Tasks & Duties", icon: <FaTasks />, roles: ["member", "Member"] },
  { id: "member_downloads", label: "Downloads Library", icon: <FaDownload />, roles: ["member", "Member"] },
  { id: "donations", label: "Tithes & Offerings", icon: <FaMoneyCheckAlt />, roles: ["admin", "pastor", "treasurer", "Super Admin", "Pastor"] },
  { id: "sermons", label: "Sermons Mgmt", icon: <FaVideo />, roles: ["admin", "pastor", "elder", "media_team", "ministry_leader", "Super Admin", "Pastor", "Elder", "Media Team"] },
  { id: "lessons", label: "Sabbath School", icon: <FaBook />, roles: ["admin", "pastor", "elder", "lesson_teacher", "ministry_leader", "Super Admin", "Pastor", "Elder"] },
  { id: "announcements", label: "Announcements", icon: <FaBullhorn />, roles: ["admin", "pastor", "elder", "lesson_teacher", "chorister", "ministry_leader", "Super Admin", "Pastor", "Elder"] },
  { id: "contacts", label: "Contact Messages", icon: <FaEnvelope />, roles: ["admin", "pastor", "Super Admin", "Pastor"] },
  { id: "visit_requests", label: "Visit Requests", icon: <FaEnvelope />, roles: ["admin", "pastor", "Super Admin", "Pastor", "event_coordinator", "event_organizer"] },
  { id: "users", label: "Members Directory", icon: <FaUsers />, roles: ["admin", "pastor", "elder", "Super Admin", "Pastor", "Elder"] },
  { id: "ministries", label: "Ministries Mgmt", icon: <FaLayerGroup />, roles: ["admin", "pastor", "Super Admin", "Pastor"] },
  { id: "gallery", label: "Gallery Mgmt", icon: <FaImages />, roles: ["admin", "pastor", "media_team", "Super Admin", "Pastor", "Media Team"] },
  { id: "music", label: "Music & Choir", icon: <FaBook />, roles: ["admin", "pastor", "chorister", "Super Admin", "Pastor"] },
  { id: "password", label: "Security & Profile", icon: <FaLock />, roles: ["admin", "pastor", "elder", "chorister", "lesson_teacher", "ministry_leader", "treasurer", "media_team", "Super Admin", "Pastor", "Elder", "Media Team", "member", "Member", "event_coordinator", "event_organizer"] },
  { id: "reports", label: "Financial Reports", icon: <FaChartBar />, roles: ["admin", "pastor", "treasurer", "Super Admin", "Pastor"] },
  { id: "view_sermons", label: "View Public Sermons", icon: <FaVideo />, roles: ["admin", "pastor", "elder", "chorister", "lesson_teacher", "ministry_leader", "treasurer", "media_team", "Super Admin", "Pastor", "Elder", "Media Team", "member", "Member"] },
];

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("overview");

  const { theme: dashboardTheme, setTheme: setDashboardTheme } = useTheme();

  const handleThemeChange = (newTheme) => {
    setDashboardTheme(newTheme);
  };

  const themeStyles = {
    dark: {
      "--bg-color": "#090d16",
      "--panel-bg": "#111827",
      "--border-color": "#1f2937",
      "--text-color": "#ffffff",
      "--accent-color": "#10b981",
      "--subtext-color": "#cbd5e1"
    },
    forest: {
      "--bg-color": "#022c22",
      "--panel-bg": "#064e3b",
      "--border-color": "#065f46",
      "--text-color": "#ffffff",
      "--accent-color": "#34d399",
      "--subtext-color": "#d1fae5"
    },
    royal: {
      "--bg-color": "#0b1329",
      "--panel-bg": "#1e293b",
      "--border-color": "#334155",
      "--text-color": "#ffffff",
      "--accent-color": "#10b981",
      "--subtext-color": "#cbd5e1"
    },
    light: {
      "--bg-color": "#ffffff",
      "--panel-bg": "#ffffff",
      "--border-color": "#cbd5e1",
      "--text-color": "#000000",
      "--accent-color": "#059669",
      "--subtext-color": "#475569"
    }
  };

  const currentTheme = themeStyles[dashboardTheme] || themeStyles.light;

  // Global Data lists
  const [stats, setStats] = useState({ members: 0, donations: 0, events: 0, sermons: 0 });
  const [donations, setDonations] = useState([]);
  const [donationsSearch, setDonationsSearch] = useState("");
  const [donationsTypeFilter, setDonationsTypeFilter] = useState("All");
  const [donationsMethodFilter, setDonationsMethodFilter] = useState("All");

  const [tempSearch, setTempSearch] = useState("");
  const [tempType, setTempType] = useState("All");
  const [tempMethod, setTempMethod] = useState("All");

  const handleApplyQueries = () => {
    setDonationsSearch(tempSearch);
    setDonationsTypeFilter(tempType);
    setDonationsMethodFilter(tempMethod);
  };

  const handleResetQueries = () => {
    setTempSearch("");
    setTempType("All");
    setTempMethod("All");
    setDonationsSearch("");
    setDonationsTypeFilter("All");
    setDonationsMethodFilter("All");
  };
  const [sermons, setSermons] = useState([]);
  const [lessons, setLessons] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [users, setUsers] = useState([]);
  const [ministries, setMinistries] = useState([]);
  const [gallery, setGallery] = useState([]);

  // Loaders
  const [loading, setLoading] = useState(true);
  const [actionSuccess, setActionSuccess] = useState("");

  // Forms
  const [galleryForm, setGalleryForm] = useState({ title: "", image: "", description: "" });
  const [ministryForm, setMinistryForm] = useState({
    name: "",
    description: "",
    mission: "",
    meetingSchedule: "",
    contactEmail: "",
    contactPhone: ""
  });
  const [passwordForm, setPasswordForm] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });

  // Music & Choir Coordinator states
  const [hymnSelections, setHymnSelections] = useState([
    { number: "249", title: "Praise Him! Praise Him!", choir: "Youth Choir", sabbathDate: "2026-05-30" },
    { number: "108", title: "Amazing Grace", choir: "Main Church Choir", sabbathDate: "2026-05-30" }
  ]);
  const [choirMembers, setChoirMembers] = useState([
    { name: "John Ogembo", voice: "Tenor", active: true },
    { name: "Vera Nyambane", voice: "Soprano", active: true },
    { name: "Damaris Moraa", voice: "Alto", active: true },
    { name: "Erick Ombati", voice: "Bass", active: true }
  ]);
  const [hymnForm, setHymnForm] = useState({ number: "", title: "", choir: "Youth Choir", sabbathDate: "2026-05-30" });
  const [choirForm, setChoirForm] = useState({ name: "", voice: "Soprano" });

  const handleHymnAdd = (e) => {
    e.preventDefault();
    setHymnSelections([hymnForm, ...hymnSelections]);
    setActionSuccess("Weekly hymn selection updated!");
    setHymnForm({ number: "", title: "", choir: "Youth Choir", sabbathDate: "2026-05-30" });
  };

  const handleChoirMemberAdd = (e) => {
    e.preventDefault();
    setChoirMembers([...choirMembers, { name: choirForm.name, voice: choirForm.voice, active: true }]);
    setActionSuccess("Choir member added successfully!");
    setChoirForm({ name: "", voice: "Soprano" });
  };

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

  const [editingSermonId, setEditingSermonId] = useState(null);
  const [editingLessonId, setEditingLessonId] = useState(null);
  const [editingAnnouncementId, setEditingAnnouncementId] = useState(null);

  const [uploadingFile, setUploadingFile] = useState(false);
  const [uploadError, setUploadError] = useState("");

  const handleLessonFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Check size limit (15MB)
    if (file.size > 15 * 1024 * 1024) {
      setUploadError("File exceeds 15MB size limit.");
      return;
    }

    setUploadingFile(true);
    setUploadError("");

    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("file", file);

      const res = await axios.post("http://localhost:5000/api/upload/lesson", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`
        }
      });

      if (res.data.success) {
        // Construct the server static file URL
        const fileUrl = `http://localhost:5000/uploads/${res.data.file.filename}`;
        setLessonForm(prev => ({ ...prev, pdfLink: fileUrl }));
        setActionSuccess("Lesson document uploaded and linked successfully!");
      } else {
        setUploadError(res.data.message || "Failed to upload file.");
      }
    } catch (err) {
      console.error("Upload error:", err);
      setUploadError(err.response?.data?.message || "Error uploading file to server.");
    } finally {
      setUploadingFile(false);
    }
  };

  const getMonthlyFinances = () => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const monthlyData = {};

    // Initialize last 6 months with 0
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const mName = months[d.getMonth()] + " " + d.getFullYear().toString().substring(2);
      monthlyData[mName] = 0;
    }

    // Populate from donations
    donations.forEach((d) => {
      const date = new Date(d.createdAt || d.date || Date.now());
      const mName = months[date.getMonth()] + " " + date.getFullYear().toString().substring(2);
      if (monthlyData[mName] !== undefined) {
        monthlyData[mName] += d.amount;
      }
    });

    return Object.entries(monthlyData).map(([month, amount]) => ({ month, amount }));
  };

  // Member Specific States (with localStorage persistence)
  const [memberMinistries, setMemberMinistries] = useState(() => {
    const saved = localStorage.getItem("memberMinistries");
    return saved ? JSON.parse(saved) : ["Youth Ministry", "Sabbath School Class 4"];
  });

  const [memberTasks, setMemberTasks] = useState(() => {
    const saved = localStorage.getItem("memberTasks");
    return saved ? JSON.parse(saved) : [
      { id: 1, task: "Divine Worship Ushering Duty", date: "2026-05-30", status: "Pending" },
      { id: 2, task: "Sabbath School Scripture Reading", date: "2026-06-06", status: "Pending" },
      { id: 3, task: "Wednesday Prayer Service Intercession", date: "2026-06-03", status: "Completed" }
    ];
  });

  const [memberTalents, setMemberTalents] = useState(() => {
    return localStorage.getItem("memberTalents") || "Helping with the sound booth and welcoming visitors.";
  });

  const [visitRequests, setVisitRequests] = useState([]);
  const [commsOpen, setCommsOpen] = useState(false);
  const [commsSubject, setCommsSubject] = useState("");
  const [commsMessage, setCommsMessage] = useState("");
  const [commsRecipients, setCommsRecipients] = useState("");

  const checkRole = (allowedRoles, userRole) => {
    if (!userRole) return false;
    const normalizedUserRole = userRole.toLowerCase().replace(/[\s_-]+/g, "");
    const normalizedAllowed = allowedRoles.map(r => r.toLowerCase().replace(/[\s_-]+/g, ""));
    return normalizedAllowed.includes(normalizedUserRole);
  };

  useEffect(() => {
    localStorage.setItem("memberMinistries", JSON.stringify(memberMinistries));
  }, [memberMinistries]);

  useEffect(() => {
    localStorage.setItem("memberTasks", JSON.stringify(memberTasks));
  }, [memberTasks]);

  useEffect(() => {
    if (user) {
      const links = allSidebarLinks.filter(link => checkRole(link.roles, user.role));
      if (links.length > 0 && !links.map(l => l.id).includes(activeTab)) {
        setActiveTab(links[0].id);
      }
    }
  }, [user]);

  useEffect(() => {
    // Redirect if not authorized
    if (!user) {
      navigate("/login");
      return;
    }
    const allowedRoles = [
      "admin", "pastor", "elder", "chorister", "lesson_teacher", "ministry_leader",
      "treasurer", "event_coordinator", "media_team", "Super Admin", "Pastor", "Elder",
      "Media Team", "member", "Member", "super_admin"
    ];
    if (!checkRole(allowedRoles, user.role)) {
      navigate("/");
      return;
    }

    const loadDashboardData = async () => {
      try {
        setLoading(true);
        const headers = { Authorization: `Bearer ${localStorage.getItem("token")}` };

        // 1. Fetch public/general dashboard resources in parallel
        const [sRes, lRes, aRes, mRes, gRes] = await Promise.all([
          axios.get("http://localhost:5000/api/sermons").catch(() => ({ data: [] })),
          axios.get("http://localhost:5000/api/lessons").catch(() => ({ data: [] })),
          axios.get("http://localhost:5000/api/announcements").catch(() => ({ data: [] })),
          axios.get("http://localhost:5000/api/ministries").catch(() => ({ data: [] })),
          axios.get("http://localhost:5000/api/gallery").catch(() => ({ data: [] })),
        ]);

        setSermons(sRes.data || []);
        setLessons(lRes.data || []);
        setAnnouncements(aRes.data || []);
        setMinistries(mRes.data || []);
        setGallery(gRes.data || []);

        let userList = [];
        let donationList = [];

        // 2. Fetch admin/leadership specific data with headers and try/catch boundaries
        const isLeadership = checkRole(["admin", "pastor", "elder", "Super Admin", "Pastor", "Elder", "treasurer", "super_admin"], user.role);
        
        if (isLeadership) {
          // Fetch users list
          if (checkRole(["admin", "pastor", "elder", "Super Admin", "Pastor", "Elder", "super_admin"], user.role)) {
            try {
              const uRes = await axios.get("http://localhost:5000/api/users", { headers });
              userList = uRes.data || [];
              setUsers(userList);
            } catch (e) {
              console.error("Error loading users:", e);
            }
          }

          // Fetch donations list
          if (checkRole(["admin", "pastor", "treasurer", "Super Admin", "Pastor", "super_admin"], user.role)) {
            try {
              const dRes = await axios.get("http://localhost:5000/api/donations", { headers });
              donationList = dRes.data || [];
              setDonations(donationList);
            } catch (e) {
              console.error("Error loading donations:", e);
            }
          }

          // Fetch contact messages
          if (checkRole(["admin", "pastor", "Super Admin", "Pastor", "super_admin"], user.role)) {
            try {
              const cRes = await axios.get("http://localhost:5000/api/contacts", { headers });
              setContacts(cRes.data || []);
            } catch (e) {
              console.error("Error loading contacts:", e);
            }
          }

          // Fetch visit requests
          if (checkRole(["admin", "pastor", "Super Admin", "Pastor", "event_coordinator", "event_organizer", "super_admin"], user.role)) {
            try {
              const vRes = await axios.get("http://localhost:5000/api/visits", { headers });
              setVisitRequests(vRes.data || []);
            } catch (e) {
              console.error("Error loading visit requests:", e);
            }
          }
        }

        // 3. Compute stats dynamically
        const totalAmount = donationList.reduce((acc, curr) => acc + curr.amount, 0);
        setStats({
          members: userList.length || 147,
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

  const handleVisitDelete = async (id) => {
    try {
      const headers = { Authorization: `Bearer ${localStorage.getItem("token")}` };
      await axios.delete(`http://localhost:5000/api/visits/${id}`, { headers });
      setVisitRequests(visitRequests.filter(v => v._id !== id));
      setActionSuccess("Visit request deleted successfully.");
    } catch (err) {
      console.error("Error deleting visit request:", err);
    }
  };

  // Handle Sermon Creation
  const handleSermonAdd = async (e) => {
    e.preventDefault();
    setActionSuccess("");
    try {
      const headers = { Authorization: `Bearer ${localStorage.getItem("token")}` };
      if (editingSermonId) {
        const response = await axios.put(`http://localhost:5000/api/sermons/${editingSermonId}`, sermonForm, { headers });
        if (response.data.success) {
          setActionSuccess("Sermon updated successfully!");
          setSermons(sermons.map(s => s._id === editingSermonId ? response.data.sermon : s));
          setEditingSermonId(null);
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
      } else {
        const response = await axios.post("http://localhost:5000/api/sermons", sermonForm, { headers });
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
      const headers = { Authorization: `Bearer ${localStorage.getItem("token")}` };
      const questionsArray = typeof lessonForm.discussionQuestions === "string"
        ? lessonForm.discussionQuestions
            .split("\n")
            .map((q) => q.trim())
            .filter((q) => q.length > 0)
        : lessonForm.discussionQuestions;

      const payload = {
        ...lessonForm,
        discussionQuestions: questionsArray,
      };

      if (editingLessonId) {
        const response = await axios.put(`http://localhost:5000/api/lessons/${editingLessonId}`, payload, { headers });
        if (response.data.success) {
          setActionSuccess("Sabbath School lesson updated successfully!");
          setLessons(lessons.map(l => l._id === editingLessonId ? response.data.lesson : l));
          setEditingLessonId(null);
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
      } else {
        const response = await axios.post("http://localhost:5000/api/lessons", payload, { headers });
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
      const headers = { Authorization: `Bearer ${localStorage.getItem("token")}` };
      if (editingAnnouncementId) {
        const response = await axios.put(`http://localhost:5000/api/announcements/${editingAnnouncementId}`, announcementForm, { headers });
        if (response.data.success) {
          setActionSuccess("Announcement updated successfully!");
          setAnnouncements(announcements.map(a => a._id === editingAnnouncementId ? response.data.announcement : a));
          setEditingAnnouncementId(null);
          setAnnouncementForm({
            title: "",
            message: "",
            category: "Regular",
            pinned: false,
            expiryDate: "",
          });
        }
      } else {
        const response = await axios.post("http://localhost:5000/api/announcements", announcementForm, { headers });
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
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Handle Gallery Creation
  const handleGalleryAdd = async (e) => {
    e.preventDefault();
    setActionSuccess("");
    try {
      const headers = { Authorization: `Bearer ${localStorage.getItem("token")}` };
      const response = await axios.post("http://localhost:5000/api/gallery", galleryForm, { headers });
      if (response.data.success) {
        setActionSuccess("Gallery image added successfully!");
        setGallery([response.data.item, ...gallery]);
        setGalleryForm({ title: "", image: "", description: "" });
      }
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Error adding image");
    }
  };

  // Handle Gallery Delete
  const handleGalleryDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this image?")) return;
    try {
      const headers = { Authorization: `Bearer ${localStorage.getItem("token")}` };
      await axios.delete(`http://localhost:5000/api/gallery/${id}`, { headers });
      setGallery(gallery.filter(item => item._id !== id));
      setActionSuccess("Gallery image deleted successfully!");
    } catch (error) {
      console.error(error);
    }
  };

  // Handle Ministry Creation
  const handleMinistryAdd = async (e) => {
    e.preventDefault();
    setActionSuccess("");
    try {
      const headers = { Authorization: `Bearer ${localStorage.getItem("token")}` };
      const slug = ministryForm.name.toLowerCase().replace(/ /g, "-").replace(/[^\w-]+/g, "");
      const response = await axios.post("http://localhost:5000/api/ministries", { ...ministryForm, slug }, { headers });
      setActionSuccess("Ministry created successfully!");
      setMinistries([...ministries, response.data]);
      setMinistryForm({ name: "", description: "", mission: "", meetingSchedule: "", contactEmail: "", contactPhone: "" });
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Error creating ministry");
    }
  };

  // Handle Ministry Delete
  const handleMinistryDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this ministry?")) return;
    try {
      const headers = { Authorization: `Bearer ${localStorage.getItem("token")}` };
      await axios.delete(`http://localhost:5000/api/ministries/${id}`, { headers });
      setMinistries(ministries.filter(m => m._id !== id));
      setActionSuccess("Ministry deleted successfully!");
    } catch (error) {
      console.error(error);
    }
  };

  // Handle User Role Promotion
  const handleUserRoleChange = async (userId, newRole) => {
    try {
      const headers = { Authorization: `Bearer ${localStorage.getItem("token")}` };
      await axios.put(`http://localhost:5000/api/users/${userId}/role`, { role: newRole }, { headers });
      setUsers(users.map(u => u._id === userId ? { ...u, role: newRole } : u));
      setActionSuccess("User role updated successfully!");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Error updating role");
    }
  };

  // Handle User Deletion
  const handleUserDelete = async (userId) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      const headers = { Authorization: `Bearer ${localStorage.getItem("token")}` };
      await axios.delete(`http://localhost:5000/api/users/${userId}`, { headers });
      setUsers(users.filter(u => u._id !== userId));
      setActionSuccess("User deleted successfully!");
    } catch (error) {
      console.error(error);
    }
  };

  // Handle Sermon Deletion
  const handleSermonDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this sermon?")) return;
    try {
      const headers = { Authorization: `Bearer ${localStorage.getItem("token")}` };
      await axios.delete(`http://localhost:5000/api/sermons/${id}`, { headers });
      setSermons(sermons.filter(s => s._id !== id));
      setActionSuccess("Sermon deleted successfully!");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Error deleting sermon");
    }
  };

  // Handle Sabbath School Booklet Deletion
  const handleLessonDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this lesson booklet?")) return;
    try {
      const headers = { Authorization: `Bearer ${localStorage.getItem("token")}` };
      await axios.delete(`http://localhost:5000/api/lessons/${id}`, { headers });
      setLessons(lessons.filter(l => l._id !== id));
      setActionSuccess("Lesson booklet deleted successfully!");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Error deleting lesson booklet");
    }
  };

  // Handle Announcement Deletion
  const handleAnnouncementDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this announcement?")) return;
    try {
      const headers = { Authorization: `Bearer ${localStorage.getItem("token")}` };
      await axios.delete(`http://localhost:5000/api/announcements/${id}`, { headers });
      setAnnouncements(announcements.filter(a => a._id !== id));
      setActionSuccess("Announcement deleted successfully!");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Error deleting announcement");
    }
  };

  // Handle Password Update
  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setActionSuccess("");
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert("New passwords do not match!");
      return;
    }
    try {
      const headers = { Authorization: `Bearer ${localStorage.getItem("token")}` };
      await axios.put("http://localhost:5000/api/users/change-password", {
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword
      }, { headers });
      setActionSuccess("Password changed successfully!");
      setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (error) {
      alert(error.response?.data?.message || "Error updating password");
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

  const filteredDonations = donations.filter((d) => {
    const matchesSearch =
      d.name?.toLowerCase().includes(donationsSearch.toLowerCase()) ||
      d.email?.toLowerCase().includes(donationsSearch.toLowerCase()) ||
      d.phone?.toLowerCase().includes(donationsSearch.toLowerCase()) ||
      (d.transactionId && d.transactionId.toLowerCase().includes(donationsSearch.toLowerCase()));
      
    const matchesType = donationsTypeFilter === "All" || d.type === donationsTypeFilter;
    const matchesMethod = donationsMethodFilter === "All" || d.method === donationsMethodFilter;

    return matchesSearch && matchesType && matchesMethod;
  });

  const sidebarLinks = allSidebarLinks.filter(link => checkRole(link.roles, user.role));

  return (
    <div 
      style={currentTheme}
      className={`min-h-screen flex flex-col md:flex-row transition-all duration-300 theme-custom-${dashboardTheme}`}
    >
      <style>{`
        .theme-custom-${dashboardTheme} {
          background-color: var(--bg-color) !important;
          color: var(--text-color) !important;
        }
        .theme-custom-${dashboardTheme} .bg-slate-950 {
          background-color: var(--bg-color) !important;
        }
        .theme-custom-${dashboardTheme} .bg-slate-900 {
          background-color: var(--panel-bg) !important;
        }
        .theme-custom-${dashboardTheme} .border-slate-800,
        .theme-custom-${dashboardTheme} .border-slate-850 {
          border-color: var(--border-color) !important;
        }
        .theme-custom-${dashboardTheme} .divide-slate-800 > * + * {
          border-color: var(--border-color) !important;
        }
        .theme-custom-${dashboardTheme} .text-slate-100 {
          color: var(--text-color) !important;
        }
        .theme-custom-${dashboardTheme} .text-slate-400 {
          color: var(--subtext-color) !important;
        }
        .theme-custom-${dashboardTheme} .text-yellow-500 {
          color: var(--accent-color) !important;
        }
        .theme-custom-${dashboardTheme} .bg-yellow-500 {
          background-color: var(--accent-color) !important;
        }
        .theme-custom-${dashboardTheme} .text-white {
          color: var(--text-color) !important;
        }
        .theme-custom-${dashboardTheme} .hover\\:bg-yellow-600:hover {
          background-color: var(--accent-color) !important;
          opacity: 0.9;
        }
        .theme-custom-${dashboardTheme} select.bg-slate-950,
        .theme-custom-${dashboardTheme} input.bg-slate-950,
        .theme-custom-${dashboardTheme} textarea.bg-slate-950,
        .theme-custom-${dashboardTheme} .bg-slate-950 select,
        .theme-custom-${dashboardTheme} .bg-slate-950 input,
        .theme-custom-${dashboardTheme} .bg-slate-950 textarea {
          background-color: ${dashboardTheme === "light" ? "#ffffff" : "#111827"} !important;
          border: 2px solid var(--border-color) !important;
          color: var(--text-color) !important;
        }
        /* Readable Font Weight and Contrast for Tables */
        .theme-custom-${dashboardTheme} th,
        .theme-custom-${dashboardTheme} td {
          color: var(--text-color) !important;
          font-weight: 600 !important;
        }
        .theme-custom-${dashboardTheme} th {
          background-color: ${dashboardTheme === "light" ? "#f8fafc" : "#1f2937"} !important;
          border-bottom: 2px solid var(--border-color) !important;
        }
        /* Readable font weights globally in dashboard */
        .theme-custom-${dashboardTheme} p,
        .theme-custom-${dashboardTheme} span,
        .theme-custom-${dashboardTheme} label,
        .theme-custom-${dashboardTheme} li {
          color: var(--text-color) !important;
          font-weight: 550 !important;
        }
        /* Keep alert success and error messages readable with appropriate text colors */
        .theme-custom-${dashboardTheme} .bg-emerald-500\\/20 span,
        .theme-custom-${dashboardTheme} .bg-emerald-500\\/20 p,
        .theme-custom-${dashboardTheme} .text-emerald-300 {
          color: #10b981 !important;
        }
      `}</style>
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
                  if (link.id === "view_sermons") {
                    navigate("/media-team");
                  } else {
                    setActiveTab(link.id);
                    setActionSuccess("");
                  }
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
                { label: "Verified Members", val: stats.members, icon: <FaUsers className="text-yellow-500" />, tab: "users" },
                { label: "Total Tithes & Offerings", val: `KSh ${stats.donations.toLocaleString()}`, icon: <FaMoneyCheckAlt className="text-emerald-500" />, tab: "donations" },
                { label: "Active Sermons", val: stats.sermons, icon: <FaVideo className="text-blue-500" />, tab: "sermons" },
                { label: "Pinned Notice board Alerts", val: announcements.length, icon: <FaBullhorn className="text-rose-500" />, tab: "announcements" },
              ].map((stat, idx) => (
                <div 
                  key={idx} 
                  onClick={() => {
                    const hasAccess = sidebarLinks.some(link => link.id === stat.tab);
                    if (hasAccess) {
                      setActiveTab(stat.tab);
                    } else if (stat.tab === "sermons") {
                      navigate("/media-team");
                    }
                  }}
                  className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4 cursor-pointer hover:border-slate-600 active:scale-98 transition-all duration-200"
                >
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
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-black tracking-tight">Tithes & Offerings Tracker</h1>
                <p className="text-slate-400 text-sm mt-1 font-medium">Complete financial records submitted via M-Pesa STK push, Bank Transfer, and Cards.</p>
              </div>
              <div className="bg-slate-900 border border-slate-800 px-6 py-4 rounded-2xl flex flex-col items-end">
                <span className="text-[10px] text-slate-500 font-black uppercase tracking-wider">Filtered Volume</span>
                <span className="text-2xl font-black text-emerald-400 mt-1">KSh {filteredDonations.reduce((acc, curr) => acc + curr.amount, 0).toLocaleString()}</span>
              </div>
            </div>

            {/* Search & Query Filters */}
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
              <div className="space-y-1">
                <label className="text-[9px] font-black uppercase tracking-wider text-slate-500">Search Contributor</label>
                <input
                  type="text"
                  placeholder="Name, email, phone, txn ref..."
                  value={tempSearch}
                  onChange={(e) => setTempSearch(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-xs text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-black uppercase tracking-wider text-slate-500">Offering Type</label>
                <select
                  value={tempType}
                  onChange={(e) => setTempType(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-xs text-white cursor-pointer"
                >
                  <option value="All">All Types</option>
                  <option value="Tithe">Tithe</option>
                  <option value="Offering">Offering</option>
                  <option value="Thanksgiving">Thanksgiving</option>
                  <option value="Building Fund">Building Fund</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-black uppercase tracking-wider text-slate-500">Payment Method</label>
                <select
                  value={tempMethod}
                  onChange={(e) => setTempMethod(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-xs text-white cursor-pointer"
                >
                  <option value="All">All Methods</option>
                  <option value="M-Pesa">M-Pesa</option>
                  <option value="Card">Card</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                </select>
              </div>

              <div className="flex self-end h-[42px] gap-2">
                <button
                  type="button"
                  onClick={handleApplyQueries}
                  className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-slate-950 rounded-xl text-xs font-bold transition active:scale-95 cursor-pointer uppercase tracking-wider"
                >
                  Run Query
                </button>
                <button
                  type="button"
                  onClick={handleResetQueries}
                  className="flex-1 bg-slate-850 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-350 rounded-xl text-xs font-bold transition active:scale-95 cursor-pointer"
                >
                  Reset Queries
                </button>
              </div>
            </div>

            {/* Safaricom Daraja STK Integration Guide */}
            <div className="bg-emerald-950/20 border border-emerald-900/40 p-6 rounded-3xl space-y-4">
              <h3 className="text-sm font-bold text-emerald-400 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Safaricom M-Pesa Daraja Webhook & Callback Pipeline
              </h3>
              <p className="text-xs text-slate-350 leading-relaxed">
                The church portal backend features active webhook support at <code>/api/donations/callback</code>. Safaricom sandbox or live servers invoke this endpoint automatically upon completion of user STK PIN entry. Transaction balances, auditor records, and member dashboards calculate instantly when Safaricom completes processing.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[10px] text-slate-405 bg-slate-950/60 p-4 rounded-xl border border-slate-850">
                <p><strong>Configured Webhook URL:</strong> <code>https://&lt;your-domain&gt;/api/donations/callback</code></p>
                <p><strong>Database Pipeline:</strong> Automatic Mongoose indexing for instant dashboard aggregations.</p>
              </div>
            </div>

            {/* Table */}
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
                    {filteredDonations.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="p-10 text-center text-slate-500 font-semibold">
                          No matching donation transactions found for active search query.
                        </td>
                      </tr>
                    ) : (
                      filteredDonations.map((d) => (
                        <tr key={d._id} className="hover:bg-slate-800/40 transition">
                          <td className="p-5">
                            <p className="font-bold text-white">{d.name}</p>
                            <span className="text-[10px] text-slate-400">{d.email}</span>
                          </td>
                          <td className="p-5 font-semibold text-yellow-500">{d.type}</td>
                          <td className="p-5">
                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                              d.method === "M-Pesa"
                                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                                : d.method === "Card"
                                ? "bg-violet-500/10 text-violet-400 border border-violet-500/20"
                                : "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                            }`}>
                              {d.method}
                            </span>
                          </td>
                          <td className="p-5 font-mono text-xs text-slate-350">{d.phone || d.transactionId || "N/A"}</td>
                          <td className="p-5 text-right font-black text-white">KSh {d.amount.toLocaleString()}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === "sermons" && (
          <div className="grid lg:grid-cols-5 gap-12 items-start">
            {/* Form to add/edit sermon */}
            <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6">
              <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                <FaPlusCircle className="text-yellow-500" /> {editingSermonId ? "Edit Sermon Details" : "Publish New Sermon"}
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

                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-slate-950 py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition shadow-md active:scale-95 duration-200 cursor-pointer"
                  >
                    {editingSermonId ? "Save Changes" : "Publish Sermon"}
                  </button>
                  {editingSermonId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingSermonId(null);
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
                      }}
                      className="px-6 border border-slate-850 hover:bg-slate-850 text-slate-400 py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* List Table of Sermons */}
            <div className="lg:col-span-3 space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold tracking-tight">Active Sermon Library</h2>
                <button
                  onClick={() => navigate("/media-team")}
                  className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-2 cursor-pointer transition shadow"
                >
                  <FaVideo /> View Public Page
                </button>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px] font-black tracking-wider bg-slate-950">
                      <th className="p-5">Title & Preacher</th>
                      <th className="p-5">Category</th>
                      <th className="p-5">Media Links</th>
                      <th className="p-5 text-right">Actions</th>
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
                          {s.youtubeLink && (
                            <a 
                              href={s.youtubeLink} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="px-2 py-0.5 rounded bg-red-500/10 hover:bg-red-500 hover:text-white text-red-400 text-[10px] uppercase font-bold border border-red-500/20 transition cursor-pointer"
                            >
                              Watch Video
                            </a>
                          )}
                          {s.audioLink && (
                            <a 
                              href={s.audioLink} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="px-2 py-0.5 rounded bg-blue-500/10 hover:bg-blue-500 hover:text-white text-blue-400 text-[10px] uppercase font-bold border border-blue-500/20 transition cursor-pointer"
                            >
                              Listen Audio
                            </a>
                          )}
                        </td>
                        <td className="p-5 text-right space-x-2">
                          <button
                            onClick={() => {
                              setCommsRecipients("");
                              setCommsSubject(`New Sermon Published: ${s.title}`);
                              setCommsMessage(`Dear Members,\n\nWe have published a new sermon titled "${s.title}" preached by ${s.preacher}.\n\nCategory: ${s.category}\n\nWatch it online or review it in the media team section.\n\nBlessings,\nNyanchwa Church.`);
                              setCommsOpen(true);
                            }}
                            className="p-2 text-emerald-500 hover:text-white hover:bg-emerald-500/10 rounded-xl transition cursor-pointer inline-flex items-center justify-center font-bold"
                            title="Broadcast Sermon"
                          >
                            📢
                          </button>
                          <button
                            onClick={() => {
                              setEditingSermonId(s._id);
                              setSermonForm({
                                title: s.title || "",
                                preacher: s.preacher || "",
                                category: s.category || "Divine Worship",
                                youtubeLink: s.youtubeLink || "",
                                audioLink: s.audioLink || "",
                                pdfLink: s.pdfLink || "",
                                description: s.description || "",
                                image: s.image || "https://images.unsplash.com/photo-1519491050282-cf00c82424b4",
                              });
                            }}
                            className="p-2 text-yellow-500 hover:text-white hover:bg-yellow-500/10 rounded-xl transition cursor-pointer inline-flex items-center justify-center"
                            title="Edit Sermon"
                          >
                            <FaEdit size={14} />
                          </button>
                          <button
                            onClick={() => handleSermonDelete(s._id)}
                            className="p-2 text-rose-500 hover:text-white hover:bg-rose-500/10 rounded-xl transition cursor-pointer inline-flex items-center justify-center"
                            title="Delete Sermon"
                          >
                            <FaTrash size={14} />
                          </button>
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
            {/* Form to add/edit Sabbath School Lesson */}
            <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6">
              <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                <FaPlusCircle className="text-yellow-500" /> {editingLessonId ? "Edit Booklet Details" : "Weekly booklet Creator"}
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

                <div className="space-y-2 border border-dashed border-slate-800 p-4 rounded-2xl bg-slate-950/45">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">Sabbath School Lesson PDF / Word Document</label>
                  <div className="flex flex-col gap-3">
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleLessonFileUpload}
                      className="text-xs text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-black file:bg-yellow-500 file:text-slate-950 hover:file:bg-yellow-600 transition cursor-pointer"
                    />
                    
                    {uploadingFile && (
                      <p className="text-xs text-yellow-500 animate-pulse font-semibold">Uploading document to server...</p>
                    )}
                    {uploadError && (
                      <p className="text-xs text-red-400 font-semibold">{uploadError}</p>
                    )}
                    
                    <div className="text-center text-[10px] text-slate-700 font-bold uppercase py-1 border-t border-slate-900/50">— OR ENTER URL MANUALLY —</div>
                    
                    <input
                      type="text"
                      placeholder="Or paste external document URL..."
                      value={lessonForm.pdfLink}
                      onChange={(e) => setLessonForm({ ...lessonForm, pdfLink: e.target.value })}
                      className="w-full p-3 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-xs"
                    />
                  </div>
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

                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-slate-950 py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition shadow-md active:scale-95 duration-200 cursor-pointer"
                  >
                    {editingLessonId ? "Save Changes" : "Publish Booklet Page"}
                  </button>
                  {editingLessonId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingLessonId(null);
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
                      }}
                      className="px-6 border border-slate-850 hover:bg-slate-850 text-slate-400 py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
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
                      <th className="p-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {lessons.map((l) => (
                      <tr key={l._id} className="hover:bg-slate-850 transition">
                        <td className="p-5 font-bold text-white">{l.title}</td>
                        <td className="p-5 text-yellow-500 font-semibold">{l.quarter}</td>
                        <td className="p-5 text-slate-400 font-mono text-xs">{l.date}</td>
                        <td className="p-5 text-right space-x-2">
                          <button
                            onClick={() => {
                              setEditingLessonId(l._id);
                              setLessonForm({
                                title: l.title || "",
                                quarter: l.quarter || "Q2 2026",
                                memoryVerse: l.memoryVerse || "",
                                memoryVerseReference: l.memoryVerseReference || "",
                                studyGuide: l.studyGuide || "",
                                discussionQuestions: Array.isArray(l.discussionQuestions) 
                                  ? l.discussionQuestions.join("\n") 
                                  : (l.discussionQuestions || ""),
                                pdfLink: l.pdfLink || "",
                                date: l.date ? l.date.substring(0, 10) : "2026-05-23",
                              });
                            }}
                            className="p-2 text-yellow-500 hover:text-white hover:bg-yellow-500/10 rounded-xl transition cursor-pointer inline-flex items-center justify-center"
                            title="Edit Lesson"
                          >
                            <FaEdit size={14} />
                          </button>
                          <button
                            onClick={() => {
                              setCommsRecipients("");
                              setCommsSubject(`Sabbath School Lesson: ${l.title}`);
                              setCommsMessage(`Dear Members,\n\nOur Sabbath School study guide page for "${l.title}" (${l.quarter}) is available. Study Date: ${l.date}.\n\nMemory Verse:\n"${l.memoryVerse}"\n\nStudy daily and prepare for Saturday school!`);
                              setCommsOpen(true);
                            }}
                            className="p-2 text-emerald-500 hover:text-white hover:bg-emerald-500/10 rounded-xl transition cursor-pointer inline-flex items-center justify-center font-bold"
                            title="Broadcast Lesson"
                          >
                            📢
                          </button>
                          <button
                            onClick={() => handleLessonDelete(l._id)}
                            className="p-2 text-rose-500 hover:text-white hover:bg-rose-500/10 rounded-xl transition cursor-pointer inline-flex items-center justify-center"
                            title="Delete Lesson"
                          >
                            <FaTrash size={14} />
                          </button>
                        </td>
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
            {/* Form to add/edit announcement */}
            <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6">
              <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                <FaPlusCircle className="text-yellow-500" /> {editingAnnouncementId ? "Edit Notice Board Alert" : "Pin Notice Board Alert"}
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

                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-slate-950 py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition shadow-md active:scale-95 duration-200 cursor-pointer"
                  >
                    {editingAnnouncementId ? "Save Changes" : "Pin Announcement Notice"}
                  </button>
                  {editingAnnouncementId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingAnnouncementId(null);
                        setAnnouncementForm({
                          title: "",
                          message: "",
                          category: "Regular",
                          pinned: false,
                          expiryDate: "",
                        });
                      }}
                      className="px-6 border border-slate-850 hover:bg-slate-850 text-slate-400 py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* List Table of Announcements */}
            <div className="lg:col-span-3 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h2 className="text-xl font-bold tracking-tight">Pinned Notice Board Notices</h2>
                <button
                  onClick={() => {
                    setCommsRecipients("");
                    setCommsSubject("Nyanchwa Church Announcement");
                    setCommsMessage("Hello,\n\nPlease read our weekly announcement bulletins.");
                    setCommsOpen(true);
                  }}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3.5 py-2 rounded-xl transition cursor-pointer"
                >
                  📢 Broadcast Notice via Email/SMS
                </button>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px] font-black tracking-wider bg-slate-950">
                      <th className="p-5">Notice Detail</th>
                      <th className="p-5">Category</th>
                      <th className="p-5">Pinned Status</th>
                      <th className="p-5 text-right">Actions</th>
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
                        <td className="p-5 text-right space-x-2">
                          <button
                            onClick={() => {
                              setCommsRecipients("");
                              setCommsSubject(`Notice Alert: ${a.title}`);
                              setCommsMessage(`Dear Members,\n\nWe have posted a new church announcement:\n\nTitle: ${a.title}\n\nMessage: ${a.message}\n\nBlessings,\nNyanchwa Church Board.`);
                              setCommsOpen(true);
                            }}
                            className="p-2 text-emerald-500 hover:text-white hover:bg-emerald-500/10 rounded-xl transition cursor-pointer inline-flex items-center justify-center font-bold"
                            title="Broadcast Notice"
                          >
                            📢
                          </button>
                          <button
                            onClick={() => {
                              setEditingAnnouncementId(a._id);
                              setAnnouncementForm({
                                title: a.title || "",
                                message: a.message || "",
                                category: a.category || "Regular",
                                pinned: a.pinned || false,
                                expiryDate: a.expiryDate ? a.expiryDate.substring(0, 10) : "",
                              });
                            }}
                            className="p-2 text-yellow-500 hover:text-white hover:bg-yellow-500/10 rounded-xl transition cursor-pointer inline-flex items-center justify-center"
                            title="Edit Notice"
                          >
                            <FaEdit size={14} />
                          </button>
                          <button
                            onClick={() => handleAnnouncementDelete(a._id)}
                            className="p-2 text-rose-500 hover:text-white hover:bg-rose-500/10 rounded-xl transition cursor-pointer inline-flex items-center justify-center"
                            title="Delete Notice"
                          >
                            <FaTrash size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === "reports" && (
          <div className="space-y-10">
            <div>
              <h1 className="text-3xl font-black tracking-tight">System & Financial Reports</h1>
              <p className="text-slate-400 text-sm mt-1">Detailed summaries, audits, and analysis of church activities and donations.</p>
            </div>

            {/* Financial Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-4">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Tithes Total</span>
                <h3 className="text-3xl font-black text-yellow-500">
                  KSh {donations.filter(d => d.type?.toLowerCase() === "tithe").reduce((acc, curr) => acc + curr.amount, 0).toLocaleString()}
                </h3>
                <p className="text-xs text-slate-500">Total tithe funds collected from verified members.</p>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-4">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Offerings Total</span>
                <h3 className="text-3xl font-black text-emerald-500">
                  KSh {donations.filter(d => d.type?.toLowerCase() === "offering").reduce((acc, curr) => acc + curr.amount, 0).toLocaleString()}
                </h3>
                <p className="text-xs text-slate-500">Sabbath school, divine worship, and general offerings.</p>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-4">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Other Donations</span>
                <h3 className="text-3xl font-black text-violet-500">
                  KSh {donations.filter(d => !["tithe", "offering"].includes(d.type?.toLowerCase())).reduce((acc, curr) => acc + curr.amount, 0).toLocaleString()}
                </h3>
                <p className="text-xs text-slate-500">Building funds, camp meetings, and thanksgiving gifts.</p>
              </div>
            </div>

            {/* Charts & Visual Distribution Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Column 1 & 2: Monthly Giving Trend SVG Chart */}
              <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold text-white tracking-tight">Monthly Giving Trend</h3>
                  <span className="text-[10px] text-slate-500 font-bold uppercase bg-slate-950 px-3 py-1.5 rounded-full border border-slate-850">Last 6 Months (KSh)</span>
                </div>
                
                <div className="h-64 flex items-end justify-between gap-3 pt-6 border-b border-l border-slate-800/80 pl-4 pb-2 relative">
                  {/* Grid background lines */}
                  <div className="absolute left-4 right-0 top-6 border-t border-slate-800/50 border-dashed text-[8px] text-slate-600"></div>
                  <div className="absolute left-4 right-0 top-1/2 border-t border-slate-800/50 border-dashed text-[8px] text-slate-600"></div>
                  
                  {(() => {
                    const monthlyFinances = getMonthlyFinances();
                    const maxVal = Math.max(...monthlyFinances.map(m => m.amount)) || 1000;
                    
                    return monthlyFinances.map((item, idx) => {
                      const percentHeight = Math.min(100, Math.max(8, Math.round((item.amount / maxVal) * 100)));
                      return (
                        <div key={idx} className="flex-1 flex flex-col items-center group relative h-full justify-end">
                          {/* Tooltip on Hover */}
                          <div className="absolute bottom-full mb-2 bg-slate-950 border border-slate-800 text-white text-[10px] font-bold py-2 px-3 rounded-xl opacity-0 group-hover:opacity-100 transition duration-200 pointer-events-none shadow-lg z-20 whitespace-nowrap">
                            KSh {item.amount.toLocaleString()}
                          </div>
                          {/* Columns bar graph */}
                          <div 
                            style={{ height: `${percentHeight}%` }} 
                            className="w-full max-w-[40px] rounded-t-xl bg-gradient-to-t from-yellow-600/40 to-yellow-500 hover:to-yellow-400 transition-all duration-350 shadow-[0_0_15px_rgba(234,179,8,0.15)] hover:shadow-[0_0_25px_rgba(234,179,8,0.45)] cursor-pointer"
                          ></div>
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-3">{item.month}</span>
                        </div>
                      );
                    });
                  })()}
                </div>
              </div>

              {/* Column 3: Finance Distribution percentage bars */}
              <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6">
                <h3 className="text-xl font-bold text-white tracking-tight">Distribution Ratio</h3>
                <div className="space-y-6">
                  {[
                    { label: "Tithes", amount: donations.filter(d => d.type?.toLowerCase() === "tithe").reduce((acc, curr) => acc + curr.amount, 0), color: "bg-yellow-500" },
                    { label: "Offerings", amount: donations.filter(d => d.type?.toLowerCase() === "offering").reduce((acc, curr) => acc + curr.amount, 0), color: "bg-emerald-500" },
                    { label: "Other Funds", amount: donations.filter(d => !["tithe", "offering"].includes(d.type?.toLowerCase())).reduce((acc, curr) => acc + curr.amount, 0), color: "bg-violet-500" }
                  ].map((item, idx) => {
                    const total = donations.reduce((acc, curr) => acc + curr.amount, 0) || 1;
                    const percent = Math.round((item.amount / total) * 100);
                    return (
                      <div key={idx} className="space-y-2">
                        <div className="flex justify-between text-xs font-bold text-slate-350">
                          <span>{item.label} ({percent}%)</span>
                          <span>KSh {item.amount.toLocaleString()}</span>
                        </div>
                        <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-850">
                          <div className={`h-full ${item.color} rounded-full transition-all duration-500`} style={{ width: `${percent}%` }}></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Pinned Alerts & Communications */}
            <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6">
              <h3 className="text-xl font-bold text-white tracking-tight">Communication & Noticeboard Summaries</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div 
                  onClick={() => {
                    if (sidebarLinks.some(link => link.id === "announcements")) {
                      setActiveTab("announcements");
                    }
                  }}
                  className="bg-slate-950 p-6 rounded-2xl border border-slate-850 cursor-pointer hover:border-slate-600 transition active:scale-98"
                >
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Total Announcements</span>
                  <span className="text-3xl font-black text-white mt-1 block">{announcements.length}</span>
                  <span className="text-[10px] text-slate-500 block mt-2">
                    {announcements.filter(a => a.pinned).length} pinned active noticeboard alerts.
                  </span>
                </div>
                <div 
                  onClick={() => {
                    if (sidebarLinks.some(link => link.id === "sermons")) {
                      setActiveTab("sermons");
                    } else {
                      navigate("/media-team");
                    }
                  }}
                  className="bg-slate-950 p-6 rounded-2xl border border-slate-850 cursor-pointer hover:border-slate-600 transition active:scale-98"
                >
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Sermon Library</span>
                  <span className="text-3xl font-black text-white mt-1 block">{sermons.length}</span>
                  <span className="text-[10px] text-slate-500 block mt-2">
                    Published sermon media streaming and library assets.
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "contacts" && (
          <div className="space-y-10">
            <div>
              <h1 className="text-3xl font-black tracking-tight">Public Contact Messages</h1>
              <p className="text-slate-400 text-sm mt-1">Queries, feedback, and support inquiries received from visitors.</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px] font-black tracking-wider bg-slate-950">
                      <th className="p-5">Sender</th>
                      <th className="p-5">Subject</th>
                      <th className="p-5">Message</th>
                      <th className="p-5">Date Received</th>
                      <th className="p-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {contacts.map((c) => (
                      <tr key={c._id} className="hover:bg-slate-850 transition">
                        <td className="p-5">
                          <p className="font-bold text-white">{c.name}</p>
                          <p className="text-xs text-slate-400 font-mono">{c.email}</p>
                        </td>
                        <td className="p-5 font-semibold text-slate-200">
                          {c.subject || "No Subject"}
                        </td>
                        <td className="p-5 text-slate-300 text-xs max-w-md leading-relaxed whitespace-pre-wrap">
                          {c.message}
                        </td>
                        <td className="p-5 text-slate-500 text-xs">
                          {c.createdAt ? new Date(c.createdAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit"
                          }) : "N/A"}
                        </td>
                        <td className="p-5 text-right">
                          <button
                            onClick={() => {
                              setCommsRecipients(c.email || "");
                              setCommsSubject(`Reply: ${c.subject || "Your message to Nyanchwa Church"}`);
                              setCommsMessage(`Hello ${c.name},\n\nRegarding your message:\n"${c.message}"\n\n[Reply content here]`);
                              setCommsOpen(true);
                            }}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3.5 py-2.5 rounded-xl transition cursor-pointer inline-flex items-center gap-1.5"
                          >
                            Reply Info
                          </button>
                        </td>
                      </tr>
                    ))}
                    {contacts.length === 0 && (
                      <tr>
                        <td colSpan="4" className="text-center py-10 text-slate-500">
                          No contact messages received.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
        {activeTab === "users" && (
          <div className="space-y-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-black tracking-tight">Members Directory & Role Promotion</h1>
                <p className="text-slate-400 text-sm mt-1">Manage user access privileges, promote members, or remove accounts.</p>
              </div>
              <button
                onClick={() => {
                  setCommsRecipients("");
                  setCommsSubject("Broadcast Message to All Church Members");
                  setCommsMessage("Hello Nyanchwa Church Family,\n\n[Insert message details]");
                  setCommsOpen(true);
                }}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition cursor-pointer inline-flex items-center gap-1.5"
              >
                📢 Broadcast to All Members
              </button>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px] font-black tracking-wider bg-slate-950">
                      <th className="p-5">Name & Email</th>
                      <th className="p-5">Verified</th>
                      <th className="p-5">Assigned Role</th>
                      <th className="p-5">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {users.map((u) => (
                      <tr key={u._id} className="hover:bg-slate-850 transition">
                        <td className="p-5">
                          <p className="font-bold text-white">{u.name}</p>
                          <p className="text-xs text-slate-400 font-mono">{u.email}</p>
                        </td>
                        <td className="p-5">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            u.isVerified ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
                          }`}>
                            {u.isVerified ? "Yes" : "Pending"}
                          </span>
                        </td>
                        <td className="p-5">
                          <select
                            value={u.role}
                            onChange={(e) => handleUserRoleChange(u._id, e.target.value)}
                            className="bg-slate-950 text-white text-xs font-semibold px-3 py-2 rounded-xl border border-slate-800 focus:border-yellow-500 outline-none transition cursor-pointer"
                          >
                            <option value="member">Regular Member</option>
                            <option value="super_admin">Super Admin</option>
                            <option value="admin">System Admin</option>
                            <option value="pastor">Pastor</option>
                            <option value="elder">Elder</option>
                            <option value="chorister">Chorister</option>
                            <option value="lesson_teacher">Lesson Teacher</option>
                            <option value="ministry_leader">Ministry Leader</option>
                            <option value="treasurer">Treasurer</option>
                            <option value="event_coordinator">Event Coordinator</option>
                            <option value="media_team">Media Team</option>
                          </select>
                        </td>
                        <td className="p-5 flex gap-2">
                          <button
                            onClick={() => {
                              setCommsRecipients(u.email || u.phone || "");
                              setCommsSubject("Message from Nyanchwa Church Administration");
                              setCommsMessage(`Hello ${u.name},\n\n[Write message here]`);
                              setCommsOpen(true);
                            }}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] uppercase tracking-wider px-3 py-2 rounded-xl transition cursor-pointer"
                          >
                            Message
                          </button>
                          <button
                            onClick={() => handleUserDelete(u._id)}
                            className="text-rose-500 hover:text-rose-450 hover:bg-rose-500/10 p-2.5 rounded-xl border border-transparent hover:border-rose-500/20 transition cursor-pointer"
                            title="Delete User"
                          >
                            <FaTrash size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {users.length === 0 && (
                      <tr>
                        <td colSpan="4" className="text-center py-10 text-slate-500">
                          No users registered.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === "ministries" && (
          <div className="grid lg:grid-cols-5 gap-12 items-start">
            {/* Form Column */}
            <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6">
              <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                <FaPlusCircle className="text-yellow-500" /> Create Ministry
              </h2>
              <form onSubmit={handleMinistryAdd} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Ministry Name</label>
                  <input
                    type="text"
                    required
                    placeholder="E.g. Youth Ministry"
                    value={ministryForm.name}
                    onChange={(e) => setMinistryForm({ ...ministryForm, name: e.target.value })}
                    className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Description</label>
                  <textarea
                    required
                    placeholder="Brief overview of ministry's goals..."
                    rows="3"
                    value={ministryForm.description}
                    onChange={(e) => setMinistryForm({ ...ministryForm, description: e.target.value })}
                    className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm resize-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Mission Statement</label>
                  <input
                    type="text"
                    placeholder="E.g. Lead all youth to the kingdom of God"
                    value={ministryForm.mission}
                    onChange={(e) => setMinistryForm({ ...ministryForm, mission: e.target.value })}
                    className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Meeting Schedule</label>
                  <input
                    type="text"
                    placeholder="E.g. Saturdays at 2:00 PM"
                    value={ministryForm.meetingSchedule}
                    onChange={(e) => setMinistryForm({ ...ministryForm, meetingSchedule: e.target.value })}
                    className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Contact Email</label>
                    <input
                      type="email"
                      placeholder="E.g. youth@namh.org"
                      value={ministryForm.contactEmail}
                      onChange={(e) => setMinistryForm({ ...ministryForm, contactEmail: e.target.value })}
                      className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Contact Phone</label>
                    <input
                      type="text"
                      placeholder="E.g. +254 712345678"
                      value={ministryForm.contactPhone}
                      onChange={(e) => setMinistryForm({ ...ministryForm, contactPhone: e.target.value })}
                      className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-slate-950 py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition shadow-md active:scale-95 duration-200 cursor-pointer"
                >
                  Publish Ministry Profile
                </button>
              </form>
            </div>

            {/* List Column */}
            <div className="lg:col-span-3 space-y-6">
              <h2 className="text-xl font-bold tracking-tight">Active Church Ministries</h2>
              <div className="grid gap-4">
                {ministries.map((m) => (
                  <div key={m._id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex justify-between items-start gap-4">
                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-white">{m.name}</h3>
                      <p className="text-xs text-slate-400 line-clamp-2">{m.description}</p>
                      {m.meetingSchedule && (
                        <p className="text-[10px] text-yellow-500 font-semibold uppercase tracking-wider">
                          Schedule: {m.meetingSchedule}
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => handleMinistryDelete(m._id)}
                      className="text-rose-500 hover:text-rose-450 hover:bg-rose-500/10 p-2.5 rounded-xl border border-slate-800 hover:border-rose-500/20 transition cursor-pointer shrink-0"
                    >
                      <FaTrash size={14} />
                    </button>
                  </div>
                ))}
                {ministries.length === 0 && (
                  <div className="text-center py-10 text-slate-500 bg-slate-900 border border-slate-800 rounded-3xl">
                    No active ministries in database.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === "gallery" && (
          <div className="grid lg:grid-cols-5 gap-12 items-start">
            {/* Form Column */}
            <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6">
              <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                <FaPlusCircle className="text-yellow-500" /> Upload Gallery Image
              </h2>
              <form onSubmit={handleGalleryAdd} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Image Title</label>
                  <input
                    type="text"
                    required
                    placeholder="E.g. Sabbath Youth Choir Concert"
                    value={galleryForm.title}
                    onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                    className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Direct Image URL</label>
                  <input
                    type="text"
                    required
                    placeholder="E.g. https://images.unsplash.com/..."
                    value={galleryForm.image}
                    onChange={(e) => setGalleryForm({ ...galleryForm, image: e.target.value })}
                    className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Description</label>
                  <textarea
                    placeholder="Short photo caption details..."
                    rows="3"
                    value={galleryForm.description}
                    onChange={(e) => setGalleryForm({ ...galleryForm, description: e.target.value })}
                    className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-slate-950 py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition shadow-md active:scale-95 duration-200 cursor-pointer"
                >
                  Publish to Gallery
                </button>
              </form>
            </div>

            {/* List Column */}
            <div className="lg:col-span-3 space-y-6">
              <h2 className="text-xl font-bold tracking-tight">Active Gallery Photos</h2>
              <div className="grid grid-cols-2 gap-4">
                {gallery.map((g) => (
                  <div key={g._id} className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden group relative">
                    <img
                      src={g.image}
                      alt={g.title}
                      className="w-full h-36 object-cover brightness-90 group-hover:scale-105 transition duration-300"
                    />
                    <div className="p-4 flex justify-between items-start gap-2">
                      <div>
                        <h4 className="font-bold text-white text-sm line-clamp-1">{g.title}</h4>
                        <p className="text-[10px] text-slate-400 mt-1 line-clamp-2">{g.description}</p>
                      </div>
                      <button
                        onClick={() => handleGalleryDelete(g._id)}
                        className="text-rose-500 hover:text-rose-450 hover:bg-rose-500/10 p-2 rounded-lg border border-slate-800 hover:border-rose-500/20 transition cursor-pointer shrink-0"
                      >
                        <FaTrash size={12} />
                      </button>
                    </div>
                  </div>
                ))}
                {gallery.length === 0 && (
                  <div className="col-span-2 text-center py-10 text-slate-500 bg-slate-900 border border-slate-800 rounded-3xl">
                    No active photos in gallery.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === "music" && (
          <div className="grid lg:grid-cols-5 gap-12 items-start">
            {/* Form Column */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6">
                <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                  🎵 Select Sabbath Hymns
                </h2>
                <form onSubmit={handleHymnAdd} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Hymn Number</label>
                    <input
                      type="text"
                      required
                      placeholder="E.g. 249"
                      value={hymnForm.number}
                      onChange={(e) => setHymnForm({ ...hymnForm, number: e.target.value })}
                      className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Hymn Title</label>
                    <input
                      type="text"
                      required
                      placeholder="E.g. Praise Him! Praise Him!"
                      value={hymnForm.title}
                      onChange={(e) => setHymnForm({ ...hymnForm, title: e.target.value })}
                      className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Choir Group</label>
                    <input
                      type="text"
                      required
                      placeholder="E.g. Youth Choir"
                      value={hymnForm.choir}
                      onChange={(e) => setHymnForm({ ...hymnForm, choir: e.target.value })}
                      className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Sabbath Date</label>
                    <input
                      type="date"
                      required
                      value={hymnForm.sabbathDate}
                      onChange={(e) => setHymnForm({ ...hymnForm, sabbathDate: e.target.value })}
                      className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm text-slate-300"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-yellow-500 hover:bg-yellow-600 text-slate-950 py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition shadow-md active:scale-95 duration-200 cursor-pointer"
                  >
                    Select Hymn
                  </button>
                </form>
              </div>

              {/* Add Choir Member */}
              <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6">
                <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                  👤 Add Choir Member
                </h2>
                <form onSubmit={handleChoirMemberAdd} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Member Name</label>
                    <input
                      type="text"
                      required
                      placeholder="E.g. John Doe"
                      value={choirForm.name}
                      onChange={(e) => setChoirForm({ ...choirForm, name: e.target.value })}
                      className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Vocal Part</label>
                    <select
                      value={choirForm.voice}
                      onChange={(e) => setChoirForm({ ...choirForm, voice: e.target.value })}
                      className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm cursor-pointer"
                    >
                      <option value="Soprano">Soprano</option>
                      <option value="Alto">Alto</option>
                      <option value="Tenor">Tenor</option>
                      <option value="Bass">Bass</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-yellow-500 hover:bg-yellow-600 text-slate-950 py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition shadow-md active:scale-95 duration-200 cursor-pointer"
                  >
                    Register Member
                  </button>
                </form>
              </div>
            </div>

            {/* List Columns */}
            <div className="lg:col-span-3 space-y-8">
              {/* Selected Hymns List */}
              <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6">
                <h3 className="text-xl font-bold text-white tracking-tight">Sabbath Hymn Program</h3>
                <div className="space-y-4">
                  {hymnSelections.map((h, i) => (
                    <div key={i} className="p-4 rounded-2xl bg-slate-850 border border-slate-800 flex justify-between items-center gap-4">
                      <div>
                        <h4 className="font-bold text-white text-sm">Hymn #{h.number} - {h.title}</h4>
                        <p className="text-[10px] text-slate-400 mt-1">Choir Group: {h.choir} | Date: {h.sabbathDate}</p>
                      </div>
                      <button
                        onClick={() => setHymnSelections(hymnSelections.filter((_, idx) => idx !== i))}
                        className="text-rose-500 hover:bg-rose-500/10 p-2 rounded-xl transition cursor-pointer"
                      >
                        <FaTrash size={12} />
                      </button>
                    </div>
                  ))}
                  {hymnSelections.length === 0 && (
                    <p className="text-center text-xs text-slate-500">No hymns selected for upcoming Sabbath.</p>
                  )}
                </div>
              </div>

              {/* Choir Roster List */}
              <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6">
                <h3 className="text-xl font-bold text-white tracking-tight">Choir Members Directory ({choirMembers.length})</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {choirMembers.map((m, i) => (
                    <div key={i} className="p-4 rounded-2xl bg-slate-850 border border-slate-800 flex justify-between items-center">
                      <div>
                        <h4 className="font-bold text-white text-xs">{m.name}</h4>
                        <span className="text-[9px] bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 px-2 py-0.5 rounded-full font-bold uppercase mt-1 inline-block">
                          {m.voice}
                        </span>
                      </div>
                      <button
                        onClick={() => setChoirMembers(choirMembers.filter((_, idx) => idx !== i))}
                        className="text-rose-500 hover:bg-rose-500/10 p-2 rounded-xl transition cursor-pointer"
                      >
                        <FaTrash size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "member_dashboard" && (
          <div className="space-y-8 animate-fade-in">
            {/* Header / Welcome Banner */}
            <div className="bg-gradient-to-r from-yellow-500 to-amber-600 p-8 md:p-12 rounded-3xl text-slate-950 relative overflow-hidden shadow-xl">
              <div className="absolute top-1/2 right-10 -translate-y-1/2 opacity-10 pointer-events-none">
                <FaHandsHelping size={150} />
              </div>
              <div className="relative z-10 space-y-4 max-w-xl">
                <span className="text-[10px] font-black uppercase tracking-widest bg-slate-950 text-white px-3 py-1 rounded-full">
                  Church Member space
                </span>
                <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-none text-slate-950">
                  Welcome, {user.name || "faithful Member"}!
                </h1>
                <p className="text-slate-900/90 text-sm md:text-base leading-relaxed">
                  Thank you for being part of the Nyanchwa Mission Hospital SDA Church community. Here is your dashboard to manage your ministries, track your weekly duties, and download study guides.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Profile details */}
              <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6 shadow-md">
                <h3 className="text-lg font-bold text-white tracking-tight border-b border-slate-800 pb-3 flex items-center gap-2">
                  <FaUsers className="text-yellow-500" /> My Profile
                </h3>
                <div className="space-y-4 text-sm text-slate-350">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Name</span>
                    <strong className="text-white text-base font-semibold">{user.name}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">Registered Email</span>
                    <span className="text-slate-300">{user.email}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">My Active Role</span>
                    <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-yellow-500/10 text-yellow-500 border border-yellow-500/20">
                      {user.role}
                    </span>
                  </div>
                </div>
              </div>

              {/* What I Do / Talents Section */}
              <div className="md:col-span-2 bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6 shadow-md">
                <h3 className="text-lg font-bold text-white tracking-tight border-b border-slate-800 pb-3 flex items-center gap-2">
                  <FaHandsHelping className="text-yellow-500" /> My Talents & Church Talents
                </h3>
                <p className="text-xs text-slate-400">
                  Share the gifts or activities you support inside the church (e.g., singing, IT support, intercession, teaching).
                </p>
                <div className="space-y-4">
                  <textarea
                    rows="3"
                    value={memberTalents}
                    onChange={(e) => setMemberTalents(e.target.value)}
                    placeholder="E.g., I help out in the Media Team sound desk and volunteer as an usher during camp meetings..."
                    className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 text-white outline-none focus:border-yellow-500 transition text-sm resize-none"
                  />
                  <button
                    onClick={() => {
                      localStorage.setItem("memberTalents", memberTalents);
                      alert("Your talents/involvement details have been updated!");
                    }}
                    className="bg-yellow-500 hover:bg-yellow-600 text-slate-950 px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition shadow-md active:scale-95 duration-200 cursor-pointer"
                  >
                    Save Involvement Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "member_ministries" && (
          <div className="space-y-8 animate-fade-in">
            <div>
              <h1 className="text-3xl font-black tracking-tight">My Active Ministries</h1>
              <p className="text-slate-400 text-sm mt-1">Select and join various departments and ministries within Nyanchwa Church.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: "Youth Ministry", desc: "Empowering young people to share the gospel and lead out in sabbath worship programs." },
                { name: "Pathfinder & Adventurer Club", desc: "Scouting and character building for children and youth under 16." },
                { name: "Main Church Choir", desc: "Lifting spiritual melodies and rehearsing weekly hymns for sabbath praise service." },
                { name: "Sabbath School Study Guide", desc: "Weekly discussion circles studying and applying bible booklet lessons." },
                { name: "Media & Tech Team", desc: "Managing streaming platforms, sound controls, and YouTube uploads." },
                { name: "Deaconry & Ushering", desc: "Assisting in church operations, welcoming visitors, and keeping order." }
              ].map((min) => {
                const joined = memberMinistries.includes(min.name);
                return (
                  <div key={min.name} className="bg-slate-900 border border-slate-800 p-6 rounded-3xl flex flex-col justify-between space-y-4 hover:border-slate-700 transition">
                    <div className="space-y-2">
                      <h4 className="font-bold text-white text-base">{min.name}</h4>
                      <p className="text-slate-400 text-xs leading-relaxed">{min.desc}</p>
                    </div>
                    <button
                      onClick={() => {
                        if (joined) {
                          setMemberMinistries(memberMinistries.filter(m => m !== min.name));
                        } else {
                          setMemberMinistries([...memberMinistries, min.name]);
                        }
                      }}
                      className={`w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                        joined
                          ? "bg-rose-500/10 border border-rose-500/20 text-rose-400 hover:bg-rose-500 hover:text-white"
                          : "bg-yellow-500 hover:bg-yellow-600 text-slate-950"
                      }`}
                    >
                      {joined ? "Leave Department" : "Join Ministry"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === "member_tasks" && (
          <div className="space-y-8 animate-fade-in">
            <div>
              <h1 className="text-3xl font-black tracking-tight">Task Allocations & Duties</h1>
              <p className="text-slate-400 text-sm mt-1">Review church service duties allocated to you by Elders or Pastors.</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6">
              <div className="divide-y divide-slate-800">
                {memberTasks.map((t) => (
                  <div key={t.id} className="py-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 first:pt-0 last:pb-0">
                    <div className="space-y-1">
                      <span className="text-[10px] text-yellow-500 font-bold uppercase tracking-wider">{t.date}</span>
                      <h4 className="font-bold text-white text-base">{t.task}</h4>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                        t.status === "Completed"
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                          : t.status === "Acknowledged"
                          ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
                          : "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20"
                      }`}>
                        {t.status}
                      </span>
                      <div className="flex gap-2">
                        {t.status === "Pending" && (
                          <button
                            onClick={() => {
                              setMemberTasks(memberTasks.map(task => task.id === t.id ? { ...task, status: "Acknowledged" } : task));
                            }}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
                          >
                            Acknowledge
                          </button>
                        )}
                        {t.status !== "Completed" && (
                          <button
                            onClick={() => {
                              setMemberTasks(memberTasks.map(task => task.id === t.id ? { ...task, status: "Completed" } : task));
                            }}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
                          >
                            Mark Done
                          </button>
                        )}
                        {t.status === "Completed" && (
                          <button
                            onClick={() => {
                              setMemberTasks(memberTasks.map(task => task.id === t.id ? { ...task, status: "Pending" } : task));
                            }}
                            className="text-slate-400 hover:text-white px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
                          >
                            Reset
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                {memberTasks.length === 0 && (
                  <p className="text-slate-500 text-sm py-5">No service tasks have been assigned to you yet.</p>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === "member_downloads" && (
          <div className="space-y-8 animate-fade-in">
            <div>
              <h1 className="text-3xl font-black tracking-tight">Downloads Library</h1>
              <p className="text-slate-400 text-sm mt-1">Access study materials, weekly lesson booklet PDFs, and church manual resources.</p>
            </div>

            {/* Sabbath School booklet section */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <FaBook className="text-yellow-500" /> Sabbath School Lesson PDFs
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                {lessons.filter(l => l.pdfLink).map((l) => (
                  <div key={l._id} className="bg-slate-900 border border-slate-800 p-6 rounded-3xl flex justify-between items-center gap-4">
                    <div className="space-y-1">
                      <h4 className="font-bold text-white text-sm line-clamp-1">{l.title}</h4>
                      <p className="text-[10px] text-slate-450">{l.quarter} Study Guide</p>
                    </div>
                    <a
                      href={l.pdfLink}
                      download
                      className="bg-yellow-500 hover:bg-yellow-600 text-slate-950 p-3 rounded-2xl font-bold text-xs uppercase flex items-center gap-2 transition cursor-pointer shrink-0"
                    >
                      <FaDownload size={12} /> Download PDF
                    </a>
                  </div>
                ))}
                {lessons.filter(l => l.pdfLink).length === 0 && (
                  <p className="text-slate-500 text-xs">No lesson booklet PDFs uploaded yet.</p>
                )}
              </div>
            </div>

            {/* Standard Church resources */}
            <div className="space-y-4 pt-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <FaLayerGroup className="text-yellow-500" /> General Church Resources
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { title: "SDA Church Manual 2026 Edition", size: "3.4 MB", link: "https://www.adventist.org/wp-content/uploads/2020/06/files_church-manual_church-manual-2022-20th-edition.pdf" },
                  { title: "Weekly Announcement Bulletin", size: "450 KB", link: "#" },
                  { title: "Nyanchwa SDA Giving Policy Guide", size: "1.2 MB", link: "#" },
                  { title: "Hymnal Selection Chords Book", size: "2.1 MB", link: "#" }
                ].map((res) => (
                  <div key={res.title} className="bg-slate-900 border border-slate-800 p-6 rounded-3xl flex justify-between items-center gap-4">
                    <div className="space-y-1">
                      <h4 className="font-bold text-white text-sm">{res.title}</h4>
                      <p className="text-[10px] text-slate-450">File size: {res.size} | PDF Document</p>
                    </div>
                    <a
                      href={res.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-slate-850 hover:bg-slate-850 text-slate-400 hover:text-white p-3 rounded-2xl font-bold text-xs uppercase flex items-center gap-2 transition cursor-pointer shrink-0"
                    >
                      <FaDownload size={12} /> Download
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "password" && (
          <div className="max-w-md bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6">
            <div>
              <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                <FaLock className="text-yellow-500" /> Change Account Password
              </h2>
              <p className="text-xs text-slate-400 mt-1">Ensure your password remains private and highly secure.</p>
            </div>
            <form onSubmit={handlePasswordChange} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">Current Password</label>
                <input
                  type="password"
                  required
                  placeholder="Enter current password"
                  value={passwordForm.currentPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                  className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">New Password</label>
                <input
                  type="password"
                  required
                  placeholder="Enter new password"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                  className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">Confirm New Password</label>
                <input
                  type="password"
                  required
                  placeholder="Confirm new password"
                  value={passwordForm.confirmPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                  className="w-full p-4 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-yellow-500 transition text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-slate-950 py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition shadow-md active:scale-95 duration-200 cursor-pointer"
              >
                Update Password
              </button>
            </form>
          </div>
        )}

        {activeTab === "visit_requests" && (
          <div className="space-y-6 text-slate-800">
            <div>
              <h1 className="text-3xl font-black tracking-tight text-slate-900">Visit Requests</h1>
              <p className="text-slate-500 text-sm mt-1">Manage individuals and families planning to visit the church.</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-550 font-bold uppercase tracking-wider text-xs">
                      <th className="p-4">Visitor Name</th>
                      <th className="p-4">Contact Info</th>
                      <th className="p-4">Visit Date</th>
                      <th className="p-4 text-center">Group Size</th>
                      <th className="p-4">Special Needs</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visitRequests.length === 0 ? (
                      <tr>
                        <td colSpan="6" className="p-8 text-center text-slate-500 font-semibold">No planned visits found.</td>
                      </tr>
                    ) : (
                      visitRequests.map((visit) => (
                        <tr key={visit._id} className="border-b border-slate-100 hover:bg-slate-50/50 transition">
                          <td className="p-4 font-bold text-slate-900">{visit.name}</td>
                          <td className="p-4 space-y-1">
                            <span className="block text-slate-700">{visit.email}</span>
                            <span className="block text-xs text-slate-400">{visit.phone}</span>
                          </td>
                          <td className="p-4 font-semibold text-slate-600">{new Date(visit.visitDate).toLocaleDateString()}</td>
                          <td className="p-4 text-center text-slate-700">
                            {visit.adults} Adults, {visit.children} Children
                          </td>
                          <td className="p-4 text-slate-500 text-xs max-w-xs truncate" title={visit.specialNeeds}>
                            {visit.specialNeeds || "None"}
                          </td>
                          <td className="p-4 text-right space-x-2">
                            <button
                              onClick={() => {
                                setCommsRecipients(visit.email || visit.phone || "");
                                setCommsSubject(`Regarding your visit on ${new Date(visit.visitDate).toLocaleDateString()}`);
                                setCommsMessage(`Hello ${visit.name},\n\nThank you for planning a visit to Nyanchwa Adventist Mission Hospital Church on ${new Date(visit.visitDate).toLocaleDateString()}.\n\nWe are looking forward to welcoming you!`);
                                setCommsOpen(true);
                              }}
                              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3.5 py-2.5 rounded-xl transition cursor-pointer inline-flex items-center gap-1.5"
                            >
                              Reply Info
                            </button>
                            <button
                              onClick={() => handleVisitDelete(visit._id)}
                              className="bg-rose-50 hover:bg-rose-100 text-rose-600 p-2.5 rounded-xl border border-rose-200 hover:border-rose-500 transition cursor-pointer"
                              title="Delete Request"
                            >
                              <FaTrash size={12} />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      <CommunicationModal
        isOpen={commsOpen}
        onClose={() => setCommsOpen(false)}
        defaultSubject={commsSubject}
        defaultMessage={commsMessage}
        defaultRecipients={commsRecipients}
      />
    </div>
  );
}

export default Dashboard;

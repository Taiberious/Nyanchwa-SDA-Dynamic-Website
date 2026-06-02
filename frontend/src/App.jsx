import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Auth context and Route guards (kept static as they are lightweight and critical on load)
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";
import { AuthProvider } from "./context/AuthContext";

// Lazy-loaded Page Components
const Home = lazy(() => import("./pages/Home"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const VerifyEmail = lazy(() => import("./pages/VerifyEmail"));
const GivingPage = lazy(() => import("./pages/GivingPage"));
const Profile = lazy(() => import("./pages/Profile"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const MediaTeam = lazy(() => import("./pages/MediaTeam"));
const Sermons = lazy(() => import("./pages/Sermons"));
const SermonDetails = lazy(() => import("./pages/SermonDetails"));
const EventDetails = lazy(() => import("./pages/EventDetails"));
const Ministries = lazy(() => import("./pages/ministries/Ministries"));
const MinistryDetails = lazy(() => import("./pages/ministries/MinistryDetails"));
const GalleryPage = lazy(() => import("./pages/gallery/Gallery"));
const GalleryDetails = lazy(() => import("./pages/gallery/GalleryDetails"));
const PrayerWall = lazy(() => import("./pages/PrayerWall"));
const Hymnals = lazy(() => import("./pages/Hymnals"));
const LessonList = lazy(() => import("./pages/LessonList"));
const LessonDetails = lazy(() => import("./pages/LessonDetails"));
const PlanVisit = lazy(() => import("./pages/PlanVisit"));
const AboutPage = lazy(() => import("./pages/About"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const ManageUsers = lazy(() => import("./pages/admin/ManageUsers"));
const ManageMinistries = lazy(() => import("./pages/admin/ManageMinistries"));
const ManageSermons = lazy(() => import("./pages/admin/ManageSermons"));

// Elegant fallback loading spinner
const PageLoader = () => (
  <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 text-white">
    <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-emerald-500 mb-4"></div>
    <p className="text-slate-400 text-sm font-medium">Loading Nyanchwa SDA Church...</p>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/verify-email" element={<VerifyEmail />} />
            <Route path="/giving" element={<GivingPage />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/media-team" element={<MediaTeam />} />
            <Route path="/sermons" element={<Sermons />} />
            <Route path="/sermons/:id" element={<SermonDetails />} />
            <Route path="/events/:id" element={<EventDetails />} />
            <Route path="/ministries" element={<Ministries />} />
            <Route path="/ministries/:slug" element={<MinistryDetails />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/gallery/:id" element={<GalleryDetails />} />
            <Route path="/prayer-wall" element={<PrayerWall />} />
            <Route path="/hymnals" element={<Hymnals />} />
            <Route path="/lessons" element={<LessonList />} />
            <Route path="/lessons/:id" element={<LessonDetails />} />
            <Route path="/plan-visit" element={<PlanVisit />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<ManageUsers />} />
            <Route path="/admin/ministries" element={<ManageMinistries />} />
            <Route path="/admin/sermons" element={<ManageSermons />} />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/dashboard/users"
              element={
                <AdminRoute>
                  <ManageUsers />
                </AdminRoute>
              }
            />

            <Route
              path="/dashboard/ministries"
              element={
                <AdminRoute>
                  <ManageMinistries />
                </AdminRoute>
              }
            />

            <Route
              path="/dashboard/sermons"
              element={
                <AdminRoute>
                  <ManageSermons />
                </AdminRoute>
              }
            />
          </Routes>
        </Suspense>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

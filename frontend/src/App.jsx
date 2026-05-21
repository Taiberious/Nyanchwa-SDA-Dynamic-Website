import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import GivingPage from "./pages/GivingPage";
import Profile from "./pages/Profile";
import Dashboard from "./pages/Dashboard";
import SermonDetails from "./pages/SermonDetails";
import EventDetails from "./pages/EventDetails";
import LessonList from "./pages/LessonList";
import LessonDetails from "./pages/LessonDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/giving" element={<GivingPage />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/sermons/:id" element={<SermonDetails />} />
        <Route path="/events/:id" element={<EventDetails />} />
        <Route path="/lessons" element={<LessonList />} />
        <Route path="/lessons/:id" element={<LessonDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

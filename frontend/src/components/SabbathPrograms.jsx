import { useState } from "react";
import { motion } from "framer-motion";
import { FaClock, FaUser, FaBookReader, FaMusic, FaQuoteLeft } from "react-icons/fa";

function SabbathPrograms() {
  const [activeTab, setActiveTab] = useState("schedule");

  const schedule = [
    { time: "08:30 AM - 09:00 AM", title: "Morning Devotion", desc: "Prayer, opening song, and key morning devotion message.", leader: "Elder Peter Mokaya" },
    { time: "09:00 AM - 10:45 AM", title: "Sabbath School", desc: "Sabbath School Lesson Quarterly (SSQ) discussions in classes.", leader: "Sabbath School Superintendent" },
    { time: "10:45 AM - 11:00 AM", title: "Announcements & Praise", desc: "Weekly bulletins, welcoming visitors, and congregational singing.", leader: "Church Clerk & Chorister" },
    { time: "11:00 AM - 12:45 PM", title: "Divine Worship Service", desc: "Our main worship service featuring prayer, giving, and the sermon.", leader: "Pr. Hesborn Michira" },
    { time: "02:00 PM - 03:00 PM", title: "Afternoon Song Service", desc: "Praise and worship service led by various choir groups.", leader: "Choristers Team" },
    { time: "03:00 PM - 04:30 PM", title: "Adventist Youth (AY) Service", desc: "Youth programs, discussions, Bible study, and workshops.", leader: "AY Leader" },
    { time: "04:30 PM - 05:00 PM", title: "Vesper Service", desc: "Closing Sabbath prayers and musical dedication.", leader: "Elder on Duty" }
  ];

  const bulletin = {
    theme: "Restoring the Altar of Praise",
    scripture: "1 Kings 18:30 — 'Then Elijah said to all the people, Come near to me. So all the people came near to him. And he repaired the altar of the Lord that was broken down.'",
    preacher: "Pr. Hesborn Michira (District Pastor)",
    elder: "Elder Peter Mokaya",
    chorister: "Vera Nyambane",
    ushers: "Deacon John Omondi & Deaconess Mary Nyaboke",
    choir: "Crown Ministers Choir & Nyanchwa Youth Choir"
  };

  const departments = [
    { name: "Sabbath School Teachers", details: "Elder Peter Mokaya, Elder Tom Nyakundi, Sister Jane Kemunto" },
    { name: "Children's Sabbath School", details: "Sister Linet Kerubo & Children Ministry Team" },
    { name: "Music Ministry", details: "Crown Ministers Choir, Youth Choir, Main Church Choir" },
    { name: "Welcoming & Ushering", details: "Deaconry Board & Hospitality Department" }
  ];

  return (
    <section id="programs" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-4 py-2 rounded-full border border-emerald-100">
            Worship Timetable
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-800 mt-6 tracking-tight">
            Sabbath Order of Service
          </h2>
          <div className="w-16 h-1 bg-emerald-600 mx-auto mt-6 rounded-full"></div>
          <p className="mt-6 text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Join us every Saturday (Sabbath) at Nyanchwa Adventist Mission Hospital Church for a blessed day of worship, study, and praise.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex justify-center gap-3 mb-12">
          <button
            onClick={() => setActiveTab("schedule")}
            className={`px-6 py-3 rounded-2xl font-bold text-sm tracking-wide transition border cursor-pointer ${
              activeTab === "schedule"
                ? "bg-emerald-600 border-emerald-600 text-white shadow-lg shadow-emerald-600/20"
                : "bg-white border-slate-200 text-slate-650 hover:border-emerald-600"
            }`}
          >
            Sabbath Schedule
          </button>
          <button
            onClick={() => setActiveTab("bulletin")}
            className={`px-6 py-3 rounded-2xl font-bold text-sm tracking-wide transition border cursor-pointer ${
              activeTab === "bulletin"
                ? "bg-emerald-600 border-emerald-600 text-white shadow-lg shadow-emerald-600/20"
                : "bg-white border-slate-200 text-slate-650 hover:border-emerald-600"
            }`}
          >
            Divine Bulletin
          </button>
          <button
            onClick={() => setActiveTab("departments")}
            className={`px-6 py-3 rounded-2xl font-bold text-sm tracking-wide transition border cursor-pointer ${
              activeTab === "departments"
                ? "bg-emerald-600 border-emerald-600 text-white shadow-lg shadow-emerald-600/20"
                : "bg-white border-slate-200 text-slate-650 hover:border-emerald-600"
            }`}
          >
            Classes & Teachers
          </button>
        </div>

        {/* Tab Content */}
        <div className="max-w-4xl mx-auto">
          {activeTab === "schedule" && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {schedule.map((item, idx) => (
                <div
                  key={idx}
                  className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-slate-50 hover:bg-slate-100/50 rounded-2xl border border-slate-100 transition duration-200"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-650 shrink-0">
                      <FaClock size={16} />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-emerald-600 uppercase tracking-wide block">{item.time}</span>
                      <h4 className="text-lg font-bold text-slate-800 mt-0.5">{item.title}</h4>
                      <p className="text-sm text-slate-500 mt-1 max-w-xl">{item.desc}</p>
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0 flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-slate-200 self-start md:self-auto">
                    <FaUser size={12} className="text-slate-400" />
                    <span className="text-xs font-semibold text-slate-600">{item.leader}</span>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === "bulletin" && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-50 p-8 md:p-10 rounded-3xl border border-slate-100 space-y-8"
            >
              {/* Scripture & Theme */}
              <div className="relative p-6 bg-white rounded-2xl border border-slate-100">
                <FaQuoteLeft className="absolute top-4 left-4 text-emerald-100 text-3xl" />
                <div className="relative z-10 pl-6">
                  <span className="text-xs font-bold text-emerald-650 uppercase tracking-widest block mb-2">Today's Sabbath Theme</span>
                  <h3 className="text-2xl font-black text-slate-800 tracking-tight">"{bulletin.theme}"</h3>
                  <p className="mt-4 text-sm text-slate-500 italic leading-relaxed">{bulletin.scripture}</p>
                </div>
              </div>

              {/* Service Details */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-slate-200">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">District Pastor</span>
                    <span className="text-sm font-bold text-slate-800">{bulletin.preacher}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-slate-200">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Elder on Duty</span>
                    <span className="text-sm font-bold text-slate-800">{bulletin.elder}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-slate-200">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Lead Chorister</span>
                    <span className="text-sm font-bold text-slate-800">{bulletin.chorister}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-slate-200">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Ushers on Duty</span>
                    <span className="text-sm font-bold text-slate-800">{bulletin.ushers}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-slate-200">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Choir on Service</span>
                    <span className="text-sm font-bold text-slate-800">{bulletin.choir}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "departments" && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid md:grid-cols-2 gap-6"
            >
              {departments.map((dept, idx) => (
                <div
                  key={idx}
                  className="p-6 bg-slate-50 hover:bg-slate-100/50 rounded-2xl border border-slate-100 flex flex-col justify-between transition duration-200"
                >
                  <div className="space-y-2">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-650 shrink-0">
                      {idx === 0 && <FaBookReader size={16} />}
                      {idx === 1 && <FaUser size={16} />}
                      {idx === 2 && <FaMusic size={16} />}
                      {idx === 3 && <FaUser size={16} />}
                    </div>
                    <h4 className="text-lg font-bold text-slate-800 pt-2">{dept.name}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed pt-1">{dept.details}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}

export default SabbathPrograms;

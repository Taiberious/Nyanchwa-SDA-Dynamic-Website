import { useState } from "react";
import { motion } from "framer-motion";
import { FaCross, FaCompass } from "react-icons/fa";

function About() {
  const leaders = [
    {
      id: "pastor",
      name: "Pastor David Ombati",
      role: "Senior District Pastor",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a",
      bio: "Pastor David has served in the ministry for over 15 years, nurturing spiritual growth and directing church outreach."
    },
    {
      id: "elder",
      name: "Elder Jared Nyasani",
      role: "First Head Elder",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e",
      bio: "Elder Jared Nyasani oversees church administration, provides spiritual counsel, and collaborates with all church departments."
    },
    {
      id: "treasurer",
      name: "Sister Vera Nyambane",
      role: "Church Treasurer",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2",
      bio: "Sister Vera manages tithes, offerings, and church financial planning with complete transparency and diligence."
    },
    {
      id: "music",
      name: "Brother John Ogembo",
      role: "Music & Choir Director",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7",
      bio: "Brother John coordinates choir programs, selects Sabbath hymns, and manages choral groups."
    }
  ];

  const [selectedLeaderId, setSelectedLeaderId] = useState("pastor");
  const selectedLeader = leaders.find(l => l.id === selectedLeaderId);

  return (
    <section 
      id="about" 
      className="py-28 relative overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url('https://images.unsplash.com/photo-1438232992991-995b7058bbb3')` }}
    >
      {/* Tinted glass overlay to make text highly readable */}
      <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-[2px]"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-16 items-start">
        {/* Left Column: Narrative */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950/60 px-4 py-2 rounded-full border border-emerald-800/40">
            Who We Are
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-6 mb-6 tracking-tight">
            About Our Church
          </h2>
          <p className="text-slate-350 text-sm md:text-base leading-relaxed mb-8">
            Nyanchwa Mission Hospital SDA Church exists to make disciples of all people, proclaiming the everlasting gospel in the context of the three angels’ messages of Revelation 14:6-12, and ministering to their physical and spiritual needs.
          </p>

          <div className="space-y-6">
            <div className="bg-slate-900/60 border border-slate-850 p-6 rounded-2xl flex gap-5 hover:bg-slate-900/80 transition duration-200">
              <div className="w-12 h-12 rounded-xl bg-emerald-950/60 flex items-center justify-center text-emerald-450 shrink-0 border border-emerald-850/40">
                <FaCross size={20} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-white">Worship & Spiritual Growth</h3>
                <p className="text-slate-400 mt-2 text-xs md:text-sm leading-relaxed">
                  Join our weekly Sabbath School, Divine Worship service, afternoon Bible studies, and Wednesday prayer meetings.
                </p>
              </div>
            </div>

            <div className="bg-slate-900/60 border border-slate-850 p-6 rounded-2xl flex gap-5 hover:bg-slate-900/80 transition duration-200">
              <div className="w-12 h-12 rounded-xl bg-emerald-950/60 flex items-center justify-center text-emerald-450 shrink-0 border border-emerald-850/40">
                <FaCompass size={20} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-white">Our Sacred Mission</h3>
                <p className="text-slate-400 mt-2 text-xs md:text-sm leading-relaxed">
                  Preparing a community of believers spiritually, mentally, and physically for the glorious soon return of Jesus Christ.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Leadership Profile Selector */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-slate-900/80 border border-slate-850 p-8 rounded-3xl space-y-6 shadow-xl w-full"
        >
          <div>
            <label className="text-xs font-black uppercase tracking-wider text-slate-500 block mb-3">
              View Church Leadership:
            </label>
            <select
              value={selectedLeaderId}
              onChange={(e) => setSelectedLeaderId(e.target.value)}
              className="w-full p-3.5 rounded-xl border border-slate-850 bg-slate-950 outline-none focus:border-emerald-500 transition text-sm cursor-pointer font-bold text-slate-350"
            >
              <option value="pastor">Senior Pastor - Pastor David Ombati</option>
              <option value="elder">First Head Elder - Elder Jared Nyasani</option>
              <option value="treasurer">Church Treasurer - Sister Vera Nyambane</option>
              <option value="music">Music & Choir Director - Brother John Ogembo</option>
            </select>
          </div>

          <motion.div
            key={selectedLeader.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col sm:flex-row items-center gap-6 bg-slate-950 border border-slate-850 p-6 rounded-2xl shadow-md"
          >
            <img
              src={selectedLeader.image}
              alt={selectedLeader.name}
              className="w-24 h-24 rounded-full object-cover border-4 border-emerald-550/20 shadow-md shrink-0"
            />
            <div className="text-center sm:text-left">
              <h4 className="text-lg font-black text-white">{selectedLeader.name}</h4>
              <span className="text-xs font-black text-emerald-450 uppercase tracking-wider block mt-1">
                {selectedLeader.role}
              </span>
              <p className="text-slate-400 text-xs md:text-sm mt-2 leading-relaxed">
                {selectedLeader.bio}
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;

import { motion } from "framer-motion";
import { FaCross, FaUserFriends, FaCompass } from "react-icons/fa";

function About() {
  return (
    <section id="about" className="py-28 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* Left Column: Image with Decorative Borders */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -top-4 -left-4 w-full h-full border-2 border-yellow-500 rounded-3xl -z-10 translate-x-2 translate-y-2"></div>
          <img
            src="https://images.unsplash.com/photo-1438232992991-995b7058bbb3"
            alt="Nyanchwa SDA Church Sanctuary"
            className="rounded-3xl shadow-xl w-full object-cover aspect-[4/3] relative z-10"
          />
        </motion.div>

        {/* Right Column: Narrative */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs font-bold uppercase tracking-widest text-yellow-600 bg-yellow-50 px-4 py-2 rounded-full border border-yellow-200">
            Who We Are
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-800 mt-6 mb-6 tracking-tight">
            About Our Church
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed mb-8">
            Nyanchwa Mission Hospital SDA Church exists to make disciples of all people, proclaiming the everlasting gospel in the context of the three angels’ messages of Revelation 14:6-12, and ministering to their physical and spiritual needs.
          </p>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex gap-5 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-yellow-50 flex items-center justify-center text-yellow-600 shrink-0">
                <FaCross size={20} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-800">Worship & Spiritual Growth</h3>
                <p className="text-slate-500 mt-2 text-sm leading-relaxed">
                  Join our weekly Sabbath School, Divine Worship service, afternoon Bible studies, and Wednesday prayer meetings.
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex gap-5 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-yellow-50 flex items-center justify-center text-yellow-600 shrink-0">
                <FaCompass size={20} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-800">Our Sacred Mission</h3>
                <p className="text-slate-500 mt-2 text-sm leading-relaxed">
                  Preparing a community of believers spiritually, mentally, and physically for the glorious soon return of Jesus Christ.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;

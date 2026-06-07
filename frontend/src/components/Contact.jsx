import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaPaperPlane } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="py-28 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-yellow-500/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-yellow-600 bg-yellow-50 px-4 py-2 rounded-full border border-yellow-200">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-800 mt-6 tracking-tight">
            Contact Us
          </h2>
          <div className="w-16 h-1 bg-yellow-500 mx-auto mt-6 rounded-full"></div>
          <p className="mt-6 text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Have questions, need counseling, or want to visit us? Reach out, and our pastoral team will be glad to connect.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-12 items-stretch">
          {/* Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 bg-white text-slate-900 p-8 md:p-12 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between relative overflow-hidden"
          >
            {/* Glow effects */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="space-y-8 relative z-10">
              <h3 className="text-2xl font-bold tracking-tight text-slate-900">Church Information</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                We are located next to Nyanchwa Mission Hospital, serving the community with physical and spiritual healing.
              </p>

              <div className="space-y-6 pt-6 border-t border-slate-200">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                    <FaMapMarkerAlt size={16} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-slate-800">Location</h4>
                    <p className="text-slate-600 text-sm mt-1">Nyanchwa Hospital Rd, Kisii, Kenya</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                    <FaPhoneAlt size={14} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-slate-800">Phone</h4>
                    <p className="text-slate-600 text-sm mt-1">+254 700 000 000</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                    <FaEnvelope size={14} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-slate-800">Email</h4>
                    <p className="text-slate-600 text-sm mt-1">info@nyanchwasdachurch.org</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-3 bg-white p-8 md:p-12 rounded-3xl border border-slate-100 shadow-sm"
          >
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Your Name</label>
                  <input
                    placeholder="Enter your name"
                    className="w-full p-4 rounded-xl border border-slate-200 outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-all duration-200"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Email Address</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full p-4 rounded-xl border border-slate-200 outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-all duration-200"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Message</label>
                <textarea
                  placeholder="How can we assist or pray for you?"
                  rows="5"
                  className="w-full p-4 rounded-xl border border-slate-200 outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-all duration-200 resize-none"
                />
              </div>

              <button className="w-full bg-slate-900 hover:bg-yellow-500 text-white hover:text-slate-900 py-4 rounded-2xl font-bold text-sm tracking-wide transition shadow-md active:scale-98 duration-200 flex items-center justify-center gap-3">
                <FaPaperPlane size={12} />
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;

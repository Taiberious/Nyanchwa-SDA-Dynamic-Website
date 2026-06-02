import { motion } from "framer-motion";
import { FaBroadcastTower } from "react-icons/fa";

function Livestream() {
  return (
    <section
      id="livestream"
      className="py-28 bg-slate-900 text-white relative overflow-hidden"
    >
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-rose-600/10 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
        {/* Heading */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-400 mb-6">
            <FaBroadcastTower size={14} className="animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest">
              Live Broadcast
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Watch Live Worship
          </h2>

          <div className="w-16 h-1 bg-rose-500 mx-auto mt-6 rounded-full"></div>

          <p className="mt-6 text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Can't join us in person? Worship with us online every Sabbath
            starting at 9:00 AM (EAT).
          </p>
        </div>

        {/* Video */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="aspect-video max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl border border-white/10"
        >
          <iframe
            className="w-full h-full"
            src="https://www.youtube-nocookie.com/embed/live_stream?channel=YOUR_CHANNEL_ID"
            title="NAMH SDA Live Streaming"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
}

export default Livestream;
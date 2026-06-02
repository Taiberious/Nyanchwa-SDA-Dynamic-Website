import { motion } from "framer-motion";
import Countdown from "./Countdown";

function Hero() {
  return (
    <section className="min-h-screen py-24 md:py-0 bg-[url('https://images.unsplash.com/photo-1507692049790-de58290a4334')] bg-cover bg-center relative flex items-center overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="https://assets.mixkit.co/videos/preview/mixkit-clouds-and-blue-sky-background-4708-large.mp4" type="video/mp4" />
      </video>

      {/* Dynamic Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40 z-10"></div>

      {/* Background Micro-Animation (Blur glow) */}
      <div className="absolute top-1/4 -right-24 w-96 h-96 bg-yellow-500/10 rounded-full blur-[120px] pointer-events-none z-10"></div>
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-yellow-600/10 rounded-full blur-[150px] pointer-events-none z-10"></div>

      <div className="relative z-20 max-w-5xl mx-auto px-6 md:px-12 w-full text-white">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></span>
            <span className="text-sm font-semibold tracking-wider uppercase text-yellow-400">Seventh-day Adventist Church</span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-black leading-tight tracking-tight text-white mb-6"
          >
            Welcome to <br />
            <span className="text-gradient-gold">Nyanchwa Mission</span> Hospital SDA Church
          </motion.h1>

          {/* Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-300 max-w-2xl leading-relaxed mb-10"
          >
            Preparing hearts for Christ’s soon return through vibrant worship, fellowship, compassionate healing, evangelism, and community outreach.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex gap-4 flex-wrap"
          >
            <a
              href="#sermons"
              className="bg-yellow-500 hover:bg-yellow-400 text-black px-8 py-4 rounded-2xl font-bold tracking-wide transition shadow-lg shadow-yellow-500/20 hover:scale-105 hover:-translate-y-0.5 active:scale-95 duration-200"
            >
              Join Worship
            </a>

            <a
              href="#prayer"
              className="border border-white/30 hover:border-white bg-white/5 hover:bg-white/15 backdrop-blur-md px-8 py-4 rounded-2xl font-semibold tracking-wide transition hover:scale-105 hover:-translate-y-0.5 active:scale-95 duration-200"
            >
              Prayer Request
            </a>
          </motion.div>

          {/* Sabbath Countdown */}
          <Countdown />
        </div>
      </div>
    </section>
  );
}

export default Hero;

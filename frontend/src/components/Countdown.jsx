import { useState, useEffect } from "react";
import { FaClock, FaBroadcastTower } from "react-icons/fa";

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isLive: false,
  });

  const getNextSabbath = () => {
    const now = new Date();
    const resultDate = new Date();
    
    // Set target to Saturday (6th day of week)
    const currentDay = now.getDay();
    const distance = (6 - currentDay + 7) % 7;
    resultDate.setDate(now.getDate() + distance);
    resultDate.setHours(9, 0, 0, 0); // Sabbath School starts at 9:00 AM

    // If it's Saturday and already past 1:00 PM, target next Saturday
    if (currentDay === 6 && now.getHours() >= 13) {
      resultDate.setDate(resultDate.getDate() + 7);
    }
    return resultDate;
  };

  useEffect(() => {
    const target = getNextSabbath();

    const interval = setInterval(() => {
      const now = new Date();
      const difference = target.getTime() - now.getTime();

      // If it is Saturday between 9:00 AM and 1:00 PM, it is LIVE!
      if (now.getDay() === 6 && now.getHours() >= 9 && now.getHours() < 13) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isLive: true });
        return;
      }

      if (difference <= 0) {
        const nextTarget = getNextSabbath();
        const nextDiff = nextTarget.getTime() - now.getTime();
        calculate(nextDiff);
      } else {
        calculate(difference);
      }
    }, 1000);

    const calculate = (diff) => {
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      setTimeLeft({ days, hours, minutes, seconds, isLive: false });
    };

    return () => clearInterval(interval);
  }, []);

  if (timeLeft.isLive) {
    return (
      <div className="mt-8 p-6 bg-rose-600/25 border border-rose-500/40 rounded-3xl backdrop-blur-md max-w-md shadow-lg animate-pulse flex items-center justify-between">
        <div>
          <span className="text-rose-400 font-bold text-xs uppercase tracking-widest flex items-center gap-1.5 mb-1">
            <span className="w-2.5 h-2.5 bg-rose-500 rounded-full animate-ping"></span> Live Broadcast
          </span>
          <h4 className="text-lg font-black text-white">Sabbath Worship Service is LIVE</h4>
          <p className="text-xs text-slate-350 mt-1">Join the congregational live stream now.</p>
        </div>
        <a
          href="#livestream"
          className="bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs uppercase py-3 px-5 rounded-xl transition duration-200 tracking-wider flex items-center gap-1.5"
        >
          <FaBroadcastTower /> Watch Live
        </a>
      </div>
    );
  }

  return (
    <div className="mt-8 p-4 md:p-6 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-md w-full max-w-lg shadow-2xl flex flex-col gap-4">
      <div className="flex items-center gap-2 text-yellow-400 font-bold text-xs uppercase tracking-widest">
        <FaClock />
        <span>Countdown to Sabbath Live Service</span>
      </div>

      <div className="grid grid-cols-4 gap-2 md:gap-4 text-center">
        {[
          { label: "Days", val: timeLeft.days },
          { label: "Hours", val: timeLeft.hours },
          { label: "Mins", val: timeLeft.minutes },
          { label: "Secs", val: timeLeft.seconds },
        ].map((time, idx) => (
          <div key={idx} className="bg-white/5 border border-white/5 p-2 md:p-3 rounded-2xl">
            <span className="text-xl md:text-3xl font-black text-white block tracking-tight">
              {time.val.toString().padStart(2, "0")}
            </span>
            <span className="text-[8px] md:text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1 block">
              {time.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

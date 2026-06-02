import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { fetchMinistryBySlug } from "../../api/ministryApi";
import { useAuth } from "../../context/AuthContext";
import { FaCalendarAlt, FaEnvelope, FaPhone, FaCheckCircle, FaUserCheck, FaChevronLeft } from "react-icons/fa";
import Navbar from "../../components/Navbar";

const MinistryDetails = () => {
  const { slug } = useParams();
  const { user } = useAuth();
  const [ministry, setMinistry] = useState(null);
  const [joined, setJoined] = useState(false);
  const [joinMessage, setJoinMessage] = useState("");

  // Join Form State
  const [showModal, setShowModal] = useState(false);
  const [phone, setPhone] = useState("");
  const [statementOfIntent, setStatementOfIntent] = useState("");
  const [submittingJoin, setSubmittingJoin] = useState(false);

  const fallbacks = {
    "music-ministry": {
      name: "Music Ministry",
      description: "Leading the congregation in worship through hymns, choirs, praise, and inspirational melodies. The Music Ministry is the heart of our praise worship services, bringing members together in song and spiritual elevation.",
      mission: "To inspire and lead the congregation in deep, meaningful worship of God through holy, scripture-based music.",
      vision: "A church united in voice and spirit, singing praises to the Lord.",
      contactEmail: "music@namhchurch.org",
      contactPhone: "+254 712 345678",
      meetingSchedule: "Saturdays 2:00 PM - 4:00 PM, Wednesdays 5:30 PM",
      activities: [
        "Weekly Choir Rehearsals",
        "Sabbath Praise & Worship Services",
        "Quarterly Musical Concerts & Choral Festivals",
        "Youth Chorister Training & Vocal Coaching"
      ],
      gallery: [
        "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop"
      ]
    },
    "prayer-ministry": {
      name: "Prayer Ministry",
      description: "Interceding for members, families, and our local community through dedicated prayer services. We believe prayer is the key in the hand of faith to unlock heaven's storehouse.",
      mission: "To build a praying church that seeks God's face constantly and stands in the gap for others.",
      vision: "A spiritual sanctuary where every member finds peace and strength through dynamic prayer.",
      contactEmail: "prayer@namhchurch.org",
      contactPhone: "+254 723 456789",
      meetingSchedule: "Daily Morning Prayers: 5:00 AM - 6:00 AM, Fridays 5:00 PM",
      activities: [
        "Daily Dawn Devotionals",
        "Wednesday Evening Intercessory Prayers",
        "Monthly Half-Day Prayer Vigils & Fasting",
        "Hospital Visitation and Healing Prayer Circles"
      ],
      gallery: [
        "https://images.unsplash.com/photo-1544764200-d834fd210a23?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1507692049790-de58290a4334?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?q=80&w=800&auto=format&fit=crop"
      ]
    },
    "children-ministry": {
      name: "Children Ministry",
      description: "Teaching young minds biblical values through active Sabbath School and spiritual activities. Our teachers are committed to laying a strong spiritual foundation in the early years of life.",
      mission: "To nurture children into a loving, serving relationship with Jesus Christ.",
      vision: "Every child in our community growing in grace and the knowledge of God.",
      contactEmail: "children@namhchurch.org",
      contactPhone: "+254 734 567890",
      meetingSchedule: "Saturdays 9:00 AM - 10:30 AM (Sabbath School)",
      activities: [
        "Sabbath School Classes (Beginner, Kindergarten, Primary)",
        "Vacation Bible School (VBS) Annual Camps",
        "Children's Story time & Puppet Shows",
        "Junior Choir and Scripture Recitation"
      ],
      gallery: [
        "https://images.unsplash.com/photo-1489710437720-ebb67ec84dd2?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1472289065668-ce650ac443d2?q=80&w=800&auto=format&fit=crop"
      ]
    },
    "youth-ministry": {
      name: "Youth Ministry",
      description: "Empowering young people spiritually, socially, and mentally through vibrant fellowship, community services, and leadership training. We encourage young adults to be active disciples.",
      mission: "To lead youth into a saving relationship with Christ and equip them for service.",
      vision: "A vibrant generation of young people standing firm in truth and reaching others.",
      contactEmail: "youth@namhchurch.org",
      contactPhone: "+254 745 678901",
      meetingSchedule: "Saturdays 2:35 PM - 4:30 PM (AY Youth Fellowship)",
      activities: [
        "Adventist Youth (AY) Fellowship",
        "Youth Camps & Hiking Expeditions",
        "Community Cleaning & Outreach Projects",
        "Career Guidance, Talents Night & Bible Trivia"
      ],
      gallery: [
        "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1529070538774-1843cb3265df?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800&auto=format&fit=crop"
      ]
    },
    "bible-study": {
      name: "Bible Study",
      description: "Deepening understanding of prophecy and scripture through weekly lesson study. We study to show ourselves approved unto God, workmen that need not be ashamed.",
      mission: "To systematically study the Word of God, uncovering practical truths for daily living.",
      vision: "A scripturally grounded congregation ready to share the everlasting gospel.",
      contactEmail: "biblestudy@namhchurch.org",
      contactPhone: "+254 756 789012",
      meetingSchedule: "Saturdays 9:00 AM - 10:00 AM (Lesson Discussion)",
      activities: [
        "Sabbath School Quarterly Lesson Discussion",
        "Mid-week Prophecy Seminars",
        "Home Bible Study Groups",
        "Bible Marking & Memorization Challenges"
      ],
      gallery: [
        "https://images.unsplash.com/photo-1504052434569-70ad58565b90?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1438243447756-97db78fc814c?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1507692049790-de58290a4334?q=80&w=800&auto=format&fit=crop"
      ]
    },
    "hospital-outreach": {
      name: "Hospital Outreach",
      description: "Serving patients, medical staff, and visitors at Nyanchwa Hospital through compassionate missionary care, prayers, and distribution of inspirational materials.",
      mission: "To follow Christ's ministry of healing, offering comfort and spiritual hope to the sick.",
      vision: "A source of light, healing, and hope within the hospital community.",
      contactEmail: "outreach@namhchurch.org",
      contactPhone: "+254 767 890123",
      meetingSchedule: "Saturdays 2:00 PM (Ward Visitations)",
      activities: [
        "Weekly Hospital Ward Visits & Prayers",
        "Distribution of Steps to Christ & Devotionals",
        "Assisting needy patients with care packages",
        "Staff Devotion & Encouragement Services"
      ],
      gallery: [
        "https://images.unsplash.com/photo-1476703993599-0035a21b17a9?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800&auto=format&fit=crop"
      ]
    }
  };

  useEffect(() => {
    const loadMinistry = async () => {
      try {
        const { data } = await fetchMinistryBySlug(slug);
        if (data) {
          setMinistry(data);
        } else {
          setMinistry(fallbacks[slug] || fallbacks["music-ministry"]);
        }
      } catch (error) {
        console.log("Error loading ministry from DB, using fallback", error);
        setMinistry(fallbacks[slug] || fallbacks["music-ministry"]);
      }
    };

    loadMinistry();
  }, [slug]);

  const handleJoinClick = () => {
    if (!user) {
      setJoinMessage("Please sign in to join this ministry.");
      return;
    }
    setShowModal(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!statementOfIntent.trim()) return;

    setSubmittingJoin(true);
    setJoinMessage("");
    try {
      const token = localStorage.getItem("token");
      // Fallback fallback Mongo ID if slug is used
      const ministryId = ministry._id || "66574f039de84ef63fc7ca4e";

      await axios.post(
        `http://localhost:5000/api/ministries/${ministryId}/signup`,
        { phone, statementOfIntent },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setJoined(true);
      setShowModal(false);
    } catch (err) {
      setJoinMessage(err.response?.data?.message || "You have already applied or cannot apply at this time.");
    } finally {
      setSubmittingJoin(false);
    }
  };

  if (!ministry) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-slate-900">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-500"></div>
      </div>
    );
  }

  const primaryImage = ministry.gallery?.[0] || "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200&auto=format&fit=crop";

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-slate-950 text-slate-100 pb-20 pt-16">
        {/* Hero Banner */}
        <div className="relative h-[450px] w-full overflow-hidden animate-fade-in">
          <img
            src={primaryImage}
            alt={ministry.name}
            className="w-full h-full object-cover brightness-[0.4]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
          <div className="absolute bottom-10 left-0 w-full">
            <div className="max-w-6xl mx-auto px-6">
              <Link to="/ministries" className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-350 font-semibold mb-4 transition text-sm">
                <FaChevronLeft size={12} /> Back to Ministries
              </Link>
              <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight">
                {ministry.name}
              </h1>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left/Middle Column (Details) */}
          <div className="lg:col-span-2 space-y-10">
            <div className="bg-slate-900 border border-slate-850 p-8 rounded-3xl space-y-6 shadow-xl">
              <h2 className="text-2xl font-black text-white tracking-tight">About {ministry.name}</h2>
              <p className="text-slate-350 leading-relaxed text-base">
                {ministry.description}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-slate-900 border border-slate-850 p-8 rounded-3xl space-y-4">
                <h3 className="text-lg font-bold text-emerald-450 tracking-tight">Our Mission</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{ministry.mission || "To serve, support and uplift our congregation."}</p>
              </div>
              <div className="bg-slate-900 border border-slate-850 p-8 rounded-3xl space-y-4">
                <h3 className="text-lg font-bold text-emerald-450 tracking-tight">Our Vision</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{ministry.vision || "A community united in service and love."}</p>
              </div>
            </div>

            {/* Activities */}
            <div className="bg-slate-900 border border-slate-850 p-8 rounded-3xl space-y-6">
              <h2 className="text-2xl font-black text-white tracking-tight">Ministry Activities</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {ministry.activities?.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-slate-950 rounded-2xl border border-slate-850">
                    <span className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 animate-pulse">
                      {index + 1}
                    </span>
                    <p className="text-slate-200 text-sm leading-relaxed">{activity}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Gallery Grid */}
            {ministry.gallery && ministry.gallery.length > 0 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-black text-white tracking-tight">Ministry Gallery</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {ministry.gallery.map((img, index) => (
                    <div key={index} className="group relative h-48 overflow-hidden rounded-2xl border border-slate-850 bg-slate-900">
                      <img
                        src={img}
                        alt=""
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column (Info Sidebar & Action) */}
          <div className="space-y-8">
            <div className="bg-slate-900 border border-slate-850 p-8 rounded-3xl space-y-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-xl animate-pulse"></div>
              <h3 className="text-xl font-black text-white tracking-tight">Schedule & Contacts</h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-950 text-emerald-400 border border-slate-850 rounded-xl">
                    <FaCalendarAlt size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Weekly Schedule</h4>
                    <p className="text-slate-200 text-sm mt-1 font-semibold">{ministry.meetingSchedule}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-950 text-emerald-400 border border-slate-850 rounded-xl">
                    <FaEnvelope size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email Address</h4>
                    <p className="text-slate-200 text-sm mt-1">{ministry.contactEmail}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-950 text-emerald-400 border border-slate-850 rounded-xl">
                    <FaPhone size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Phone Support</h4>
                    <p className="text-slate-200 text-sm mt-1">{ministry.contactPhone}</p>
                  </div>
                </div>
              </div>

              {/* Join Action Panel */}
              <div className="pt-6 border-t border-slate-800 space-y-4">
                {joined ? (
                  <div className="flex items-center gap-2 p-4 bg-emerald-950/50 border border-emerald-800 text-emerald-300 rounded-2xl text-xs font-semibold">
                    <FaCheckCircle className="text-emerald-400 shrink-0" size={16} />
                    <span>Application Submitted Successfully!</span>
                  </div>
                ) : (
                  <button
                    onClick={handleJoinClick}
                    className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold py-3.5 px-6 rounded-2xl transition duration-200 uppercase tracking-wider text-xs shadow-lg shadow-emerald-500/10 cursor-pointer text-center"
                  >
                    Apply to Join Ministry
                  </button>
                )}

                {joinMessage && !joined && (
                  <p className="text-xs text-rose-450 text-center font-medium mt-2">{joinMessage}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Join Overlay Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-850 rounded-3xl w-full max-w-lg p-8 space-y-6 shadow-2xl relative">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <FaUserCheck className="text-emerald-400" /> Apply to Join {ministry.name}
              </h3>
              
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-2">Phone Number</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. +254 712 345678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl p-3.5 text-slate-200 outline-none transition text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-2">Statement of Intent</label>
                  <textarea
                    placeholder="Why would you like to join the department, and what skills or background can you bring?"
                    required
                    rows={4}
                    value={statementOfIntent}
                    onChange={(e) => setStatementOfIntent(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl p-3.5 text-slate-200 outline-none transition text-sm resize-none"
                  />
                </div>

                {joinMessage && (
                  <p className="text-xs text-rose-450 font-semibold text-center">{joinMessage}</p>
                )}

                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 bg-slate-950 border border-slate-800 hover:bg-slate-850 text-white font-bold py-3.5 rounded-xl transition text-xs uppercase tracking-wider cursor-pointer text-center"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submittingJoin || !statementOfIntent.trim()}
                    className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold py-3.5 rounded-xl transition text-xs uppercase tracking-wider cursor-pointer text-center"
                  >
                    {submittingJoin ? "Submitting..." : "Submit Application"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default MinistryDetails;
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchGalleryItem } from "../../api/galleryApi";
import { FaChevronLeft, FaCalendarAlt, FaCameraRetro } from "react-icons/fa";

export default function GalleryDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  const fallbacks = [
    {
      _id: "1",
      title: "Holy Sabbath Worship",
      image: "https://images.unsplash.com/photo-1438232992991-995b671e4668?w=1200&q=80",
      description: "Vibrant and faithful congregational worship on the Holy Sabbath day at Nyanchwa Church. Members gathered in songs of praise and focused on the scriptural teachings.",
      uploadedAt: "2026-05-16T10:00:00Z"
    },
    {
      _id: "2",
      title: "Medical & Health Outreach",
      image: "https://images.unsplash.com/photo-1601142634808-38923eb7c560?w=1200&q=80",
      description: "Outreach health checkups and compassion services at the Nyanchwa Mission Hospital grounds. Free consultations, checkups, and spiritual materials were offered to the public.",
      uploadedAt: "2026-05-15T09:00:00Z"
    },
    {
      _id: "3",
      title: "Divine Worship Praise",
      image: "https://images.unsplash.com/photo-1507692049790-de58290a4334?w=1200&q=80",
      description: "Singing praises to the Almighty during our Saturday morning Divine Service, led by the Crown Ministers choir.",
      uploadedAt: "2026-05-10T11:30:00Z"
    },
    {
      _id: "4",
      title: "Christian Fellowship & Love",
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=80",
      description: "Warm and caring fellowship lunch time shared with visitors and members, strengthening the family bonds within the church community.",
      uploadedAt: "2026-05-09T13:00:00Z"
    },
    {
      _id: "5",
      title: "Youth Pathfinders Camp",
      image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&q=80",
      description: "Adventist Youth pathfinder camping, outdoor training, and nature expeditions. Developing leaders for tomorrow.",
      uploadedAt: "2026-05-02T16:00:00Z"
    },
    {
      _id: "6",
      title: "Sabbath Bible Studies",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&q=80",
      description: "In-depth Sabbath School Bible study group exploring prophecies and historical scriptures, bringing together adults and youths alike.",
      uploadedAt: "2026-04-25T09:30:00Z"
    }
  ];

  useEffect(() => {
    const loadItem = async () => {
      try {
        const res = await fetchGalleryItem(id);
        if (res.data) {
          setItem(res.data);
        } else {
          const fallback = fallbacks.find((f) => f._id === id);
          setItem(fallback || fallbacks[0]);
        }
      } catch (error) {
        console.log("Error fetching single item, using fallbacks", error);
        const fallback = fallbacks.find((f) => f._id === id);
        setItem(fallback || fallbacks[0]);
      } finally {
        setLoading(false);
      }
    };
    loadItem();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-slate-950 text-slate-100">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-500"></div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center gap-4 text-slate-400">
        <h2 className="text-2xl font-bold">Image not found</h2>
        <Link to="/gallery" className="text-yellow-500 font-semibold hover:underline">Back to Gallery</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-24">
      <div className="max-w-5xl mx-auto px-6 space-y-8">
        {/* Back navigation */}
        <Link to="/gallery" className="inline-flex items-center gap-2 text-yellow-500 hover:text-yellow-400 font-semibold transition text-sm">
          <FaChevronLeft size={12} /> Back to Gallery
        </Link>

        {/* Cinematic Card layout */}
        <div className="bg-slate-900 border border-slate-850 rounded-[32px] overflow-hidden shadow-2xl">
          {/* Large image display */}
          <div className="relative w-full overflow-hidden bg-black max-h-[600px] flex items-center justify-center">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Details Section */}
          <div className="p-8 md:p-12 space-y-6">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 border-b border-slate-800 pb-6">
              <div className="space-y-2">
                <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
                  {item.title}
                </h1>
                <div className="flex items-center gap-2 text-yellow-500 font-bold text-xs uppercase tracking-wider">
                  <FaCameraRetro /> Photo Diary
                </div>
              </div>

              <div className="flex items-center gap-2 text-slate-400 text-xs md:text-sm font-semibold shrink-0 bg-slate-850 px-4 py-2.5 rounded-2xl border border-slate-800">
                <FaCalendarAlt className="text-yellow-500" />
                <span>Uploaded on {new Date(item.uploadedAt || item.createdAt).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Photo Story & Context</h3>
              <p className="text-slate-300 text-base md:text-lg leading-relaxed font-normal">
                {item.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

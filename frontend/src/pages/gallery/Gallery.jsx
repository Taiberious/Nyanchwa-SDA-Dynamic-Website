import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchGallery, uploadGalleryItem, deleteGalleryItem } from "../../api/galleryApi";
import { useAuth } from "../../context/AuthContext";
import { FaPlus, FaTrash, FaImage, FaSpinner, FaFolderOpen, FaArrowRight } from "react-icons/fa";

export default function Gallery() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);

  // Form states
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");

  const fallbacks = [
    {
      _id: "1",
      title: "Holy Sabbath Worship",
      image: "https://images.unsplash.com/photo-1438232992991-995b671e4668?w=800&q=80",
      description: "Vibrant and faithful congregational worship on the Holy Sabbath day at Nyanchwa Church.",
      uploadedAt: "2026-05-16T10:00:00Z"
    },
    {
      _id: "2",
      title: "Medical & Health Outreach",
      image: "https://images.unsplash.com/photo-1601142634808-38923eb7c560?w=800&q=80",
      description: "Outreach health checkups and compassion services at the Nyanchwa Mission Hospital grounds.",
      uploadedAt: "2026-05-15T09:00:00Z"
    },
    {
      _id: "3",
      title: "Divine Worship Praise",
      image: "https://images.unsplash.com/photo-1507692049790-de58290a4334?w=800&q=80",
      description: "Singing praises to the Almighty during our Saturday morning Divine Service.",
      uploadedAt: "2026-05-10T11:30:00Z"
    },
    {
      _id: "4",
      title: "Christian Fellowship & Love",
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
      description: "Warm and caring fellowship lunch time shared with visitors and members.",
      uploadedAt: "2026-05-09T13:00:00Z"
    },
    {
      _id: "5",
      title: "Youth Pathfinders Camp",
      image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80",
      description: "Adventist Youth pathfinder camping, outdoor training, and nature expeditions.",
      uploadedAt: "2026-05-02T16:00:00Z"
    },
    {
      _id: "6",
      title: "Sabbath Bible Studies",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
      description: "In-depth Sabbath School Bible study group exploring prophecies and historical scriptures.",
      uploadedAt: "2026-04-25T09:30:00Z"
    }
  ];

  const loadGallery = async () => {
    try {
      const res = await fetchGallery();
      if (res.data && res.data.length > 0) {
        setItems(res.data);
      } else {
        setItems(fallbacks);
      }
    } catch (error) {
      console.log("Error loading gallery, using fallbacks", error);
      setItems(fallbacks);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGallery();
  }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!title || !image) {
      alert("Title and Image URL are required");
      return;
    }
    setUploading(true);
    try {
      await uploadGalleryItem({ title, image, description });
      setTitle("");
      setImage("");
      setDescription("");
      setShowAddForm(false);
      loadGallery();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to upload image");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    if (!confirm("Are you sure you want to delete this gallery item?")) {
      return;
    }
    try {
      await deleteGalleryItem(id);
      loadGallery();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete item");
    }
  };

  const hasUploadAccess = user && [
    "superadmin", "admin", "mediateam"
  ].includes(user.role.toLowerCase().replace(/[\s_-]+/g, ""));

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-slate-950 text-slate-100">
        <FaSpinner className="animate-spin text-yellow-500 text-4xl" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16 border-b border-slate-800 pb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-yellow-500 bg-yellow-500/5 px-4 py-2 rounded-full border border-yellow-500/20">
              Life At Nyanchwa
            </span>
            <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight mt-4 flex items-center gap-3">
              <FaImage className="text-yellow-500" /> Our Church Gallery
            </h1>
            <p className="text-slate-400 text-lg mt-3 max-w-2xl leading-relaxed">
              Explore photo diaries of our worship services, outreach programs, camps, and community fellowships.
            </p>
          </div>

          {hasUploadAccess && (
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="bg-yellow-500 hover:bg-yellow-450 text-slate-950 px-6 py-3.5 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all duration-200 active:scale-95 flex items-center gap-2 cursor-pointer shadow-lg shadow-yellow-500/10"
            >
              <FaPlus /> {showAddForm ? "Close Form" : "Upload Photo"}
            </button>
          )}
        </div>

        {/* Upload form */}
        {showAddForm && (
          <form onSubmit={handleUpload} className="mb-12 bg-slate-900 border border-slate-800 p-8 rounded-3xl max-w-2xl mx-auto space-y-5 shadow-2xl">
            <h2 className="text-xl font-black text-white">Add New Photo to Gallery</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Photo Title</label>
                <input
                  type="text"
                  placeholder="e.g. Pathfinder Campout"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 rounded-2xl p-4 text-sm text-slate-100 outline-none focus:border-yellow-500 transition"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Image URL</label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/... or upload URL"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 rounded-2xl p-4 text-sm text-slate-100 outline-none focus:border-yellow-500 transition"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Description</label>
                <textarea
                  placeholder="Tell the story behind this photo..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 rounded-2xl p-4 text-sm text-slate-100 outline-none focus:border-yellow-500 transition h-28 resize-none"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={uploading}
              className="w-full bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-bold py-4 rounded-2xl text-xs uppercase tracking-wider transition cursor-pointer"
            >
              {uploading ? "Uploading..." : "Save Image"}
            </button>
          </form>
        )}

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item) => (
            <Link
              key={item._id}
              to={`/gallery/${item._id}`}
              className="group bg-slate-900 border border-slate-850 rounded-3xl overflow-hidden hover:border-slate-750 transition-all duration-300 shadow-lg flex flex-col justify-between"
            >
              <div className="relative overflow-hidden aspect-video bg-slate-950">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <span className="text-yellow-500 font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                    View Full Image <FaArrowRight />
                  </span>
                </div>
              </div>
              <div className="p-6 space-y-3">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-bold text-white tracking-tight leading-tight group-hover:text-yellow-500 transition duration-200">
                    {item.title}
                  </h3>
                  {hasUploadAccess && item._id !== "1" && item._id !== "2" && item._id !== "3" && item._id !== "4" && item._id !== "5" && item._id !== "6" && (
                    <button
                      onClick={(e) => handleDelete(e, item._id)}
                      className="text-rose-500 hover:text-rose-400 p-2 bg-rose-500/5 hover:bg-rose-500/10 rounded-xl transition cursor-pointer"
                      title="Delete image"
                    >
                      <FaTrash size={12} />
                    </button>
                  )}
                </div>
                <p className="text-slate-400 text-sm leading-relaxed line-clamp-2">
                  {item.description}
                </p>
                <div className="pt-4 border-t border-slate-850 flex justify-between items-center text-xs text-slate-500 font-medium">
                  <span>Photo Detail</span>
                  <span>{new Date(item.uploadedAt || item.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {items.length === 0 && (
          <div className="text-center py-24 bg-slate-900 rounded-3xl border border-slate-850 flex flex-col justify-center items-center gap-4 text-slate-500">
            <FaFolderOpen className="text-4xl text-slate-700" />
            <p>No photos uploaded yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import axios from "../../api/axios";

export default function ManageSermons() {
    const [sermons, setSermons] = useState([]);
    const [loading, setLoading] = useState(true);

    // 📥 Fetch sermons
    const fetchSermons = async () => {
        try {
            const res = await axios.get("/sermons");
            setSermons(res.data);
        } catch (error) {
            console.error("Error fetching sermons:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSermons();
    }, []);

    // 🗑️ Delete sermon
    const deleteSermon = async (id) => {
        try {
            await axios.delete(`/sermons/${id}`);
            setSermons((prev) => prev.filter((s) => s._id !== id));
        } catch (error) {
            console.error("Delete error:", error);
        }
    };

    return (
        <div className="p-6 text-white">
            <h1 className="text-2xl font-bold mb-4">Manage Sermons</h1>

            {loading ? (
                <p>Loading sermons...</p>
            ) : sermons.length === 0 ? (
                <p>No sermons found.</p>
            ) : (
                <div className="grid gap-4">
                    {sermons.map((sermon) => (
                        <div
                            key={sermon._id}
                            className="bg-gray-800 p-4 rounded-lg flex justify-between items-center"
                        >
                            <div>
                                <h2 className="text-xl font-semibold">{sermon.title}</h2>
                                <p className="text-gray-300">{sermon.preacher}</p>
                                <a
                                    href={sermon.mediaUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-blue-400"
                                >
                                    View Sermon
                                </a>
                            </div>

                            <button
                                onClick={() => deleteSermon(sermon._id)}
                                className="bg-red-600 px-3 py-1 rounded"
                            >
                                Delete
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
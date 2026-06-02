import { useEffect, useState } from "react";
import axios from "../../api/axios";

export default function ManageMinistries() {
    const [ministries, setMinistries] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchMinistries = async () => {
        try {
            const res = await axios.get("/ministries");
            setMinistries(res.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMinistries();
    }, []);

    const deleteMinistry = async (id) => {
        try {
            await axios.delete(`/ministries/${id}`);

            setMinistries((prev) =>
                prev.filter((m) => m._id !== id)
            );
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="p-6 text-white">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">
                    Manage Ministries
                </h1>

                <button className="bg-blue-600 px-4 py-2 rounded-lg">
                    Add Ministry
                </button>
            </div>

            {loading ? (
                <p>Loading ministries...</p>
            ) : ministries.length === 0 ? (
                <p>No ministries found.</p>
            ) : (
                <div className="grid gap-4">
                    {ministries.map((ministry) => (
                        <div
                            key={ministry._id}
                            className="bg-gray-800 rounded-xl p-4 flex justify-between items-center"
                        >
                            <div>
                                <h2 className="text-2xl font-semibold">
                                    {ministry.name}
                                </h2>

                                <p className="text-gray-300">
                                    {ministry.description?.substring(0, 120)}...
                                </p>

                                <p className="text-sm text-gray-400 mt-2">
                                    {ministry.contactEmail}
                                </p>
                            </div>

                            <div className="flex gap-3">
                                <button className="bg-yellow-500 px-4 py-2 rounded-lg">
                                    Edit
                                </button>

                                <button
                                    onClick={() => deleteMinistry(ministry._id)}
                                    className="bg-red-600 px-4 py-2 rounded-lg"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
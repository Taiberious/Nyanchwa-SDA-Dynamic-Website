import { useEffect, useState } from "react";
import { getUsers, updateUserRole, deleteUser } from "../../api/userApi";
import { FaUserShield, FaTrash, FaCheckCircle, FaSpinner } from "react-icons/fa";

export default function ManageUsers() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(null);
    const [notification, setNotification] = useState("");

    const roles = [
        { value: "member", label: "Member" },
        { value: "super_admin", label: "Super Admin" },
        { value: "admin", label: "Church Admin" },
        { value: "pastor", label: "Pastor" },
        { value: "elder", label: "Elder" },
        { value: "chorister", label: "Chorister" },
        { value: "lesson_teacher", label: "Lesson Teacher" },
        { value: "ministry_leader", label: "Ministry Leader" },
        { value: "treasurer", label: "Treasurer" },
        { value: "event_coordinator", label: "Event Coordinator" },
        { value: "media_team", label: "Media Team" }
    ];

    const fetchUsers = async () => {
        try {
            const res = await getUsers();
            setUsers(res.data);
        } catch (error) {
            console.error("Error fetching users:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleRoleChange = async (userId, newRole) => {
        setActionLoading(userId);
        try {
            await updateUserRole(userId, newRole);
            setNotification("Role updated successfully!");
            setTimeout(() => setNotification(""), 3000);
            fetchUsers();
        } catch (error) {
            alert(error.response?.data?.message || "Failed to update role");
        } finally {
            setActionLoading(null);
        }
    };

    const handleDelete = async (userId) => {
        if (!confirm("Are you sure you want to remove this user from the system?")) {
            return;
        }
        setActionLoading(userId);
        try {
            await deleteUser(userId);
            setNotification("User deleted successfully!");
            setTimeout(() => setNotification(""), 3000);
            fetchUsers();
        } catch (error) {
            alert(error.response?.data?.message || "Failed to delete user");
        } finally {
            setActionLoading(null);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-500"></div>
            </div>
        );
    }

    return (
        <div className="p-6 bg-slate-900 min-h-screen text-slate-100 rounded-3xl border border-slate-800 shadow-xl">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-white flex items-center gap-3">
                        <FaUserShield className="text-yellow-500" />
                        Manage Church Directory
                    </h1>
                    <p className="text-slate-400 text-sm mt-1">Assign roles and manage user access permissions.</p>
                </div>
            </div>

            {notification && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-950 border border-emerald-800 text-emerald-300 text-sm flex items-center gap-2">
                    <FaCheckCircle />
                    {notification}
                </div>
            )}

            <div className="grid gap-6">
                {users.map((u) => (
                    <div
                        key={u._id}
                        className="bg-slate-800 border border-slate-700/60 p-6 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition hover:border-slate-650"
                    >
                        <div className="space-y-1">
                            <h2 className="text-lg font-bold text-white tracking-tight">
                                {u.name}
                            </h2>
                            <p className="text-slate-450 text-xs font-mono">{u.email}</p>
                            <span className="inline-block mt-2 text-xs font-semibold px-3 py-1 rounded-full bg-slate-750 text-slate-300 border border-slate-700">
                                Current: <strong className="text-yellow-500 font-bold uppercase">{u.role || "Member"}</strong>
                            </span>
                        </div>

                        <div className="flex items-center gap-4 w-full md:w-auto">
                            {actionLoading === u._id ? (
                                <FaSpinner className="animate-spin text-yellow-500" />
                            ) : (
                                <>
                                    <select
                                        value={u.role || "member"}
                                        onChange={(e) => handleRoleChange(u._id, e.target.value)}
                                        className="bg-slate-700 border border-slate-600 text-white rounded-xl p-3 text-xs font-bold outline-none focus:border-yellow-500 transition cursor-pointer"
                                    >
                                        {roles.map((r) => (
                                            <option key={r.value} value={r.value}>
                                                {r.label}
                                            </option>
                                        ))}
                                    </select>

                                    <button
                                        onClick={() => handleDelete(u._id)}
                                        className="bg-rose-500/10 hover:bg-rose-500/20 text-rose-450 p-3 rounded-xl transition border border-rose-500/20 cursor-pointer"
                                        title="Delete user"
                                    >
                                        <FaTrash size={14} className="text-rose-500" />
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                ))}

                {users.length === 0 && (
                    <div className="text-center py-10 text-slate-500">
                        No registered users found.
                    </div>
                )}
            </div>
        </div>
    );
}
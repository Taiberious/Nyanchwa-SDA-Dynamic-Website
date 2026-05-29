import { useEffect, useState } from "react";
import { getUsers } from "../api/userApi";

export default function ManageUsers() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        getUsers().then((res) => setUsers(res.data));
    }, []);

    return (
        <div className="p-6 text-white">
            <h1>Users</h1>
            {users.map((u) => (
                <div key={u._id}>{u.name}</div>
            ))}
        </div>
    );
}
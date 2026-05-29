import { Outlet } from "react-router-dom";

export default function AdminLayout() {
    return (
        <div className="flex">
            <aside className="w-64 bg-gray-900 text-white p-4">
                Admin Menu
            </aside>

            <main className="flex-1 p-6 bg-gray-800 min-h-screen">
                <Outlet />
            </main>
        </div>
    );
}
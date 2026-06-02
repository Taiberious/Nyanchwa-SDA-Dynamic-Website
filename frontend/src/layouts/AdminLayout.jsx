import { Link } from "react-router-dom";

export default function Sidebar() {
    return (
        <aside className="w-72 bg-black border-r border-gray-800 p-6">
            <h1 className="text-3xl font-bold mb-10">
                Church Admin
            </h1>

            <nav className="flex flex-col gap-4">
                <Link
                    to="/dashboard"
                    className="hover:bg-gray-800 p-3 rounded-lg"
                >
                    Dashboard
                </Link>

                <Link
                    to="/dashboard/users"
                    className="hover:bg-gray-800 p-3 rounded-lg"
                >
                    Users
                </Link>

                <Link
                    to="/dashboard/ministries"
                    className="hover:bg-gray-800 p-3 rounded-lg"
                >
                    Ministries
                </Link>

                <Link
                    to="/dashboard/sermons"
                    className="hover:bg-gray-800 p-3 rounded-lg"
                >
                    Sermons
                </Link>

                <Link
                    to="/dashboard/events"
                    className="hover:bg-gray-800 p-3 rounded-lg"
                >
                    Events
                </Link>

                <Link
                    to="/dashboard/donations"
                    className="hover:bg-gray-800 p-3 rounded-lg"
                >
                    Donations
                </Link>

                <Link
                    to="/dashboard/prayers"
                    className="hover:bg-gray-800 p-3 rounded-lg"
                >
                    Prayer Requests
                </Link>
            </nav>
        </aside>
    );
}
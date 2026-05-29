import { Outlet } from "react-router-dom";

export default function MainLayout() {
    return (
        <div>
            <header className="p-4 bg-blue-900 text-white">Church System</header>
            <main>
                <Outlet />
            </main>
        </div>
    );
}
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopBar from './TopBar';

export default function Layout() {
    return (
        <div className="min-h-screen bg-base bg-radial-glow">
            <Sidebar />
            <TopBar />
            <main className="ml-[72px] pt-14 min-h-screen">
                <div className="p-6">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}

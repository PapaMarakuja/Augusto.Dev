import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

export default function Layout() {
    return (
        <div id='layoutRef' className="relative flex min-h-screen w-full flex-col bg-background-light">
            <Header />
            <main className="flex-1 flex flex-col items-center w-full">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}

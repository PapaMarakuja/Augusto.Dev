import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCode } from '@fortawesome/free-solid-svg-icons';
import { mobileMenuAnimation } from '../../utils/animations';

export default function Header() {
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const menuItemsRef = useRef<HTMLDivElement>(null);

    const isActive = (path: string) => location.pathname === path;

    const toggleMenu = () => {
        if (!menuRef.current) return;
        scrollToTop();

        const container = menuRef.current;
        const items = Array.from(menuItemsRef.current?.children || []);

        if (!isOpen) {
            setIsOpen(true);
            document.body.style.overflow = 'hidden';
            const layoutRef = document.getElementById('layoutRef');
            if (layoutRef) layoutRef.style.overflow = 'hidden';
            mobileMenuAnimation.open(container, items);
        } else {
            document.body.style.overflow = '';
            const layoutRef = document.getElementById('layoutRef');
            if (layoutRef) layoutRef.style.overflow = '';
            mobileMenuAnimation.close(container, items, () => setIsOpen(false));
        }
    };

    const scrollToTop = () => {
        setTimeout(() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 10);
    }

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = '';
            const layoutRef = document.getElementById('layoutRef');
            if (layoutRef) layoutRef.style.overflow = '';
            const container = menuRef.current;
            if (container && menuItemsRef.current) {
                const items = Array.from(menuItemsRef.current.children);
                mobileMenuAnimation.close(container, items, () => setIsOpen(false));
            }
        }
    }, [location]);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
            <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8">
                <Link onClick={scrollToTop} to="/" className="flex items-center gap-4 z-[60] relative">
                    <div className="flex items-center justify-center rounded-lg bg-primary/10 p-2 transition-colors duration-300">
                        <FontAwesomeIcon icon={faCode} className="text-primary text-[20px]" />
                    </div>
                    <h2 className={`text-lg font-bold leading-tight tracking-tight transition-colors duration-300 ${isOpen ? 'text-white' : 'text-slate-900'}`}>Augusto.Dev</h2>
                </Link>

                <nav className="hidden md:flex flex-1 justify-end items-center gap-8">
                    <div className="flex items-center gap-6">
                        <Link
                            onClick={scrollToTop}
                            to="/"
                            className={`text-sm font-medium transition-colors ${isActive('/') ? 'text-primary' : 'text-slate-900 hover:text-primary'
                                }`}
                        >
                            Início
                        </Link>
                        <Link
                            onClick={scrollToTop}
                            to="/about"
                            className={`text-sm font-medium transition-colors ${isActive('/about') ? 'text-primary' : 'text-slate-900 hover:text-primary'
                                }`}
                        >
                            Sobre Mim
                        </Link>
                        <Link
                            onClick={scrollToTop}
                            to="/experience"
                            className={`text-sm font-medium transition-colors ${isActive('/experience') ? 'text-primary' : 'text-slate-900 hover:text-primary'
                                }`}
                        >
                            Experiência
                        </Link>
                        <Link
                            onClick={scrollToTop}
                            to="/skills"
                            className={`text-sm font-medium transition-colors ${isActive('/skills') ? 'text-primary' : 'text-slate-900 hover:text-primary'
                                }`}
                        >
                            Skills
                        </Link>
                    </div>
                    <Link
                        onClick={scrollToTop}
                        to="/contact"
                        className="flex h-10 items-center justify-center rounded-lg bg-primary px-5 text-sm font-bold text-white shadow-sm hover:bg-primary/90 transition-colors cursor-pointer"
                    >
                        Contato
                    </Link>
                </nav>

                <button
                    className="md:hidden z-[60] relative flex flex-col justify-center gap-1.5 w-8 h-8 cursor-pointer group"
                    onClick={() => { toggleMenu(); scrollToTop(); }}
                    aria-label="Toggle Menu"
                >
                    <span className={`block w-full h-0.5 rounded-full transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2 bg-white' : 'bg-slate-900'}`}></span>
                    <span className={`block w-full h-0.5 rounded-full transition-all duration-300 ${isOpen ? 'opacity-0 bg-white' : 'bg-slate-900'}`}></span>
                    <span className={`block w-full h-0.5 rounded-full transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2 bg-white' : 'bg-slate-900'}`}></span>
                </button>

                <div
                    ref={menuRef}
                    className="fixed inset-0 z-50 bg-slate-900 flex-col items-center justify-center hidden h-screen"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px] pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/20 rounded-full blur-[100px] pointer-events-none"></div>

                    <nav ref={menuItemsRef} className="flex flex-col items-center gap-8 relative z-10 w-full px-8 justify-center h-screen">
                        <Link
                            to="/"
                            className={`text-3xl font-bold transition-colors ${isActive('/') ? 'text-white' : 'text-slate-400 hover:text-white'}`}
                            onClick={() => { toggleMenu(); scrollToTop(); }}
                        >
                            Início
                        </Link>
                        <Link
                            to="/about"
                            className={`text-3xl font-bold transition-colors ${isActive('/about') ? 'text-white' : 'text-slate-400 hover:text-white'}`}
                            onClick={() => { toggleMenu(); scrollToTop(); }}
                        >
                            Sobre Mim
                        </Link>
                        <Link
                            to="/experience"
                            className={`text-3xl font-bold transition-colors ${isActive('/experience') ? 'text-white' : 'text-slate-400 hover:text-white'}`}
                            onClick={() => { toggleMenu(); scrollToTop(); }}
                        >
                            Experiência
                        </Link>
                        <Link
                            to="/skills"
                            className={`text-3xl font-bold transition-colors ${isActive('/skills') ? 'text-white' : 'text-slate-400 hover:text-white'}`}
                            onClick={() => { toggleMenu(); scrollToTop(); }}
                        >
                            Skills
                        </Link>
                        <Link
                            to="/contact"
                            className="mt-4 flex h-14 w-full max-w-xs items-center justify-center rounded-xl bg-primary px-8 text-lg font-bold text-white shadow-lg hover:bg-primary/90 transition-all active:scale-95"
                            onClick={() => { toggleMenu(); scrollToTop(); }}
                        >
                            Vamos Conversar
                        </Link>
                    </nav>

                    <div className="absolute bottom-10 text-slate-500 text-sm font-medium">
                        © 2026 Augusto.Dev
                    </div>
                </div>
            </div>
        </header>
    );
}

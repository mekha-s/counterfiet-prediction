import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldCheck, Upload, Home } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
    const location = useLocation();
    const isActive = (path) => location.pathname === path;

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
        >
            <div className="container glass-panel flex items-center justify-between py-3 px-6">
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center group-hover:shadow-lg transition-all">
                        <ShieldCheck className="text-white" size={24} />
                    </div>
                    <span className="font-bold text-xl tracking-tight">Fake<span className="text-indigo-400">Detect</span></span>
                </Link>

                <div className="flex items-center gap-6">
                    <Link
                        to="/"
                        className={`nav-link ${isActive('/') ? 'active' : ''}`}
                    >
                        Home
                    </Link>
                    <Link
                        to="/upload"
                        className={`nav-link ${isActive('/upload') ? 'active' : ''}`}
                    >
                        Analyze
                    </Link>
                    <Link
                        to="/history"
                        className={`nav-link ${isActive('/history') ? 'active' : ''}`}
                    >
                        History
                    </Link>
                    <Link
                        to="/admin"
                        className={`nav-link ${isActive('/admin') ? 'active' : ''}`}
                    >
                        Admin (Viva)
                    </Link>
                </div>

                <Link to="/upload" className="btn-primary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}>
                    Get Started
                </Link>
            </div>
        </motion.nav>
    );
};

export default Navbar;

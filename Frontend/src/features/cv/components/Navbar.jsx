import React, { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router";
import { useAuth } from "../../auth/hooks/useAuth";
import { Sparkles, FileText, LayoutGrid, BrainCircuit, FolderArchive, LogOut, Database, User } from "lucide-react";
import gsap from "gsap";
import "./navbar.scss";

const Navbar = () => {
    const { user, handleLogout } = useAuth();
    const location = useLocation();
    const navRef = useRef(null);

    useEffect(() => {
        if (navRef.current) {
            gsap.fromTo(
                navRef.current,
                { y: -30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
            );
        }
    }, []);

    const navLinks = [
        { path: "/cv-studio", label: "CV Studio", icon: <FileText size={16} /> },
        { path: "/templates", label: "10 Templates", icon: <LayoutGrid size={16} /> },
        { path: "/my-resumes", label: "My Resumes", icon: <FolderArchive size={16} /> },
        { path: "/", label: "AI Interview Coach", icon: <BrainCircuit size={16} /> },
    ];

    return (
        <header ref={navRef} className="site-navbar no-print">
            <div className="navbar-container">
                {/* Brand / Logo */}
                <Link to="/cv-studio" className="navbar-brand">
                    <div className="brand-icon-wrap">
                        <Sparkles size={18} className="brand-icon" />
                        <span className="brand-glow"></span>
                    </div>
                    <div className="brand-text">
                        <span className="brand-title">SYNAPSE</span>
                        <span className="brand-badge">CV // STUDIO</span>
                    </div>
                </Link>

                {/* MongoDB Status Indicator */}
                <div className="db-status-pill">
                    <Database size={13} className="db-icon" />
                    <span className="status-dot"></span>
                    <span className="status-label">MongoDB: <span className="highlight-db">resume-001</span></span>
                </div>

                {/* Navigation links */}
                <nav className="navbar-links">
                    {navLinks.map((link) => {
                        const isActive = location.pathname === link.path || (link.path === "/cv-studio" && location.pathname.startsWith("/cv-studio"));
                        return (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`nav-item ${isActive ? "nav-item--active" : ""}`}
                            >
                                <span className="nav-item-icon">{link.icon}</span>
                                <span>{link.label}</span>
                                {isActive && <span className="nav-item-indicator" />}
                            </Link>
                        );
                    })}
                </nav>

                {/* User Info & Actions */}
                <div className="navbar-actions">
                    {user ? (
                        <div className="user-profile-menu">
                            <div className="user-avatar-badge">
                                <User size={14} />
                                <span className="user-name">{user.username || user.email?.split("@")[0]}</span>
                            </div>
                            <button onClick={handleLogout} className="logout-btn" title="Sign out">
                                <LogOut size={15} />
                                <span className="logout-text">Exit</span>
                            </button>
                        </div>
                    ) : (
                        <div className="auth-buttons">
                            <Link to="/login" className="btn-secondary btn-sm">Log In</Link>
                            <Link to="/register" className="btn-primary btn-sm">Join Free</Link>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Navbar;

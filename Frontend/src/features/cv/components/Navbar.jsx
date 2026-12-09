import React, { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router";
import { useAuth } from "../../auth/hooks/useAuth";
import { Sparkles, FileText, LayoutGrid, BrainCircuit, FolderArchive, LogOut, User } from "lucide-react";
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
                { y: -16, opacity: 0, filter: "blur(8px)" },
                { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.75, ease: "power3.out" }
            );
        }
    }, []);

    const navLinks = [
        { path: "/cv-studio", label: "CV Studio", icon: <FileText size={15} /> },
        { path: "/templates", label: "Templates", icon: <LayoutGrid size={15} /> },
        { path: "/my-resumes", label: "My Resumes", icon: <FolderArchive size={15} /> },
        { path: "/interview-coach", label: "Interview Coach", icon: <BrainCircuit size={15} /> },
    ];

    return (
        <header ref={navRef} className="site-navbar no-print">
            <div className="navbar-container">
                {/* Clean Brand Wordmark (No sub-badges) */}
                <Link to="/cv-studio" className="navbar-brand">
                    <div className="brand-icon-wrap">
                        <Sparkles size={16} className="brand-icon" />
                    </div>
                    <span className="brand-title">ResumeMaker</span>
                </Link>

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
                            </Link>
                        );
                    })}
                </nav>

                {/* User Info & Actions */}
                <div className="navbar-actions">
                    {user ? (
                        <div className="user-profile-menu">
                            <div className="user-avatar-chip">
                                <User size={14} />
                                <span className="user-name">{user.username || user.email?.split("@")[0]}</span>
                            </div>
                            <button onClick={handleLogout} className="logout-btn" title="Sign out">
                                <LogOut size={14} />
                                <span className="logout-text">Exit</span>
                            </button>
                        </div>
                    ) : (
                        <div className="auth-buttons">
                            <Link to="/login" className="btn-secondary btn-sm">Log In</Link>
                            <Link to="/register" className="btn-primary btn-sm">Get Started</Link>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Navbar;

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router';
import "../auth.form.scss";
import { useAuth } from '../hooks/useAuth';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';

const Register = () => {
    const navigate = useNavigate();
    const cardRef = useRef(null);
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorMsg, setErrorMsg] = useState("");

    const { loading, handleRegister } = useAuth();

    useEffect(() => {
        if (cardRef.current) {
            gsap.fromTo(
                cardRef.current,
                { y: 24, opacity: 0, scale: 0.98, filter: "blur(10px)" },
                { y: 0, opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.8, ease: "power3.out" }
            );
        }
    }, [loading]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg("");
        try {
            await handleRegister({ username, email, password });
            navigate("/cv-studio");
        } catch (err) {
            setErrorMsg(
                err?.response?.data?.message ||
                err?.message ||
                "Registration failed. Please check your details or try again."
            );
        }
    };

    if (loading) {
        return (
            <main className="auth-page bg-grid-pattern">
                <div className="auth-form-card" style={{ textAlign: "center" }}>
                    <h1>Creating your workspace...</h1>
                </div>
            </main>
        );
    }

    return (
        <main className="auth-page bg-grid-pattern">
            <div ref={cardRef} className="auth-form-card">
                <div className="auth-card-header">
                    <h1>Create account</h1>
                    <p>Build high-precision CVs and tailored interview plans.</p>
                </div>

                {errorMsg && (
                    <div className="auth-error-banner">
                        {errorMsg}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="username">Username</label>
                        <input
                            onChange={(e) => setUsername(e.target.value)}
                            value={username}
                            type="text"
                            id="username"
                            name='username'
                            placeholder='alexrivera (min 3 characters)'
                            minLength={3}
                            maxLength={32}
                            required
                        />
                    </div>
                    <div className="input-group">
                        <label htmlFor="email">Email address</label>
                        <input
                            onChange={(e) => setEmail(e.target.value)}
                            value={email}
                            type="email"
                            id="email"
                            name='email'
                            placeholder='alex@example.com'
                            required
                        />
                    </div>
                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input
                            onChange={(e) => setPassword(e.target.value)}
                            value={password}
                            type="password"
                            id="password"
                            name='password'
                            placeholder='Minimum 8 characters'
                            minLength={8}
                            maxLength={128}
                            required
                        />
                    </div>

                    <button type="submit" className='btn-primary auth-submit-btn'>
                        <span>Get Started</span>
                        <ArrowRight size={16} />
                    </button>
                </form>

                <p className="auth-switch-prompt">
                    Already have an account? <Link to={"/login"}>Sign in</Link>
                </p>
            </div>
        </main>
    );
};

export default Register;

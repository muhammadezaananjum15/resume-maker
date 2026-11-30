import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router';
import "../auth.form.scss";
import { useAuth } from '../hooks/useAuth';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';

const Login = () => {
    const { loading, handleLogin } = useAuth();
    const navigate = useNavigate();
    const cardRef = useRef(null);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorMsg, setErrorMsg] = useState("");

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
            await handleLogin({ email, password });
            navigate('/cv-studio');
        } catch (err) {
            setErrorMsg(err?.response?.data?.message || "Invalid credentials. Please verify your details.");
        }
    };

    if (loading) {
        return (
            <main className="auth-page bg-grid-pattern">
                <div className="auth-form-card" style={{ textAlign: "center" }}>
                    <h1>Connecting...</h1>
                </div>
            </main>
        );
    }

    return (
        <main className="auth-page bg-grid-pattern">
            <div ref={cardRef} className="auth-form-card">
                <div className="auth-card-header">
                    <h1>Welcome back</h1>
                    <p>Sign in to access your CVs and interview strategy.</p>
                </div>

                {errorMsg && (
                    <div className="auth-error-banner">
                        {errorMsg}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="email">Email address</label>
                        <input
                            onChange={(e) => setEmail(e.target.value)}
                            value={email}
                            type="email"
                            id="email"
                            name='email'
                            placeholder='name@company.com'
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
                            placeholder='••••••••'
                            required
                        />
                    </div>
                    <button type="submit" className='btn-primary auth-submit-btn'>
                        <span>Sign In</span>
                        <ArrowRight size={16} />
                    </button>
                </form>

                <p className="auth-switch-prompt">
                    Don't have an account? <Link to={"/register"}>Create one</Link>
                </p>
            </div>
        </main>
    );
};

export default Login;

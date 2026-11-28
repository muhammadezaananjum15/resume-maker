import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import "../auth.form.scss";
import { useAuth } from '../hooks/useAuth';
import { Sparkles, ArrowRight } from 'lucide-react';

const Register = () => {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorMsg, setErrorMsg] = useState("");

    const { loading, handleRegister } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg("");
        try {
            await handleRegister({ username, email, password });
            navigate("/cv-studio");
        } catch (err) {
            setErrorMsg("Registration failed. Please check details or try another email.");
        }
    };

    if (loading) {
        return (
            <main className="auth-page bg-grid-pattern">
                <div className="auth-form-card" style={{ textAlign: "center" }}>
                    <h1>Creating Your Profile...</h1>
                </div>
            </main>
        );
    }

    return (
        <main className="auth-page bg-grid-pattern">
            <div className="auth-form-card">
                <div className="auth-card-header">
                    <span className="auth-brand-pill">
                        <Sparkles size={13} />
                        SYNAPSE // STUDIO
                    </span>
                    <h1>Create Account</h1>
                    <p>Unlock 10 high-precision CV templates with real-time MongoDB cloud sync.</p>
                </div>

                {errorMsg && (
                    <div style={{ padding: "10px", background: "rgba(239, 68, 68, 0.15)", border: "1px solid rgba(239, 68, 68, 0.3)", borderRadius: "8px", color: "#f87171", fontSize: "0.85rem", textAlign: "center" }}>
                        {errorMsg}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="username">Display Username</label>
                        <input
                            onChange={(e) => setUsername(e.target.value)}
                            value={username}
                            type="text"
                            id="username"
                            name='username'
                            placeholder='e.g. alexrivera'
                            required
                        />
                    </div>
                    <div className="input-group">
                        <label htmlFor="email">Email Address</label>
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
                            placeholder='Create a secure password'
                            required
                        />
                    </div>

                    <button type="submit" className='btn-primary auth-submit-btn'>
                        <span>Get Started Free</span>
                        <ArrowRight size={16} />
                    </button>
                </form>

                <p className="auth-switch-prompt">
                    Already have an account? <Link to={"/login"}>Sign In</Link>
                </p>
            </div>
        </main>
    );
};

export default Register;

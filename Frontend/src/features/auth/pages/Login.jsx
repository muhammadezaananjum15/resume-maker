import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import "../auth.form.scss";
import { useAuth } from '../hooks/useAuth';
import { Sparkles, LogIn, ArrowRight } from 'lucide-react';

const Login = () => {
    const { loading, handleLogin } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorMsg, setErrorMsg] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg("");
        try {
            await handleLogin({ email, password });
            navigate('/cv-studio');
        } catch (err) {
            setErrorMsg("Invalid credentials. Please verify your details.");
        }
    };

    if (loading) {
        return (
            <main className="auth-page bg-grid-pattern">
                <div className="auth-form-card" style={{ textAlign: "center" }}>
                    <h1>Connecting to Synapse...</h1>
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
                    <h1>Welcome Back</h1>
                    <p>Enter your credentials to access your CVs and interview drills.</p>
                </div>

                {errorMsg && (
                    <div style={{ padding: "10px", background: "rgba(239, 68, 68, 0.15)", border: "1px solid rgba(239, 68, 68, 0.3)", borderRadius: "8px", color: "#f87171", fontSize: "0.85rem", textAlign: "center" }}>
                        {errorMsg}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="email">Email Address</label>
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
                    Don't have an account? <Link to={"/register"}>Create Account</Link>
                </p>
            </div>
        </main>
    );
};

export default Login;

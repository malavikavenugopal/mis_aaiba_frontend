import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, Mail, ArrowLeft } from 'lucide-react';
import './auth.css';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Mock API call
        setTimeout(() => {
            setSubmitted(true);
        }, 1000);
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <div className="auth-logo">
                        <LayoutDashboard size={40} />
                    </div>
                    <h1 className="auth-title">Forgot Password</h1>
                    <p className="auth-subtitle">Enter your email to reset your password</p>
                </div>

                {!submitted ? (
                    <form className="auth-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">Email Address</label>
                            <div style={{ position: 'relative' }}>
                                <Mail size={18} style={{ position: 'absolute', left: 10, top: 12, color: 'var(--text-muted)' }} />
                                <input
                                    type="email"
                                    className="form-input"
                                    style={{ paddingLeft: '2.5rem', width: '100%' }}
                                    placeholder="Ex. admin@mis.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <button type="submit" className="btn-primary">
                            Send Reset Link
                        </button>

                        <div className="auth-footer">
                            <Link to="/login" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                <ArrowLeft size={16} /> Back to Login
                            </Link>
                        </div>
                    </form>
                ) : (
                    <div style={{ textAlign: 'center' }}>
                        <div style={{
                            backgroundColor: '#dcfce7',
                            color: '#166534',
                            padding: '1rem',
                            borderRadius: '0.5rem',
                            marginBottom: '1.5rem'
                        }}>
                            Reset link sent to <strong>{email}</strong>
                        </div>
                        <p className="text-muted" style={{ marginBottom: '1.5rem' }}>
                            Please check your email for instructions to reset your password.
                        </p>
                        <Link to="/login" className="btn-primary" style={{ display: 'inline-block' }}>
                            Back to Login
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ForgotPassword;

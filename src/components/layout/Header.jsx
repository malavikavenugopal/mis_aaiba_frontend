import { Bell, User, Search, LogOut, Settings, MessageSquare, Menu } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../common/Toast';
import './layout.css';
import { useState } from 'react';

const Header = ({ toggleSidebar }) => {
    const [showDropdown, setShowDropdown] = useState(false);
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const { success } = useToast();

    const handleLogout = () => {
        logout();
        success('Logged out successfully. See you soon!');
        navigate('/login');
    };

    return (
        <header className="header">
            <button className="hamburger-btn" onClick={toggleSidebar}>
                <Menu size={24} />
            </button>
            <div style={{ flex: 1 }}></div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <button
                    style={{ position: 'relative' }}
                    onClick={() => navigate('/ai-chat')}
                    title="AI Assistant"
                >
                    <MessageSquare size={20} color="var(--text-secondary)" />
                    <span style={{
                        position: 'absolute',
                        top: -2,
                        right: -2,
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #2563eb, #7c3aed)'
                    }}></span>
                </button>

                <button style={{ position: 'relative' }}>
                    <Bell size={20} color="var(--text-secondary)" />
                    <span style={{
                        position: 'absolute',
                        top: -2,
                        right: -2,
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        backgroundColor: 'var(--danger)'
                    }}></span>
                </button>

                <div
                    style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', position: 'relative', cursor: 'pointer' }}
                    onClick={() => setShowDropdown(!showDropdown)}
                >
                    <div style={{ textAlign: 'right' }}>
                        <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>{user?.email || 'Admin User'}</p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Super Admin</p>
                    </div>
                    <div style={{
                        width: 36,
                        height: 36,
                        borderRadius: '50%',
                        backgroundColor: '#e2e8f0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <User size={20} color="var(--text-secondary)" />
                    </div>

                    {/* Dropdown Menu */}
                    {showDropdown && (
                        <div style={{
                            position: 'absolute',
                            top: '100%',
                            right: 0,
                            marginTop: '0.5rem',
                            backgroundColor: 'white',
                            borderRadius: '0.5rem',
                            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                            minWidth: '180px',
                            zIndex: 1000,
                            overflow: 'hidden'
                        }}>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setShowDropdown(false);
                                    navigate('/admin/settings');
                                }}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    border: 'none',
                                    background: 'transparent',
                                    cursor: 'pointer',
                                    fontSize: '0.875rem',
                                    color: 'var(--text-primary)',
                                    transition: 'background 0.2s'
                                }}
                                onMouseEnter={(e) => e.target.style.backgroundColor = '#f3f4f6'}
                                onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                            >
                                <Settings size={16} />
                                Settings
                            </button>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleLogout();
                                }}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    border: 'none',
                                    background: 'transparent',
                                    cursor: 'pointer',
                                    fontSize: '0.875rem',
                                    color: '#ef4444',
                                    transition: 'background 0.2s',
                                    borderTop: '1px solid #e5e7eb'
                                }}
                                onMouseEnter={(e) => e.target.style.backgroundColor = '#fef2f2'}
                                onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                            >
                                <LogOut size={16} />
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;

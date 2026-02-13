import React from 'react';
import { Save, Upload } from 'lucide-react';
import '../../styles/global.css';

const CompanySettings = () => {
    return (
        <div className="container">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold">Company Settings</h1>
                    <p className="text-muted text-sm">Manage global company configurations.</p>
                </div>
                <button className="btn-primary flex items-center gap-sm">
                    <Save size={18} /> Save Changes
                </button>
            </div>

            <div className="grid grid-cols-2 gap-lg" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <div className="card">
                    <h3 className="text-lg font-bold mb-4">Company Profile</h3>
                    <form className="flex flex-col gap-md">
                        <div className="form-group">
                            <label className="form-label">Company Name</label>
                            <input type="text" className="form-input" defaultValue="Enterprise MIS Ltd." />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Company Logo</label>
                            <div className="flex items-center gap-md p-4 border rounded" style={{ border: '1px dashed var(--border)' }}>
                                <div style={{ width: 64, height: 64, backgroundColor: '#f1f5f9', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <span className="text-muted font-bold">LOGO</span>
                                </div>
                                <button type="button" className="btn-secondary text-sm flex items-center gap-sm" style={{ padding: '0.5rem 1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }}>
                                    <Upload size={16} /> Upload Logo
                                </button>
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Address</label>
                            <textarea className="form-input" rows="3" defaultValue="123 Business Park, Tech City, TC 90210"></textarea>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Tax Number / TIN</label>
                            <input type="text" className="form-input" defaultValue="TX-987654321" />
                        </div>
                    </form>
                </div>

                <div className="card">
                    <h3 className="text-lg font-bold mb-4">System Configuration</h3>
                    <form className="flex flex-col gap-md">
                        <div className="form-group">
                            <label className="form-label">Default Currency</label>
                            <select className="form-select" defaultValue="USD">
                                <option value="USD">USD ($)</option>
                                <option value="EUR">EUR (€)</option>
                                <option value="GBP">GBP (£)</option>
                                <option value="INR">INR (₹)</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Fiscal Year Start</label>
                            <select className="form-select" defaultValue="April">
                                <option value="January">January</option>
                                <option value="April">April</option>
                                <option value="July">July</option>
                                <option value="October">October</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Timezone</label>
                            <select className="form-select" defaultValue="UTC">
                                <option value="UTC">UTC (Universal Time)</option>
                                <option value="EST">EST (Eastern Standard Time)</option>
                                <option value="PST">PST (Pacific Standard Time)</option>
                                <option value="IST">IST (Indian Standard Time)</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Language</label>
                            <select className="form-select" defaultValue="en">
                                <option value="en">English</option>
                                <option value="es">Spanish</option>
                                <option value="fr">French</option>
                            </select>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CompanySettings;

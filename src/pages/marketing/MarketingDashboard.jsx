import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    LineChart,
    Line,
    AreaChart,
    Area
} from 'recharts';
import {
    Megaphone,
    Target,
    Users,
    TrendingUp,
    Mail
} from 'lucide-react';
import '../../styles/global.css';

const StatCard = ({ title, value, change, icon: Icon, color }) => (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <div>
                <p className="text-muted text-sm uppercase">{title}</p>
                <h3 className="text-3xl font-bold mt-1">{value}</h3>
            </div>
            <div style={{
                padding: '0.5rem',
                borderRadius: '50%',
                backgroundColor: `${color}20`,
                color: color
            }}>
                <Icon size={24} />
            </div>
        </div>
        <div className="text-sm">
            <span style={{ color: change >= 0 ? 'var(--success)' : 'var(--danger)', fontWeight: 600 }}>
                {change >= 0 ? '+' : ''}{change}%
            </span>
            <span className="text-muted"> vs last month</span>
        </div>
    </div>
);

const MarketingDashboard = () => {
    const stats = [
        { title: 'Total Leads', value: '3,450', change: 12.5, icon: Users, color: '#2563eb' },
        { title: 'Conversion Rate', value: '4.2%', change: 0.8, icon: TrendingUp, color: '#22c55e' },
        { title: 'Campaign ROI', value: '240%', change: 15.3, icon: Target, color: '#f59e0b' },
        { title: 'Active Campaigns', value: '5', change: 0, icon: Megaphone, color: '#a855f7' },
    ];

    const leadData = [
        { name: 'Mon', Leads: 45, Sales: 2 },
        { name: 'Tue', Leads: 52, Sales: 3 },
        { name: 'Wed', Leads: 38, Sales: 1 },
        { name: 'Thu', Leads: 65, Sales: 5 },
        { name: 'Fri', Leads: 50, Sales: 4 },
        { name: 'Sat', Leads: 30, Sales: 2 },
        { name: 'Sun', Leads: 25, Sales: 1 },
    ];

    const channelData = [
        { name: 'Email', value: 400 },
        { name: 'Social Media', value: 300 },
        { name: 'SEO', value: 300 },
        { name: 'PPC', value: 200 },
    ];

    return (
        <div className="container">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold">Marketing Dashboard</h1>
                    <p className="text-muted text-sm">Campaign performance and lead analytics.</p>
                </div>
                <button className="btn-primary flex items-center gap-sm">
                    <Megaphone size={18} /> New Campaign
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                {stats.map((stat, index) => (
                    <StatCard key={index} {...stat} />
                ))}
            </div>

            <div className="grid grid-cols-2 gap-lg" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem' }}>
                <div className="card">
                    <h3 className="text-lg font-bold mb-4">Leads vs Sales (Weekly)</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <AreaChart data={leadData}
                            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1} />
                                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.1} />
                                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis dataKey="name" stroke="var(--text-secondary)" />
                            <YAxis stroke="var(--text-secondary)" />
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                            <Tooltip
                                contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                                itemStyle={{ color: 'var(--text-primary)' }}
                            />
                            <Area type="monotone" dataKey="Leads" stroke="var(--primary)" fillOpacity={1} fill="url(#colorLeads)" />
                            <Area type="monotone" dataKey="Sales" stroke="var(--success)" fillOpacity={1} fill="url(#colorSales)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                <div className="card">
                    <h3 className="text-lg font-bold mb-4">Channel Performance</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={channelData} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                            <XAxis type="number" stroke="var(--text-secondary)" />
                            <YAxis dataKey="name" type="category" stroke="var(--text-secondary)" width={100} />
                            <Tooltip
                                contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                                itemStyle={{ color: 'var(--text-primary)' }}
                            />
                            <Legend />
                            <Bar dataKey="value" fill="var(--primary)" radius={[0, 4, 4, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="mt-8">
                <h3 className="text-xl font-bold mb-4">Recent Campaigns</h3>
                <div className="table-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Campaign Name</th>
                                <th>Channel</th>
                                <th>Budget</th>
                                <th>Status</th>
                                <th>Performance</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[
                                { name: 'Black Friday Sale', channel: 'Social Media', budget: '$5,000', status: 'Active', perf: 'High' },
                                { name: 'Newsletter Q4', channel: 'Email', budget: '$500', status: 'Active', perf: 'Medium' },
                                { name: 'Summer Promo', channel: 'PPC', budget: '$2,000', status: 'Completed', perf: 'Low' },
                            ].map((camp, idx) => (
                                <tr key={idx}>
                                    <td style={{ fontWeight: 500 }}>{camp.name}</td>
                                    <td>{camp.channel}</td>
                                    <td>{camp.budget}</td>
                                    <td>
                                        <span className={`status-badge ${camp.status === 'Active' ? 'active' : 'default'}`}>
                                            {camp.status}
                                        </span>
                                    </td>
                                    <td>{camp.perf}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default MarketingDashboard;

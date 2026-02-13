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
    DollarSign,
    TrendingUp,
    TrendingDown,
    CreditCard,
    Briefcase,
    Wallet,
    Plus,
    FileText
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

const FinanceDashboard = () => {
    const stats = [
        { title: 'Total Revenue', value: '$124,500', change: 12.5, icon: DollarSign, color: '#22c55e' },
        { title: 'Total Expenses', value: '$45,200', change: -5.2, icon: TrendingDown, color: '#ef4444' },
        { title: 'Net Profit', value: '$79,300', change: 24.8, icon: TrendingUp, color: '#2563eb' },
        { title: 'Cash Position', value: '$210,000', change: 3.1, icon: Wallet, color: '#f59e0b' },
        { title: 'Receivables', value: '$34,500', change: 8.4, icon: CreditCard, color: '#a855f7' },
        { title: 'Payables', value: '$12,800', change: -2.1, icon: Briefcase, color: '#ec4899' },
    ];

    const revenueData = [
        { name: 'Jan', Revenue: 65000, Expenses: 40000 },
        { name: 'Feb', Revenue: 59000, Expenses: 38000 },
        { name: 'Mar', Revenue: 80000, Expenses: 42000 },
        { name: 'Apr', Revenue: 81000, Expenses: 39000 },
        { name: 'May', Revenue: 95000, Expenses: 45000 },
        { name: 'Jun', Revenue: 88000, Expenses: 41000 },
        { name: 'Jul', Revenue: 124500, Expenses: 45200 },
    ];

    const cashFlowData = [
        { name: 'Jan', Inflow: 70000, Outflow: 45000 },
        { name: 'Feb', Inflow: 65000, Outflow: 40000 },
        { name: 'Mar', Inflow: 85000, Outflow: 48000 },
        { name: 'Apr', Inflow: 82000, Outflow: 42000 },
        { name: 'May', Inflow: 98000, Outflow: 50000 },
        { name: 'Jun', Inflow: 92000, Outflow: 43000 },
        { name: 'Jul', Inflow: 130000, Outflow: 48000 },
    ];

    return (
        <div className="container">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold">Finance Dashboard</h1>
                    <p className="text-muted text-sm">Financial overview and key performance indicators.</p>
                </div>
                <div className="flex gap-sm">
                    <button className="btn-secondary flex items-center gap-sm" style={{ padding: '0.5rem 1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }}>
                        <FileText size={18} /> Reports
                    </button>
                    <button className="btn-primary flex items-center gap-sm">
                        <Plus size={18} /> Create Invoice
                    </button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                {stats.map((stat, index) => (
                    <StatCard key={index} {...stat} />
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="card">
                    <h3 className="text-lg font-bold mb-4">Revenue vs Expenses</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <AreaChart data={revenueData}>
                            <defs>
                                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.1} />
                                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorExp" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1} />
                                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                            <XAxis dataKey="name" stroke="var(--text-secondary)" />
                            <YAxis stroke="var(--text-secondary)" />
                            <Tooltip
                                contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                                itemStyle={{ color: 'var(--text-primary)' }}
                            />
                            <Legend />
                            <Area type="monotone" dataKey="Revenue" stroke="var(--success)" fillOpacity={1} fill="url(#colorRev)" />
                            <Area type="monotone" dataKey="Expenses" stroke="var(--danger)" fillOpacity={1} fill="url(#colorExp)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                <div className="card">
                    <h3 className="text-lg font-bold mb-4">Cash Flow</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={cashFlowData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                            <XAxis dataKey="name" stroke="var(--text-secondary)" />
                            <YAxis stroke="var(--text-secondary)" />
                            <Tooltip
                                contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                                itemStyle={{ color: 'var(--text-primary)' }}
                            />
                            <Legend />
                            <Bar dataKey="Inflow" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="Outflow" fill="var(--warning)" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default FinanceDashboard;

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
    Line
} from 'recharts';
import { Users, DollarSign, Package, UserCheck, TrendingUp, Activity } from 'lucide-react';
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
            <span className="text-muted"> from last month</span>
        </div>
    </div>
);

const AdminDashboard = () => {
    const stats = [
        { title: 'Total Users', value: '1,234', change: 12, icon: Users, color: '#2563eb' },
        { title: 'Total Revenue', value: '$45,231', change: 8, icon: DollarSign, color: '#22c55e' },
        { title: 'Total Expenses', value: '$12,450', change: -2, icon: TrendingUp, color: '#ef4444' },
        { title: 'Total Employees', value: '156', change: 5, icon: UserCheck, color: '#a855f7' },
        { title: 'Inventory Value', value: '$85,000', change: 15, icon: Package, color: '#f59e0b' },
        { title: 'Total Leads', value: '342', change: 24, icon: Activity, color: '#ec4899' },
    ];

    const data = [
        { name: 'Jan', Revenue: 4000, Expenses: 2400 },
        { name: 'Feb', Revenue: 3000, Expenses: 1398 },
        { name: 'Mar', Revenue: 2000, Expenses: 9800 },
        { name: 'Apr', Revenue: 2780, Expenses: 3908 },
        { name: 'May', Revenue: 1890, Expenses: 4800 },
        { name: 'Jun', Revenue: 2390, Expenses: 3800 },
        { name: 'Jul', Revenue: 3490, Expenses: 4300 },
    ];

    const usageData = [
        { name: 'Admin', Usage: 400 },
        { name: 'Finance', Usage: 300 },
        { name: 'Ops', Usage: 300 },
        { name: 'HR', Usage: 200 },
        { name: 'Marketing', Usage: 278 },
    ];

    return (
        <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 className="text-2xl font-bold">Admin Dashboard</h1>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <select className="form-select" style={{ width: 'auto' }}>
                        <option>Last 7 Days</option>
                        <option>Last 30 Days</option>
                        <option>This Year</option>
                    </select>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                {stats.map((stat, index) => (
                    <StatCard key={index} {...stat} />
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="card">
                    <h3 className="text-lg font-bold mb-4">Financial Overview</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                            <XAxis dataKey="name" stroke="var(--text-secondary)" />
                            <YAxis stroke="var(--text-secondary)" />
                            <Tooltip
                                contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                                itemStyle={{ color: 'var(--text-primary)' }}
                            />
                            <Legend />
                            <Line type="monotone" dataKey="Revenue" stroke="var(--primary)" activeDot={{ r: 8 }} />
                            <Line type="monotone" dataKey="Expenses" stroke="var(--danger)" />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="card">
                    <h3 className="text-lg font-bold mb-4">Module Usage Summary</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={usageData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                            <XAxis dataKey="name" stroke="var(--text-secondary)" />
                            <YAxis stroke="var(--text-secondary)" />
                            <Tooltip
                                contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                                itemStyle={{ color: 'var(--text-primary)' }}
                            />
                            <Legend />
                            <Bar dataKey="Usage" fill="var(--secondary)" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="card">
                <h3 className="text-lg font-bold mb-4">Recent Logins</h3>
                <div className="table-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>User</th>
                                <th>Role</th>
                                <th>Time</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[
                                { user: 'Admin User', role: 'Admin', time: '2 mins ago', status: 'Success' },
                                { user: 'John Doe', role: 'Finance', time: '15 mins ago', status: 'Success' },
                                { user: 'Jane Smith', role: 'HR', time: '1 hour ago', status: 'Failed' },
                                { user: 'Alice Johnson', role: 'Operations', time: '2 hours ago', status: 'Success' },
                            ].map((row, index) => (
                                <tr key={index}>
                                    <td>{row.user}</td>
                                    <td>{row.role}</td>
                                    <td className="text-muted">{row.time}</td>
                                    <td>
                                        <span className={`status-badge ${row.status === 'Success' ? 'success' : 'danger'}`}>
                                            {row.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;

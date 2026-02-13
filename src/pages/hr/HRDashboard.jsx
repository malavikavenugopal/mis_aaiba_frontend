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
    PieChart,
    Pie,
    Cell
} from 'recharts';
import {
    Users,
    UserPlus,
    UserMinus,
    Briefcase,
    Clock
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

const HRDashboard = () => {
    const stats = [
        { title: 'Total Employees', value: '156', change: 2.1, icon: Users, color: '#2563eb' },
        { title: 'New Hires', value: '12', change: 5.4, icon: UserPlus, color: '#22c55e' },
        { title: 'Attrition Rate', value: '1.2%', change: -0.5, icon: UserMinus, color: '#ef4444' },
        { title: 'Open Positions', value: '8', change: 0, icon: Briefcase, color: '#a855f7' },
    ];

    const departmentData = [
        { name: 'Engineering', value: 45 },
        { name: 'Sales', value: 35 },
        { name: 'Marketing', value: 25 },
        { name: 'Finance', value: 15 },
        { name: 'HR', value: 10 },
        { name: 'Operations', value: 26 },
    ];

    const attendanceData = [
        { name: 'Mon', Present: 150, Absent: 6 },
        { name: 'Tue', Present: 148, Absent: 8 },
        { name: 'Wed', Present: 152, Absent: 4 },
        { name: 'Thu', Present: 145, Absent: 11 },
        { name: 'Fri', Present: 140, Absent: 16 },
    ];

    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#a855f7', '#ec4899'];

    return (
        <div className="container">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold">HR Dashboard</h1>
                    <p className="text-muted text-sm">Human resources overview and employee metrics.</p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                {stats.map((stat, index) => (
                    <StatCard key={index} {...stat} />
                ))}
            </div>

            <div className="grid grid-cols-2 gap-lg" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem' }}>
                <div className="card">
                    <h3 className="text-lg font-bold mb-4">Employee Distribution by Dept</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={departmentData}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                outerRadius={100}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {departmentData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                                itemStyle={{ color: 'var(--text-primary)' }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                <div className="card">
                    <h3 className="text-lg font-bold mb-4">Weekly Attendance</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={attendanceData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                            <XAxis dataKey="name" stroke="var(--text-secondary)" />
                            <YAxis stroke="var(--text-secondary)" />
                            <Tooltip
                                contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                                itemStyle={{ color: 'var(--text-primary)' }}
                            />
                            <Legend />
                            <Bar dataKey="Present" fill="var(--success)" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="Absent" fill="var(--danger)" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="mt-8 grid gap-lg" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div className="card">
                    <h3 className="text-lg font-bold mb-4">Upcoming Birthdays</h3>
                    <ul className="flex flex-col gap-sm">
                        {[
                            { name: 'John Doe', date: 'Oct 28', dept: 'Finance' },
                            { name: 'Alice Smith', date: 'Nov 02', dept: 'Engineering' },
                            { name: 'Bob Johnson', date: 'Nov 05', dept: 'Marketing' },
                        ].map((employee, idx) => (
                            <li key={idx} className="flex justify-between items-center p-3 bg-slate-50 rounded">
                                <div className="flex items-center gap-sm">
                                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">{employee.name.charAt(0)}</div>
                                    <div>
                                        <p className="font-semibold text-sm">{employee.name}</p>
                                        <p className="text-xs text-muted">{employee.dept}</p>
                                    </div>
                                </div>
                                <span className="text-sm font-medium text-primary">{employee.date}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="card">
                    <h3 className="text-lg font-bold mb-4">Leave Requests</h3>
                    <ul className="flex flex-col gap-sm">
                        {[
                            { name: 'Sarah Connor', type: 'Sick Leave', days: 2, status: 'Pending' },
                            { name: 'Kyle Reese', type: 'PTO', days: 5, status: 'Approved' },
                            { name: 'T-800', type: 'Vacation', days: 10, status: 'Pending' },
                        ].map((req, idx) => (
                            <li key={idx} className="flex justify-between items-center p-3 bg-slate-50 rounded">
                                <div className="flex items-center gap-sm">
                                    <div>
                                        <p className="font-semibold text-sm">{req.name}</p>
                                        <p className="text-xs text-muted">{req.type} ({req.days} days)</p>
                                    </div>
                                </div>
                                <span style={{
                                    padding: '0.25rem 0.5rem',
                                    borderRadius: '999px',
                                    fontSize: '0.75rem',
                                    backgroundColor: req.status === 'Approved' ? '#dcfce7' : '#fffbeb',
                                    color: req.status === 'Approved' ? '#166534' : '#b45309',
                                    fontWeight: 600
                                }}>
                                    {req.status}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default HRDashboard;

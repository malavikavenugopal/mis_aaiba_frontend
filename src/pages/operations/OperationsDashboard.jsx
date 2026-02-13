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
    Package,
    ShoppingCart,
    Truck,
    RotateCcw,
    AlertTriangle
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

const OperationsDashboard = () => {
    const stats = [
        { title: 'Total Orders', value: '1,245', change: 8.5, icon: ShoppingCart, color: '#2563eb' },
        { title: 'Pending Orders', value: '45', change: -12.3, icon: RotateCcw, color: '#f59e0b' },
        { title: 'Inventory Value', value: '$845k', change: 5.2, icon: Package, color: '#22c55e' },
        { title: 'Production Status', value: '92%', change: 2.1, icon: Truck, color: '#a855f7' },
    ];

    const orderData = [
        { name: 'Mon', Orders: 120, Delivered: 100 },
        { name: 'Tue', Orders: 132, Delivered: 120 },
        { name: 'Wed', Orders: 101, Delivered: 95 },
        { name: 'Thu', Orders: 134, Delivered: 130 },
        { name: 'Fri', Orders: 90, Delivered: 85 },
        { name: 'Sat', Orders: 230, Delivered: 220 },
        { name: 'Sun', Orders: 210, Delivered: 200 },
    ];

    const stockData = [
        { name: 'Raw Materials', value: 400 },
        { name: 'Work in Progress', value: 300 },
        { name: 'Finished Goods', value: 300 },
        { name: 'Returns', value: 100 },
    ];

    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

    return (
        <div className="container">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold">Operations Dashboard</h1>
                    <p className="text-muted text-sm">Overview of orders, inventory, and production.</p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                {stats.map((stat, index) => (
                    <StatCard key={index} {...stat} />
                ))}
            </div>

            <div className="grid grid-cols-2 gap-lg" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem' }}>
                <div className="card">
                    <h3 className="text-lg font-bold mb-4">Weekly Order Fulfillment</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={orderData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                            <XAxis dataKey="name" stroke="var(--text-secondary)" />
                            <YAxis stroke="var(--text-secondary)" />
                            <Tooltip
                                contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                                itemStyle={{ color: 'var(--text-primary)' }}
                            />
                            <Legend />
                            <Bar dataKey="Orders" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="Delivered" fill="var(--success)" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="card">
                    <h3 className="text-lg font-bold mb-4">Inventory Distribution</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={stockData}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                outerRadius={100}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {stockData.map((entry, index) => (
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
            </div>

            <div className="mt-8">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold flex items-center gap-sm">
                        <AlertTriangle className="text-warning" size={24} />
                        Low Stock Alerts
                    </h3>
                    <button className="text-primary text-sm font-semibold">View All Inventory</button>
                </div>
                <div className="table-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Product Name</th>
                                <th>SKU</th>
                                <th>Current Stock</th>
                                <th>Reorder Level</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[
                                { name: 'Wireless Mouse', sku: 'WM-001', stock: 12, reorder: 50, status: 'Critical' },
                                { name: 'Keyboard Basic', sku: 'KB-102', stock: 45, reorder: 100, status: 'Low' },
                                { name: 'Monitor 24"', sku: 'MN-240', stock: 8, reorder: 20, status: 'Critical' },
                            ].map((item, idx) => (
                                <tr key={idx}>
                                    <td style={{ fontWeight: 500 }}>{item.name}</td>
                                    <td style={{ fontFamily: 'monospace' }}>{item.sku}</td>
                                    <td>{item.stock}</td>
                                    <td>{item.reorder}</td>
                                    <td>
                                        <span className={`status-badge ${item.status === 'Critical' ? 'danger' : 'warning'}`}>
                                            {item.status}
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

export default OperationsDashboard;

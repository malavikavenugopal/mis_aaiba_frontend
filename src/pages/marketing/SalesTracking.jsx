import React from 'react';
import { Target, TrendingUp, DollarSign } from 'lucide-react';
import '../../styles/global.css';

const SalesTracking = () => {
    return (
        <div className="container">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold">Sales Tracking</h1>
                    <p className="text-muted text-sm">Monitor sales targets and performance.</p>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-lg" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                <div className="card">
                    <h3 className="text-lg font-bold mb-4">Monthly Sales Targets</h3>
                    <ul className="flex flex-col gap-4">
                        {[
                            { name: 'Bob Johnson', target: 50000, actual: 45000, progress: 90 },
                            { name: 'Alice Smith', target: 60000, actual: 62000, progress: 103 },
                        ].map((rep, idx) => (
                            <li key={idx}>
                                <div className="flex justify-between mb-1">
                                    <span className="font-semibold text-sm">{rep.name}</span>
                                    <span className="text-sm text-muted">${rep.actual.toLocaleString()} / ${rep.target.toLocaleString()}</span>
                                </div>
                                <div className="w-full bg-slate-200 rounded-full h-2.5">
                                    <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${Math.min(rep.progress, 100)}%`, backgroundColor: rep.progress >= 100 ? 'var(--success)' : 'var(--primary)' }}></div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="card">
                    <h3 className="text-lg font-bold mb-4">Sales Forecast</h3>
                    <div className="flex items-center gap-md">
                        <div className="p-4 bg-green-50 rounded border border-green-100 flex-1 text-center">
                            <p className="text-sm text-green-600 mb-1">Projected Q4</p>
                            <h2 className="text-2xl font-bold text-green-700">$150k</h2>
                        </div>
                        <div className="p-4 bg-blue-50 rounded border border-blue-100 flex-1 text-center">
                            <p className="text-sm text-blue-600 mb-1">Pipeline Value</p>
                            <h2 className="text-2xl font-bold text-blue-700">$85k</h2>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SalesTracking;

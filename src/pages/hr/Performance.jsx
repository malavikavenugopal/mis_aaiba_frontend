import React from 'react';
import { Star, Award, TrendingUp } from 'lucide-react';
import '../../styles/global.css';

const Performance = () => {
    return (
        <div className="container">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold">Performance Management</h1>
                    <p className="text-muted text-sm">Track employee goals and appraisals.</p>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-lg" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                <div className="card">
                    <h3 className="text-lg font-bold mb-4">Top Performers</h3>
                    <ul className="flex flex-col gap-md">
                        {[
                            { name: 'Alice Smith', role: 'Developer', rating: 4.8 },
                            { name: 'Bob Johnson', role: 'Sales Rep', rating: 4.7 },
                            { name: 'Charlie Brown', role: 'Designer', rating: 4.5 },
                        ].map((emp, idx) => (
                            <li key={idx} className="flex justify-between items-center p-3 bg-yellow-50 rounded border border-yellow-100">
                                <div className="flex items-center gap-sm">
                                    <div className="p-2 bg-yellow-200 rounded-full text-yellow-700">
                                        <Award size={18} />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-sm">{emp.name}</p>
                                        <p className="text-xs text-muted">{emp.role}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-xs font-bold text-yellow-700">
                                    <Star size={14} fill="currentColor" />
                                    {emp.rating}
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="card">
                    <h3 className="text-lg font-bold mb-4">Review Cycle Status</h3>
                    <div className="flex items-center justify-center h-48">
                        <div className="text-center">
                            <h1 className="text-4xl font-bold text-primary">Q4 2023</h1>
                            <p className="text-muted mb-4">Performance Review</p>
                            <button className="btn-primary">Start Reviews</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Performance;

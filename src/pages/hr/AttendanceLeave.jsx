import React from 'react';
import { Calendar, CheckCircle, XCircle } from 'lucide-react';
import '../../styles/global.css';

const AttendanceLeave = () => {
    return (
        <div className="container">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold">Attendance & Leave</h1>
                    <p className="text-muted text-sm">Track employee attendance and manage leave requests.</p>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-lg" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem' }}>
                <div className="card">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-bold">Today's Attendance</h3>
                        <span className="text-sm text-muted">Oct 26, 2023</span>
                    </div>
                    <div className="flex gap-md mb-6">
                        <div className="flex-1 p-4 bg-green-50 rounded border border-green-100 text-center">
                            <h4 className="text-2xl font-bold text-green-700">145</h4>
                            <p className="text-sm text-green-600">Present</p>
                        </div>
                        <div className="flex-1 p-4 bg-red-50 rounded border border-red-100 text-center">
                            <h4 className="text-2xl font-bold text-red-700">11</h4>
                            <p className="text-sm text-red-600">Absent</p>
                        </div>
                        <div className="flex-1 p-4 bg-yellow-50 rounded border border-yellow-100 text-center">
                            <h4 className="text-2xl font-bold text-yellow-700">5</h4>
                            <p className="text-sm text-yellow-600">On Leave</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <h3 className="text-lg font-bold mb-4">Leave Requests (Pending)</h3>
                    <ul className="flex flex-col gap-sm">
                        {[
                            { name: 'Sarah Connor', type: 'Sick Leave', dates: 'Oct 27 - Oct 28' },
                            { name: 'T-800', type: 'Vacation', dates: 'Nov 1 - Nov 10' },
                        ].map((req, idx) => (
                            <li key={idx} className="flex justify-between items-center p-3 bg-slate-50 rounded border border-slate-100">
                                <div>
                                    <p className="font-semibold text-sm">{req.name}</p>
                                    <p className="text-xs text-muted">{req.type} • {req.dates}</p>
                                </div>
                                <div className="flex gap-xs">
                                    <button className="p-1 text-green-600 hover:bg-green-100 rounded">
                                        <CheckCircle size={20} />
                                    </button>
                                    <button className="p-1 text-red-600 hover:bg-red-100 rounded">
                                        <XCircle size={20} />
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default AttendanceLeave;

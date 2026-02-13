import React, { useState } from 'react';
import { DollarSign, Download, Play, FileText } from 'lucide-react';
import DataTable from '../../components/common/DataTable';
import '../../styles/global.css';

const Payroll = () => {
    const [history, setHistory] = useState([
        { id: 1, month: 'October 2023', total: 150000, employees: 42, status: 'Paid', date: '2023-11-01' },
        { id: 2, month: 'September 2023', total: 148000, employees: 41, status: 'Paid', date: '2023-10-01' },
    ]);

    const columns = [
        { header: 'Period', accessor: 'month', render: (item) => <span className="font-semibold">{item.month}</span> },
        { header: 'Processed Date', accessor: 'date' },
        { header: 'Total Payout', accessor: 'total', render: (item) => `$${item.total.toLocaleString()}` },
        { header: 'Employees', accessor: 'employees' },
        {
            header: 'Status',
            accessor: 'status',
            render: (item) => (
                <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-semibold">
                    {item.status}
                </span>
            )
        },
        {
            header: 'Actions',
            render: (item) => (
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1">
                    <Download size={14} /> Payslips
                </button>
            )
        }
    ];

    return (
        <div className="container mx-auto">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Payroll</h1>
                    <p className="text-sm text-gray-500">Process and view salary history.</p>
                </div>
                <button className="btn-primary flex items-center gap-2">
                    <Play size={18} /> Run Payroll
                </button>
            </div>

            <DataTable
                title="Payroll History"
                columns={columns}
                data={history}
                searchPlaceholder="Search history..."
                itemsPerPage={10}
            />
        </div>
    );
};

export default Payroll;

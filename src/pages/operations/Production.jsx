import React, { useState } from 'react';
import { Plus, Settings, Play, CheckCircle } from 'lucide-react';
import DataTable from '../../components/common/DataTable';
import '../../styles/global.css';

const Production = () => {
    const [workOrders, setWorkOrders] = useState([
        { id: 1, woNumber: 'WO-101', product: 'Office Chair', quantity: 50, startDate: '2023-11-01', status: 'In Progress', progress: 60 },
        { id: 2, woNumber: 'WO-102', product: 'Desk Lamp', quantity: 200, startDate: '2023-11-05', status: 'Scheduled', progress: 0 },
        { id: 3, woNumber: 'WO-099', product: 'Bookshelf', quantity: 20, startDate: '2023-10-15', status: 'Completed', progress: 100 },
    ]);

    const columns = [
        { header: 'WO #', accessor: 'woNumber', render: (item) => <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded">{item.woNumber}</span> },
        { header: 'Product', accessor: 'product', render: (item) => <span className="font-semibold">{item.product}</span> },
        { header: 'Quantity', accessor: 'quantity' },
        { header: 'Start Date', accessor: 'startDate' },
        {
            header: 'Progress',
            accessor: 'progress',
            render: (item) => (
                <div className="w-24 bg-gray-200 rounded-full h-2.5">
                    <div
                        className={`h-2.5 rounded-full ${item.progress === 100 ? 'bg-green-600' : 'bg-blue-600'}`}
                        style={{ width: `${item.progress}%` }}
                    ></div>
                </div>
            )
        },
        {
            header: 'Status',
            accessor: 'status',
            render: (item) => (
                <span className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${item.status === 'Completed' ? 'bg-green-100 text-green-700' :
                        item.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                            'bg-gray-100 text-gray-600'
                    }`}>
                    {item.status === 'Completed' ? <CheckCircle size={12} /> :
                        item.status === 'In Progress' ? <Play size={12} /> :
                            <Settings size={12} />}
                    {item.status}
                </span>
            )
        },
        {
            header: 'Actions',
            render: (item) => (
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    Manage
                </button>
            )
        }
    ];

    return (
        <div className="container mx-auto">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Production Management</h1>
                    <p className="text-sm text-gray-500">Track manufacturing work orders and progress.</p>
                </div>
                <button className="btn-primary flex items-center gap-2">
                    <Plus size={18} /> New Work Order
                </button>
            </div>

            <DataTable
                title="Work Orders"
                columns={columns}
                data={workOrders}
                searchPlaceholder="Search work order..."
                itemsPerPage={10}
            />
        </div>
    );
};

export default Production;

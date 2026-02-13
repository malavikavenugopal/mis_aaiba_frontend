import React, { useState } from 'react';
import { Plus, ShoppingCart, Truck, Check } from 'lucide-react';
import DataTable from '../../components/common/DataTable';
import '../../styles/global.css';

const Procurement = () => {
    const [orders, setOrders] = useState([
        { id: 1, poNumber: 'PO-2023-001', supplier: 'Tech Supply Co', items: 'Laptops, Monitors', amount: 15000, status: 'Pending', date: '2023-10-20' },
        { id: 2, poNumber: 'PO-2023-002', supplier: 'Office World', items: 'Paper, Pens', amount: 500, status: 'Received', date: '2023-10-15' },
    ]);

    const columns = [
        { header: 'PO Number', accessor: 'poNumber', render: (item) => <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded">{item.poNumber}</span> },
        { header: 'Supplier', accessor: 'supplier', render: (item) => <span className="font-semibold">{item.supplier}</span> },
        { header: 'Items', accessor: 'items' },
        { header: 'Amount', accessor: 'amount', render: (item) => `$${item.amount.toLocaleString()}` },
        { header: 'Date', accessor: 'date' },
        {
            header: 'Status',
            accessor: 'status',
            render: (item) => (
                <span className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${item.status === 'Received' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                    {item.status === 'Received' ? <Check size={12} /> : <Truck size={12} />}
                    {item.status}
                </span>
            )
        },
        {
            header: 'Actions',
            render: (item) => (
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    View PO
                </button>
            )
        }
    ];

    return (
        <div className="container mx-auto">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Procurement</h1>
                    <p className="text-sm text-gray-500">Manage suppliers and purchase orders.</p>
                </div>
                <button className="btn-primary flex items-center gap-2">
                    <Plus size={18} /> Create PO
                </button>
            </div>

            <DataTable
                title="Purchase Orders"
                columns={columns}
                data={orders}
                searchPlaceholder="Search PO, supplier..."
                itemsPerPage={10}
            />
        </div>
    );
};

export default Procurement;

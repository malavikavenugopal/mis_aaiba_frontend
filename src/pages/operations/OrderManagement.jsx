import React, { useState } from 'react';
import { Plus, ShoppingBag, Truck, CheckCircle } from 'lucide-react';
import DataTable from '../../components/common/DataTable';
import '../../styles/global.css';

const OrderManagement = () => {
    const [salesOrders, setSalesOrders] = useState([
        { id: 1, orderNo: 'SO-5001', customer: 'Alice Brown', total: 120.50, date: '2023-11-02', status: 'Processing' },
        { id: 2, orderNo: 'SO-5002', customer: 'Bob Green', total: 450.00, date: '2023-11-03', status: 'Shipped' },
        { id: 3, orderNo: 'SO-5003', customer: 'Charlie White', total: 85.00, date: '2023-11-04', status: 'Delivered' },
    ]);

    const columns = [
        { header: 'Order #', accessor: 'orderNo', render: (item) => <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded">{item.orderNo}</span> },
        { header: 'Customer', accessor: 'customer', render: (item) => <span className="font-semibold">{item.customer}</span> },
        { header: 'Date', accessor: 'date' },
        { header: 'Total', accessor: 'total', render: (item) => `$${item.total.toLocaleString()}` },
        {
            header: 'Status',
            accessor: 'status',
            render: (item) => (
                <span className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${item.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                        item.status === 'Shipped' ? 'bg-blue-100 text-blue-700' :
                            'bg-yellow-100 text-yellow-700'
                    }`}>
                    {item.status === 'Delivered' ? <CheckCircle size={12} /> :
                        item.status === 'Shipped' ? <Truck size={12} /> :
                            <ShoppingBag size={12} />}
                    {item.status}
                </span>
            )
        },
        {
            header: 'Actions',
            render: (item) => (
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    View Order
                </button>
            )
        }
    ];

    return (
        <div className="container mx-auto">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Order Management</h1>
                    <p className="text-sm text-gray-500">Track and fulfill customer sales orders.</p>
                </div>
                <button className="btn-primary flex items-center gap-2">
                    <Plus size={18} /> New Order
                </button>
            </div>

            <DataTable
                title="Sales Orders"
                columns={columns}
                data={salesOrders}
                searchPlaceholder="Search order, customer..."
                itemsPerPage={10}
            />
        </div>
    );
};

export default OrderManagement;

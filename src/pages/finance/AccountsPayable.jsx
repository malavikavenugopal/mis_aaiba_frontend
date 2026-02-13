import React, { useState } from 'react';
import { Plus, FileText, AlertCircle, CheckCircle } from 'lucide-react';
import DataTable from '../../components/common/DataTable';
import '../../styles/global.css';

const AccountsPayable = () => {
    const [invoices, setInvoices] = useState([
        { id: 1, vendor: 'Office Depot', invData: 'INV-001', amount: 450.00, dueDate: '2023-11-01', status: 'Pending' },
        { id: 2, vendor: 'Tech Solutions', invData: 'INV-002', amount: 1200.50, dueDate: '2023-10-15', status: 'Overdue' },
        { id: 3, vendor: 'Cleaning Services', invData: 'INV-003', amount: 300.00, dueDate: '2023-10-30', status: 'Paid' },
    ]);

    const columns = [
        { header: 'Vendor', accessor: 'vendor', render: (item) => <span className="font-semibold">{item.vendor}</span> },
        { header: 'Invoice #', accessor: 'invData' },
        { header: 'Amount', accessor: 'amount', render: (item) => <span className="font-medium">${item.amount.toLocaleString()}</span> },
        { header: 'Due Date', accessor: 'dueDate' },
        {
            header: 'Status',
            accessor: 'status',
            render: (item) => (
                <span className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${item.status === 'Paid' ? 'bg-green-100 text-green-700' :
                        item.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-red-100 text-red-700'
                    }`}>
                    {item.status === 'Paid' ? <CheckCircle size={12} /> :
                        item.status === 'Overdue' ? <AlertCircle size={12} /> :
                            <FileText size={12} />}
                    {item.status}
                </span>
            )
        },
        {
            header: 'Actions',
            render: (item) => (
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    View Details
                </button>
            )
        }
    ];

    return (
        <div className="container mx-auto">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Accounts Payable</h1>
                    <p className="text-sm text-gray-500">Manage vendor invoices and payments.</p>
                </div>
                <button className="btn-primary flex items-center gap-2">
                    <Plus size={18} /> New Bill
                </button>
            </div>

            <DataTable
                title="Vendor Invoices"
                columns={columns}
                data={invoices}
                searchPlaceholder="Search vendor or invoice..."
                itemsPerPage={10}
            />
        </div>
    );
};

export default AccountsPayable;

import React, { useState } from 'react';
import { Plus, FileText, CheckCircle, Clock } from 'lucide-react';
import DataTable from '../../components/common/DataTable';
import '../../styles/global.css';

const AccountsReceivable = () => {
    const [invoices, setInvoices] = useState([
        { id: 1, customer: 'Acme Corp', invData: 'INV-1001', amount: 5000.00, dueDate: '2023-11-05', status: 'Sent' },
        { id: 2, customer: 'Global Tech', invData: 'INV-1002', amount: 2500.00, dueDate: '2023-10-20', status: 'Overdue' },
        { id: 3, customer: 'StartUp Inc', invData: 'INV-1003', amount: 1500.00, dueDate: '2023-10-25', status: 'Paid' },
    ]);

    const columns = [
        { header: 'Customer', accessor: 'customer', render: (item) => <span className="font-semibold">{item.customer}</span> },
        { header: 'Invoice #', accessor: 'invData' },
        { header: 'Amount', accessor: 'amount', render: (item) => <span className="font-medium">${item.amount.toLocaleString()}</span> },
        { header: 'Due Date', accessor: 'dueDate' },
        {
            header: 'Status',
            accessor: 'status',
            render: (item) => (
                <span className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${item.status === 'Paid' ? 'bg-green-100 text-green-700' :
                        item.status === 'Sent' ? 'bg-blue-100 text-blue-700' :
                            'bg-red-100 text-red-700'
                    }`}>
                    {item.status === 'Paid' ? <CheckCircle size={12} /> :
                        item.status === 'Overdue' ? <Clock size={12} /> :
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
                    <h1 className="text-2xl font-bold text-gray-800">Accounts Receivable</h1>
                    <p className="text-sm text-gray-500">Manage customer invoices and collections.</p>
                </div>
                <button className="btn-primary flex items-center gap-2">
                    <Plus size={18} /> New Invoice
                </button>
            </div>

            <DataTable
                title="Customer Invoices"
                columns={columns}
                data={invoices}
                searchPlaceholder="Search customer or invoice..."
                itemsPerPage={10}
            />
        </div>
    );
};

export default AccountsReceivable;

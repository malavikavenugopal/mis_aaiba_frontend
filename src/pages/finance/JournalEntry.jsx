import React, { useState } from 'react';
import { Plus, Search, FileText, CheckCircle, XCircle } from 'lucide-react';
import DataTable from '../../components/common/DataTable';
import '../../styles/global.css';

const JournalEntry = () => {
    const [entries, setEntries] = useState([
        { id: 1, date: '2023-10-25', ref: 'JE-2023-001', description: 'Office Supplies Purchase', debit: 500, credit: 500, status: 'Posted' },
        { id: 2, date: '2023-10-26', ref: 'JE-2023-002', description: 'Consulting Revenue', debit: 1500, credit: 1500, status: 'Draft' },
        { id: 3, date: '2023-10-27', ref: 'JE-2023-003', description: 'Rent Payment', debit: 2000, credit: 2000, status: 'Posted' },
    ]);

    const columns = [
        { header: 'Date', accessor: 'date' },
        { header: 'Reference', accessor: 'ref', render: (item) => <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded">{item.ref}</span> },
        { header: 'Description', accessor: 'description', width: '40%' },
        { header: 'Debit', accessor: 'debit', render: (item) => `$${item.debit.toLocaleString()}` },
        { header: 'Credit', accessor: 'credit', render: (item) => `$${item.credit.toLocaleString()}` },
        {
            header: 'Status',
            accessor: 'status',
            render: (item) => (
                <span className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${item.status === 'Posted' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                    }`}>
                    {item.status === 'Posted' ? <CheckCircle size={12} /> : <FileText size={12} />}
                    {item.status}
                </span>
            )
        }
    ];

    return (
        <div className="container mx-auto">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Journal Entries</h1>
                    <p className="text-sm text-gray-500">Record and manage daily financial transactions.</p>
                </div>
                <button className="btn-primary flex items-center gap-2">
                    <Plus size={18} /> New Entry
                </button>
            </div>

            <DataTable
                title="Journal Transactions"
                columns={columns}
                data={entries}
                searchPlaceholder="Search entries..."
                itemsPerPage={10}
            />
        </div>
    );
};

export default JournalEntry;

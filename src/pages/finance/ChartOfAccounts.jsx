import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Folder, FileText, Save } from 'lucide-react';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import '../../styles/global.css';

const ChartOfAccounts = () => {
    const [accounts, setAccounts] = useState([
        { id: 1, code: '1000', name: 'Assets', type: 'Asset', parent: null, isGroup: true },
        { id: 2, code: '1100', name: 'Current Assets', type: 'Asset', parent: 'Assets', isGroup: true },
        { id: 3, code: '1110', name: 'Cash on Hand', type: 'Asset', parent: 'Current Assets', isGroup: false },
        { id: 4, code: '1120', name: 'Bank Accounts', type: 'Asset', parent: 'Current Assets', isGroup: false },
        { id: 5, code: '2000', name: 'Liabilities', type: 'Liability', parent: null, isGroup: true },
        { id: 6, code: '2100', name: 'Accounts Payable', type: 'Liability', parent: 'Liabilities', isGroup: false },
        { id: 7, code: '4000', name: 'Revenue', type: 'Income', parent: null, isGroup: true },
        { id: 8, code: '5000', name: 'Expenses', type: 'Expense', parent: null, isGroup: true },
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('add');
    const [currentAccount, setCurrentAccount] = useState(null);
    const [formData, setFormData] = useState({
        code: '',
        name: '',
        type: 'Asset',
        parent: '',
        isGroup: false
    });

    const handleOpenAdd = () => {
        setModalMode('add');
        setCurrentAccount(null);
        setFormData({ code: '', name: '', type: 'Asset', parent: '', isGroup: false });
        setIsModalOpen(true);
    };

    const handleOpenEdit = (account) => {
        setModalMode('edit');
        setCurrentAccount(account);
        setFormData({ ...account });
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (modalMode === 'add') {
            setAccounts([...accounts, { ...formData, id: accounts.length + 1 }]);
        } else {
            setAccounts(accounts.map(a => a.id === currentAccount.id ? { ...formData, id: a.id } : a));
        }
        setIsModalOpen(false);
    };

    const columns = [
        { header: 'Code', accessor: 'code', width: '100px' },
        {
            header: 'Account Name',
            accessor: 'name',
            render: (item) => (
                <div className="flex items-center gap-2">
                    {item.isGroup ? <Folder size={16} className="text-blue-500" /> : <FileText size={16} className="text-gray-400" />}
                    <span className={item.isGroup ? 'font-semibold' : ''}>{item.name}</span>
                </div>
            )
        },
        {
            header: 'Type',
            accessor: 'type',
            render: (item) => (
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${item.type === 'Asset' ? 'bg-blue-100 text-blue-700' :
                    item.type === 'Liability' ? 'bg-red-100 text-red-700' :
                        item.type === 'Income' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                    {item.type}
                </span>
            )
        },
        { header: 'Parent Account', accessor: 'parent', render: (item) => item.parent || '-' },
        {
            header: 'Actions',
            render: (item) => (
                <div className="flex gap-2">
                    <button
                        className="p-1 text-gray-500 hover:text-blue-600 transition-colors"
                        title="Edit"
                        onClick={() => handleOpenEdit(item)}
                    >
                        <Edit2 size={16} />
                    </button>
                    <button className="p-1 text-gray-500 hover:text-red-600 transition-colors" title="Delete">
                        <Trash2 size={16} />
                    </button>
                </div>
            )
        }
    ];

    return (
        <div className="container mx-auto">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Chart of Accounts</h1>
                    <p className="text-sm text-gray-500">Manage your general ledger accounts.</p>
                </div>
                <button className="btn-primary flex items-center gap-sm" onClick={handleOpenAdd}>
                    <Plus size={18} /> Add Account
                </button>
            </div>

            <DataTable
                title="GL Accounts"
                columns={columns}
                data={accounts}
                searchPlaceholder="Search by code or name..."
                itemsPerPage={10}
            />

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={modalMode === 'add' ? 'Add New Account' : 'Edit Account'}
            >
                <form onSubmit={handleSubmit} className="flex flex-col gap-md">
                    <div className="grid grid-cols-2 gap-md" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                        <div className="form-group">
                            <label className="form-label">Account Code</label>
                            <input
                                type="text"
                                className="form-input"
                                placeholder="e.g. 1110"
                                value={formData.code}
                                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Account Type</label>
                            <select
                                className="form-select"
                                value={formData.type}
                                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                            >
                                <option value="Asset">Asset</option>
                                <option value="Liability">Liability</option>
                                <option value="Income">Income</option>
                                <option value="Expense">Expense</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Account Name</label>
                        <input
                            type="text"
                            className="form-input"
                            placeholder="e.g. Cash on Hand"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Parent Account (Optional)</label>
                        <input
                            type="text"
                            className="form-input"
                            placeholder="e.g. Current Assets"
                            value={formData.parent}
                            onChange={(e) => setFormData({ ...formData, parent: e.target.value })}
                        />
                    </div>

                    <div className="form-group">
                        <label className="flex items-center gap-sm cursor-pointer">
                            <input
                                type="checkbox"
                                className="form-checkbox"
                                checked={formData.isGroup}
                                onChange={(e) => setFormData({ ...formData, isGroup: e.target.checked })}
                            />
                            <span className="text-sm font-medium text-gray-700">Is Group Account</span>
                        </label>
                    </div>

                    <div className="flex justify-end gap-sm mt-4">
                        <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>
                            Cancel
                        </button>
                        <button type="submit" className="btn-primary flex items-center gap-sm">
                            <Save size={16} /> Save Account
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default ChartOfAccounts;

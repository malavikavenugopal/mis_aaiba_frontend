import React, { useState } from 'react';
import { Plus, Search, Wallet, Building2, ArrowUpRight, ArrowDownLeft, Save } from 'lucide-react';
import Modal from '../../components/common/Modal';
import '../../styles/global.css';

const CashBank = () => {
    const [accounts, setAccounts] = useState([
        { id: 1, name: 'Main Corporate Account', bank: 'Chase Bank', balance: 150000, type: 'Bank' },
        { id: 2, name: 'Petty Cash', bank: 'Office Safe', balance: 500, type: 'Cash' },
        { id: 3, name: 'Savings Account', bank: 'Wells Fargo', balance: 60000, type: 'Bank' },
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        bank: '',
        balance: 0,
        type: 'Bank'
    });

    const handleOpenAdd = () => {
        setFormData({ name: '', bank: '', balance: 0, type: 'Bank' });
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setAccounts([...accounts, { ...formData, id: accounts.length + 1 }]);
        setIsModalOpen(false);
    };

    return (
        <div className="container mx-auto">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Cash & Bank Management</h1>
                    <p className="text-sm text-gray-500">Monitor liquidity and bank transactions.</p>
                </div>
                <div className="flex gap-sm">
                    <button className="btn-secondary flex items-center gap-sm" style={{ padding: '0.5rem 1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }}>
                        <ArrowUpRight size={16} /> Transfer
                    </button>
                    <button className="btn-primary flex items-center gap-sm" onClick={handleOpenAdd}>
                        <Plus size={18} /> Add Account
                    </button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                {accounts.map(acc => (
                    <div key={acc.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                            <div style={{ padding: '0.75rem', borderRadius: '50%', backgroundColor: '#eff6ff', color: 'var(--primary)' }}>
                                {acc.type === 'Bank' ? <Building2 size={24} /> : <Wallet size={24} />}
                            </div>
                            <span className="text-sm px-2 py-1 bg-slate-100 rounded text-gray-500">{acc.type}</span>
                        </div>
                        <h3 className="text-lg font-bold" style={{ marginTop: '0.25rem' }}>{acc.name}</h3>
                        <p className="text-sm text-gray-500">{acc.bank}</p>
                        <h2 className="text-2xl font-bold" style={{ marginTop: '0.25rem' }}>${acc.balance.toLocaleString()}</h2>
                    </div>
                ))}
            </div>

            <div className="table-container" style={{ marginTop: '0.5rem' }}>
                <h3 className="text-lg font-bold" style={{ padding: '1.25rem 1.5rem 0' }}>Recent Transactions</h3>
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Description</th>
                            <th>Account</th>
                            <th>Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        {[
                            { date: '2023-10-25', desc: 'Transfer to Petty Cash', account: 'Main Corporate', amount: -200 },
                            { date: '2023-10-24', desc: 'Client Payment', account: 'Main Corporate', amount: 5000 },
                            { date: '2023-10-22', desc: 'Office Supplies', account: 'Petty Cash', amount: -50 },
                        ].map((txn, idx) => (
                            <tr key={idx}>
                                <td>{txn.date}</td>
                                <td style={{ fontWeight: 500 }}>{txn.desc}</td>
                                <td className="text-muted">{txn.account}</td>
                                <td style={{ color: txn.amount > 0 ? 'var(--success)' : 'var(--text-primary)', fontWeight: 600 }}>
                                    {txn.amount > 0 ? '+' : ''}{txn.amount}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Add New Cash/Bank Account"
            >
                <form onSubmit={handleSubmit} className="flex flex-col gap-md">
                    <div className="form-group">
                        <label className="form-label">Account Name</label>
                        <input
                            type="text"
                            className="form-input"
                            placeholder="e.g. Petty Cash"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Bank/Location</label>
                        <input
                            type="text"
                            className="form-input"
                            placeholder="e.g. Chase Bank"
                            value={formData.bank}
                            onChange={(e) => setFormData({ ...formData, bank: e.target.value })}
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-md" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                        <div className="form-group">
                            <label className="form-label">Initial Balance</label>
                            <input
                                type="number"
                                className="form-input"
                                placeholder="0"
                                value={formData.balance}
                                onChange={(e) => setFormData({ ...formData, balance: parseFloat(e.target.value) })}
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
                                <option value="Bank">Bank</option>
                                <option value="Cash">Cash</option>
                            </select>
                        </div>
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

export default CashBank;

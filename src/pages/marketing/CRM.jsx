import React, { useState } from 'react';
import { Plus, User, Mail, Phone, MoreHorizontal, Save, Edit2 } from 'lucide-react';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import '../../styles/global.css';

const CRM = () => {
    const [customers, setCustomers] = useState([
        { id: 1, name: 'Acme Corp', contact: 'John Smith', email: 'john@acme.com', status: 'Active', value: 50000 },
        { id: 2, name: 'Globex Inc', contact: 'Jane Doe', email: 'jane@globex.com', status: 'Inactive', value: 12000 },
        { id: 3, name: 'Umbrella Corp', contact: 'Albert Wesker', email: 'albert@umbrella.com', status: 'Active', value: 75000 },
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('add');
    const [currentCustomer, setCurrentCustomer] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        contact: '',
        email: '',
        status: 'Active',
        value: 0
    });

    const handleOpenAdd = () => {
        setModalMode('add');
        setCurrentCustomer(null);
        setFormData({ name: '', contact: '', email: '', status: 'Active', value: 0 });
        setIsModalOpen(true);
    };

    const handleOpenEdit = (customer) => {
        setModalMode('edit');
        setCurrentCustomer(customer);
        setFormData({ ...customer });
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (modalMode === 'add') {
            setCustomers([...customers, { ...formData, id: customers.length + 1 }]);
        } else {
            setCustomers(customers.map(c => c.id === currentCustomer.id ? { ...formData, id: c.id } : c));
        }
        setIsModalOpen(false);
    };

    const columns = [
        {
            header: 'Customer',
            accessor: 'name',
            render: (item) => (
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-gray-100 rounded-lg">
                        <User size={18} className="text-gray-600" />
                    </div>
                    <div>
                        <div className="font-medium text-gray-900">{item.name}</div>
                        <div className="text-xs text-gray-500">{item.contact}</div>
                    </div>
                </div>
            )
        },
        { header: 'Email', accessor: 'email' },
        { header: 'Lifetime Value', accessor: 'value', render: (item) => `$${item.value.toLocaleString()}` },
        {
            header: 'Status',
            accessor: 'status',
            filterable: true,
            render: (item) => (
                <span className={`status-badge ${item.status === 'Active' ? 'active' : 'inactive'}`}>
                    {item.status}
                </span>
            )
        },
        {
            header: 'Actions',
            render: (item) => (
                <button
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1"
                    onClick={() => handleOpenEdit(item)}
                >
                    <Edit2 size={14} /> Edit
                </button>
            )
        }
    ];

    return (
        <div className="container mx-auto">
            <div className="page-header">
                <div className="flex justify-between items-center">
                    <div>
                        <h1>CRM</h1>
                        <p>Customer Relationship Management.</p>
                    </div>
                    <button className="btn-primary flex items-center gap-sm" onClick={handleOpenAdd}>
                        <Plus size={18} /> Add Customer
                    </button>
                </div>
            </div>

            <DataTable
                title="All Customers"
                columns={columns}
                data={customers}
                searchPlaceholder="Search customers..."
                itemsPerPage={10}
            />

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={modalMode === 'add' ? 'Add New Customer' : 'Edit Customer'}
            >
                <form onSubmit={handleSubmit} className="flex flex-col gap-md">
                    <div className="form-group">
                        <label className="form-label">Company Name</label>
                        <input
                            type="text"
                            className="form-input"
                            placeholder="e.g. Acme Corp"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-md" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                        <div className="form-group">
                            <label className="form-label">Contact Person</label>
                            <input
                                type="text"
                                className="form-input"
                                placeholder="e.g. John Smith"
                                value={formData.contact}
                                onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Email Address</label>
                            <input
                                type="email"
                                className="form-input"
                                placeholder="john@acme.com"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-md" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                        <div className="form-group">
                            <label className="form-label">Lifetime Value ($)</label>
                            <input
                                type="number"
                                className="form-input"
                                placeholder="0"
                                value={formData.value}
                                onChange={(e) => setFormData({ ...formData, value: parseFloat(e.target.value) })}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Status</label>
                            <select
                                className="form-select"
                                value={formData.status}
                                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                            >
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                                <option value="Prospect">Prospect</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex justify-end gap-sm mt-4">
                        <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>
                            Cancel
                        </button>
                        <button type="submit" className="btn-primary flex items-center gap-sm">
                            <Save size={16} /> Save Customer
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default CRM;

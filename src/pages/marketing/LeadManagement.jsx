import React, { useState } from 'react';
import { Plus, UserPlus, Phone, Mail, Save, Edit2 } from 'lucide-react';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import '../../styles/global.css';

const LeadManagement = () => {
    const [leads, setLeads] = useState([
        { id: 1, name: 'John Smith', company: 'ABC Corp', source: 'Website', status: 'New', salesRep: 'Bob Johnson' },
        { id: 2, name: 'Jane Doe', company: 'XYZ Ltd', source: 'LinkedIn', status: 'Contacted', salesRep: 'Alice Smith' },
        { id: 3, name: 'David Lee', company: 'Tech Start', source: 'Referral', status: 'Qualified', salesRep: 'Bob Johnson' },
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('add');
    const [currentLead, setCurrentLead] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        company: '',
        source: 'Website',
        status: 'New',
        salesRep: ''
    });

    const handleOpenAdd = () => {
        setModalMode('add');
        setCurrentLead(null);
        setFormData({ name: '', company: '', source: 'Website', status: 'New', salesRep: '' });
        setIsModalOpen(true);
    };

    const handleOpenEdit = (lead) => {
        setModalMode('edit');
        setCurrentLead(lead);
        setFormData({ ...lead });
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (modalMode === 'add') {
            setLeads([...leads, { ...formData, id: leads.length + 1 }]);
        } else {
            setLeads(leads.map(l => l.id === currentLead.id ? { ...formData, id: l.id } : l));
        }
        setIsModalOpen(false);
    };

    const columns = [
        {
            header: 'Lead Name',
            accessor: 'name',
            render: (item) => (
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold text-xs">
                        {item.name.charAt(0)}
                    </div>
                    <div>
                        <div className="font-medium text-gray-900">{item.name}</div>
                        <div className="text-xs text-gray-500">{item.company}</div>
                    </div>
                </div>
            )
        },
        { header: 'Source', accessor: 'source' },
        { header: 'Sales Rep', accessor: 'salesRep' },
        {
            header: 'Status',
            accessor: 'status',
            render: (item) => (
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${item.status === 'New' ? 'bg-blue-100 text-blue-700' :
                    item.status === 'Qualified' ? 'bg-green-100 text-green-700' :
                        'bg-yellow-100 text-yellow-700'
                    }`}>
                    {item.status}
                </span>
            )
        },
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
                    <button className="p-1 text-gray-500 hover:text-blue-600 transition-colors" title="Email">
                        <Mail size={16} />
                    </button>
                    <button className="p-1 text-gray-500 hover:text-green-600 transition-colors" title="Call">
                        <Phone size={16} />
                    </button>
                </div>
            )
        }
    ];

    return (
        <div className="container mx-auto">
            <div className="page-header">
                <div className="flex justify-between items-center">
                    <div>
                        <h1>Lead Management</h1>
                        <p>Track and manage potential customers.</p>
                    </div>
                    <button className="btn-primary flex items-center gap-sm" onClick={handleOpenAdd}>
                        <UserPlus size={18} /> Add Lead
                    </button>
                </div>
            </div>

            <DataTable
                title="Potential Leads"
                columns={columns}
                data={leads}
                searchPlaceholder="Search leads..."
                itemsPerPage={10}
            />

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={modalMode === 'add' ? 'Add New Lead' : 'Edit Lead'}
            >
                <form onSubmit={handleSubmit} className="flex flex-col gap-md">
                    <div className="grid grid-cols-2 gap-md" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                        <div className="form-group">
                            <label className="form-label">Contact Name</label>
                            <input
                                type="text"
                                className="form-input"
                                placeholder="e.g. John Smith"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Company</label>
                            <input
                                type="text"
                                className="form-input"
                                placeholder="e.g. ABC Corp"
                                value={formData.company}
                                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-md" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                        <div className="form-group">
                            <label className="form-label">Lead Source</label>
                            <select
                                className="form-select"
                                value={formData.source}
                                onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                            >
                                <option value="Website">Website</option>
                                <option value="LinkedIn">LinkedIn</option>
                                <option value="Referral">Referral</option>
                                <option value="Cold Call">Cold Call</option>
                                <option value="Event">Event</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Status</label>
                            <select
                                className="form-select"
                                value={formData.status}
                                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                            >
                                <option value="New">New</option>
                                <option value="Contacted">Contacted</option>
                                <option value="Qualified">Qualified</option>
                                <option value="Lost">Lost</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Assigned Sales Rep</label>
                        <input
                            type="text"
                            className="form-input"
                            placeholder="e.g. Bob Johnson"
                            value={formData.salesRep}
                            onChange={(e) => setFormData({ ...formData, salesRep: e.target.value })}
                            required
                        />
                    </div>

                    <div className="flex justify-end gap-sm mt-4">
                        <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>
                            Cancel
                        </button>
                        <button type="submit" className="btn-primary flex items-center gap-sm">
                            <Save size={16} /> Save Lead
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default LeadManagement;

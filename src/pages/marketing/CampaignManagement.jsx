import React, { useState } from 'react';
import { Plus, Megaphone, TrendingUp, Calendar, Save, Edit2 } from 'lucide-react';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import '../../styles/global.css';

const CampaignManagement = () => {
    const [campaigns, setCampaigns] = useState([
        { id: 1, name: 'Black Friday Sale', channel: 'Social Media', budget: 5000, spend: 1200, status: 'Active', roi: '250%' },
        { id: 2, name: 'Holiday Special', channel: 'Email', budget: 1000, spend: 200, status: 'Scheduled', roi: '-' },
        { id: 3, name: 'Summer Promo', channel: 'PPC', budget: 2000, spend: 1800, status: 'Completed', roi: '120%' },
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('add');
    const [currentCampaign, setCurrentCampaign] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        channel: 'Social Media',
        budget: 0,
        spend: 0,
        status: 'Scheduled',
        roi: '-'
    });

    const handleOpenAdd = () => {
        setModalMode('add');
        setCurrentCampaign(null);
        setFormData({ name: '', channel: 'Social Media', budget: 0, spend: 0, status: 'Scheduled', roi: '-' });
        setIsModalOpen(true);
    };

    const handleOpenEdit = (campaign) => {
        setModalMode('edit');
        setCurrentCampaign(campaign);
        setFormData({ ...campaign });
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (modalMode === 'add') {
            setCampaigns([...campaigns, { ...formData, id: campaigns.length + 1 }]);
        } else {
            setCampaigns(campaigns.map(c => c.id === currentCampaign.id ? { ...formData, id: c.id } : c));
        }
        setIsModalOpen(false);
    };

    const columns = [
        {
            header: 'Campaign Name',
            accessor: 'name',
            render: (item) => (
                <div className="flex items-center gap-2">
                    <Megaphone size={16} className="text-blue-500" />
                    <span className="font-semibold">{item.name}</span>
                </div>
            )
        },
        { header: 'Channel', accessor: 'channel', filterable: true },
        { header: 'Budget', accessor: 'budget', render: (item) => `$${item.budget.toLocaleString()}` },
        { header: 'Spend', accessor: 'spend', render: (item) => `$${item.spend.toLocaleString()}` },
        { header: 'ROI', accessor: 'roi', render: (item) => <span className="font-medium text-green-600">{item.roi}</span> },
        {
            header: 'Status',
            accessor: 'status',
            render: (item) => (
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${item.status === 'Active' ? 'bg-green-100 text-green-700' :
                    item.status === 'Scheduled' ? 'bg-blue-100 text-blue-700' :
                        'bg-gray-100 text-gray-600'
                    }`}>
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
                        <h1>Campaign Management</h1>
                        <p>Plan and track detailed marketing campaigns.</p>
                    </div>
                    <button className="btn-primary flex items-center gap-sm" onClick={handleOpenAdd}>
                        <Plus size={18} /> New Campaign
                    </button>
                </div>
            </div>

            <DataTable
                title="Marketing Campaigns"
                columns={columns}
                data={campaigns}
                searchPlaceholder="Search campaigns..."
                itemsPerPage={10}
            />

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={modalMode === 'add' ? 'Create New Campaign' : 'Edit Campaign'}
            >
                <form onSubmit={handleSubmit} className="flex flex-col gap-md">
                    <div className="form-group">
                        <label className="form-label">Campaign Name</label>
                        <input
                            type="text"
                            className="form-input"
                            placeholder="e.g. Black Friday Sale"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-md" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                        <div className="form-group">
                            <label className="form-label">Channel</label>
                            <select
                                className="form-select"
                                value={formData.channel}
                                onChange={(e) => setFormData({ ...formData, channel: e.target.value })}
                            >
                                <option value="Social Media">Social Media</option>
                                <option value="Email">Email</option>
                                <option value="PPC">PPC</option>
                                <option value="SEO">SEO</option>
                                <option value="Display Ads">Display Ads</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Status</label>
                            <select
                                className="form-select"
                                value={formData.status}
                                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                            >
                                <option value="Scheduled">Scheduled</option>
                                <option value="Active">Active</option>
                                <option value="Paused">Paused</option>
                                <option value="Completed">Completed</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-md" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                        <div className="form-group">
                            <label className="form-label">Budget ($)</label>
                            <input
                                type="number"
                                className="form-input"
                                placeholder="0"
                                value={formData.budget}
                                onChange={(e) => setFormData({ ...formData, budget: parseFloat(e.target.value) })}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Spend ($)</label>
                            <input
                                type="number"
                                className="form-input"
                                placeholder="0"
                                value={formData.spend}
                                onChange={(e) => setFormData({ ...formData, spend: parseFloat(e.target.value) })}
                            />
                        </div>
                    </div>

                    <div className="flex justify-end gap-sm mt-4">
                        <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>
                            Cancel
                        </button>
                        <button type="submit" className="btn-primary flex items-center gap-sm">
                            <Save size={16} /> Save Campaign
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default CampaignManagement;

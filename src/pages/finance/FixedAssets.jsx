import React, { useState } from 'react';
import { Plus, Monitor, Truck, Building, Save, Edit2 } from 'lucide-react';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import '../../styles/global.css';

const FixedAssets = () => {
    const [assets, setAssets] = useState([
        { id: 1, name: 'MacBook Pro M2', type: 'Equipment', purchaseDate: '2023-01-15', cost: 2500, status: 'In Use' },
        { id: 2, name: 'Office Desk Set', type: 'Furniture', purchaseDate: '2022-11-20', cost: 1200, status: 'In Use' },
        { id: 3, name: 'Delivery Van', type: 'Vehicle', purchaseDate: '2022-05-10', cost: 35000, status: 'Maintenance' },
        { id: 4, name: 'HQ Building', type: 'Real Estate', purchaseDate: '2020-01-01', cost: 1500000, status: 'In Use' },
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('add');
    const [currentAsset, setCurrentAsset] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        type: 'Equipment',
        purchaseDate: '',
        cost: 0,
        status: 'In Use'
    });

    const handleOpenAdd = () => {
        setModalMode('add');
        setCurrentAsset(null);
        setFormData({ name: '', type: 'Equipment', purchaseDate: '', cost: 0, status: 'In Use' });
        setIsModalOpen(true);
    };

    const handleOpenEdit = (asset) => {
        setModalMode('edit');
        setCurrentAsset(asset);
        setFormData({ ...asset });
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (modalMode === 'add') {
            setAssets([...assets, { ...formData, id: assets.length + 1 }]);
        } else {
            setAssets(assets.map(a => a.id === currentAsset.id ? { ...formData, id: a.id } : a));
        }
        setIsModalOpen(false);
    };

    const columns = [
        {
            header: 'Asset Name',
            accessor: 'name',
            render: (item) => (
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-gray-100 rounded-lg text-gray-600">
                        {item.type === 'Vehicle' ? <Truck size={18} /> :
                            item.type === 'Real Estate' ? <Building size={18} /> :
                                <Monitor size={18} />}
                    </div>
                    <div>
                        <div className="font-medium text-gray-900">{item.name}</div>
                        <div className="text-xs text-gray-500">{item.type}</div>
                    </div>
                </div>
            )
        },
        { header: 'Purchase Date', accessor: 'purchaseDate' },
        { header: 'Cost', accessor: 'cost', render: (item) => `$${item.cost.toLocaleString()}` },
        {
            header: 'Status',
            accessor: 'status',
            filterable: true,
            render: (item) => (
                <span className={`status-badge ${item.status === 'In Use' ? 'success' : 'warning'}`}>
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
                        <h1>Fixed Assets</h1>
                        <p>Track and manage company assets and depreciation.</p>
                    </div>
                    <button className="btn-primary flex items-center gap-sm" onClick={handleOpenAdd}>
                        <Plus size={18} /> Add Asset
                    </button>
                </div>
            </div>

            <DataTable
                title="Asset Registry"
                columns={columns}
                data={assets}
                searchPlaceholder="Search assets..."
                itemsPerPage={10}
            />

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={modalMode === 'add' ? 'Add New Asset' : 'Edit Asset'}
            >
                <form onSubmit={handleSubmit} className="flex flex-col gap-md">
                    <div className="form-group">
                        <label className="form-label">Asset Name</label>
                        <input
                            type="text"
                            className="form-input"
                            placeholder="e.g. MacBook Pro M2"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-md" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                        <div className="form-group">
                            <label className="form-label">Asset Type</label>
                            <select
                                className="form-select"
                                value={formData.type}
                                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                            >
                                <option value="Equipment">Equipment</option>
                                <option value="Furniture">Furniture</option>
                                <option value="Vehicle">Vehicle</option>
                                <option value="Real Estate">Real Estate</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Purchase Date</label>
                            <input
                                type="date"
                                className="form-input"
                                value={formData.purchaseDate}
                                onChange={(e) => setFormData({ ...formData, purchaseDate: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-md" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                        <div className="form-group">
                            <label className="form-label">Purchase Cost ($)</label>
                            <input
                                type="number"
                                className="form-input"
                                placeholder="0"
                                value={formData.cost}
                                onChange={(e) => setFormData({ ...formData, cost: parseFloat(e.target.value) })}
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
                                <option value="In Use">In Use</option>
                                <option value="Maintenance">Maintenance</option>
                                <option value="Retired">Retired</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex justify-end gap-sm mt-4">
                        <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>
                            Cancel
                        </button>
                        <button type="submit" className="btn-primary flex items-center gap-sm">
                            <Save size={16} /> Save Asset
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default FixedAssets;

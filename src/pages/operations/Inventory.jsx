import React, { useState } from 'react';
import { Plus, Package, AlertTriangle, CheckCircle, Save, Edit2 } from 'lucide-react';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import '../../styles/global.css';

const Inventory = () => {
    const [inventory, setInventory] = useState([
        { id: 1, name: 'Office Chair', sku: 'FUR-001', category: 'Furniture', stock: 150, minStock: 20, location: 'Warehouse A' },
        { id: 2, name: 'Laptop Stand', sku: 'ACC-005', category: 'Accessories', stock: 12, minStock: 15, location: 'Warehouse B' },
        { id: 3, name: 'Wireless Mouse', sku: 'ACC-002', category: 'Accessories', stock: 300, minStock: 50, location: 'Store Room' },
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('add');
    const [currentItem, setCurrentItem] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        sku: '',
        category: 'Furniture',
        stock: 0,
        minStock: 0,
        location: ''
    });

    const handleOpenAdd = () => {
        setModalMode('add');
        setCurrentItem(null);
        setFormData({ name: '', sku: '', category: 'Furniture', stock: 0, minStock: 0, location: '' });
        setIsModalOpen(true);
    };

    const handleOpenEdit = (item) => {
        setModalMode('edit');
        setCurrentItem(item);
        setFormData({ ...item });
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (modalMode === 'add') {
            setInventory([...inventory, { ...formData, id: inventory.length + 1 }]);
        } else {
            setInventory(inventory.map(i => i.id === currentItem.id ? { ...formData, id: i.id } : i));
        }
        setIsModalOpen(false);
    };

    const columns = [
        {
            header: 'Product Name',
            accessor: 'name',
            render: (item) => (
                <div className="flex items-center gap-2">
                    <div className="p-1 bg-gray-100 rounded">
                        <Package size={16} className="text-gray-600" />
                    </div>
                    <div>
                        <div className="font-semibold text-gray-900">{item.name}</div>
                        <div className="text-xs text-gray-500">{item.sku}</div>
                    </div>
                </div>
            )
        },
        { header: 'Category', accessor: 'category', filterable: true },
        {
            header: 'Stock Status',
            accessor: 'stock',
            render: (item) => (
                <div className="flex flex-col">
                    <span className="font-medium">{item.stock}</span>
                    {item.stock <= item.minStock && (
                        <span className="flex items-center gap-1 text-xs text-red-600 font-medium">
                            <AlertTriangle size={10} /> Low Stock
                        </span>
                    )}
                </div>
            )
        },
        { header: 'Location', accessor: 'location' },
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
                        <h1>Inventory Management</h1>
                        <p>Track stock levels and movements.</p>
                    </div>
                    <button className="btn-primary flex items-center gap-sm" onClick={handleOpenAdd}>
                        <Plus size={18} /> Add Product
                    </button>
                </div>
            </div>

            <DataTable
                title="Stock Inventory"
                columns={columns}
                data={inventory}
                searchPlaceholder="Search product, SKU..."
                itemsPerPage={10}
            />

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={modalMode === 'add' ? 'Add New Product' : 'Edit Product'}
            >
                <form onSubmit={handleSubmit} className="flex flex-col gap-md">
                    <div className="grid grid-cols-2 gap-md" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                        <div className="form-group">
                            <label className="form-label">Product Name</label>
                            <input
                                type="text"
                                className="form-input"
                                placeholder="e.g. Office Chair"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">SKU</label>
                            <input
                                type="text"
                                className="form-input"
                                placeholder="e.g. FUR-001"
                                value={formData.sku}
                                onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-md" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr' }}>
                        <div className="form-group">
                            <label className="form-label">Category</label>
                            <select
                                className="form-select"
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            >
                                <option value="Furniture">Furniture</option>
                                <option value="Accessories">Accessories</option>
                                <option value="Electronics">Electronics</option>
                                <option value="Supplies">Supplies</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Stock Quantity</label>
                            <input
                                type="number"
                                className="form-input"
                                placeholder="0"
                                value={formData.stock}
                                onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value) })}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Min Stock</label>
                            <input
                                type="number"
                                className="form-input"
                                placeholder="0"
                                value={formData.minStock}
                                onChange={(e) => setFormData({ ...formData, minStock: parseInt(e.target.value) })}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Location</label>
                        <input
                            type="text"
                            className="form-input"
                            placeholder="e.g. Warehouse A"
                            value={formData.location}
                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            required
                        />
                    </div>

                    <div className="flex justify-end gap-sm mt-4">
                        <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>
                            Cancel
                        </button>
                        <button type="submit" className="btn-primary flex items-center gap-sm">
                            <Save size={16} /> Save Product
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default Inventory;

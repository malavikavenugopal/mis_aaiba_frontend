import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Power, Save } from 'lucide-react';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import { useToast } from '../../components/common/Toast';
import '../../styles/global.css';

const UserManagement = () => {
    const { success, error, warning } = useToast();
    const [users, setUsers] = useState([
        { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', dept: 'IT', status: 'Active' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Manager', dept: 'HR', status: 'Active' },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User', dept: 'Finance', status: 'Inactive' },
        { id: 4, name: 'Alice Williams', email: 'alice@example.com', role: 'Manager', dept: 'Operations', status: 'Active' },
        { id: 5, name: 'Charlie Brown', email: 'charlie@example.com', role: 'User', dept: 'Marketing', status: 'Active' },
        { id: 6, name: 'David Miller', email: 'david@example.com', role: 'User', dept: 'IT', status: 'Inactive' },
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('add'); // 'add' or 'edit'
    const [currentUser, setCurrentUser] = useState(null);

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        role: 'User',
        dept: 'IT',
        status: 'Active'
    });

    const handleOpenAdd = () => {
        setModalMode('add');
        setCurrentUser(null);
        setFormData({ name: '', email: '', role: 'User', dept: 'IT', status: 'Active' });
        setIsModalOpen(true);
    };

    const handleOpenEdit = (user) => {
        setModalMode('edit');
        setCurrentUser(user);
        setFormData({ ...user });
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (modalMode === 'add') {
            const newUser = { ...formData, id: users.length + 1 };
            setUsers([...users, newUser]);
            success('User added successfully!');
        } else {
            setUsers(users.map(u => u.id === currentUser.id ? { ...formData, id: u.id } : u));
            success('User updated successfully!');
        }
        handleCloseModal();
    };

    const handleDelete = (user) => {
        if (window.confirm(`Are you sure you want to delete ${user.name}?`)) {
            setUsers(users.filter(u => u.id !== user.id));
            success(`${user.name} deleted successfully!`);
        }
    };

    const columns = [
        {
            header: 'Name',
            accessor: 'name',
            render: (item) => (
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">
                        {item.name.charAt(0)}
                    </div>
                    <div>
                        <div className="font-medium text-gray-900">{item.name}</div>
                        <div className="text-xs text-gray-500">{item.email}</div>
                    </div>
                </div>
            )
        },
        { header: 'Role', accessor: 'role', filterable: true },
        { header: 'Department', accessor: 'dept', filterable: true },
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
                <div className="flex gap-2">
                    <button
                        className="p-1 text-gray-500 hover:text-blue-600 transition-colors"
                        title="Edit"
                        onClick={() => handleOpenEdit(item)}
                    >
                        <Edit2 size={16} />
                    </button>
                    <button
                        className="p-1 text-gray-500 hover:text-red-600 transition-colors"
                        title="Delete"
                        onClick={() => handleDelete(item)}
                    >
                        <Trash2 size={16} />
                    </button>
                    <button className="p-1 text-gray-500 hover:text-yellow-600 transition-colors" title="Toggle Status">
                        <Power size={16} />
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
                        <h1>User Management</h1>
                        <p>Manage system users and access.</p>
                    </div>
                    <button className="btn-primary flex items-center gap-sm" onClick={handleOpenAdd}>
                        <Plus size={18} /> Add User
                    </button>
                </div>
            </div>

            <DataTable
                title="All Users"
                columns={columns}
                data={users}
                searchPlaceholder="Search users by name, role..."
                itemsPerPage={5}
            />

            <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title={modalMode === 'add' ? 'Add New User' : 'Edit User'}
            >
                <form onSubmit={handleSubmit} className="flex flex-col gap-md">
                    <div className="form-group">
                        <label className="form-label">Full Name</label>
                        <input
                            type="text"
                            className="form-input"
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input
                            type="email"
                            className="form-input"
                            placeholder="john@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-md" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                        <div className="form-group">
                            <label className="form-label">Role</label>
                            <select
                                className="form-select"
                                value={formData.role}
                                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                            >
                                <option value="User">User</option>
                                <option value="Manager">Manager</option>
                                <option value="Admin">Admin</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Department</label>
                            <select
                                className="form-select"
                                value={formData.dept}
                                onChange={(e) => setFormData({ ...formData, dept: e.target.value })}
                            >
                                <option value="IT">IT</option>
                                <option value="HR">HR</option>
                                <option value="Finance">Finance</option>
                                <option value="Marketing">Marketing</option>
                                <option value="Operations">Operations</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="flex items-center gap-sm cursor-pointer">
                            <input
                                type="checkbox"
                                className="form-checkbox"
                                checked={formData.status === 'Active'}
                                onChange={(e) => setFormData({ ...formData, status: e.target.checked ? 'Active' : 'Inactive' })}
                            />
                            <span className="text-sm font-medium text-gray-700">Active Account</span>
                        </label>
                    </div>

                    <div className="flex justify-end gap-sm mt-4">
                        <button type="button" className="btn-secondary" onClick={handleCloseModal}>
                            Cancel
                        </button>
                        <button type="submit" className="btn-primary flex items-center gap-sm">
                            <Save size={16} /> Save User
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default UserManagement;

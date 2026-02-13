import React, { useState } from 'react';
import { Plus, User, Search, MapPin, Mail, Phone, Save, Edit2 } from 'lucide-react';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import '../../styles/global.css';

const EmployeeManagement = () => {
    const [employees, setEmployees] = useState([
        { id: 1, name: 'John Doe', role: 'Software Engineer', dept: 'IT', email: 'john@example.com', status: 'Active' },
        { id: 2, name: 'Jane Smith', role: 'HR Manager', dept: 'HR', email: 'jane@example.com', status: 'Active' },
        { id: 3, name: 'Mike Ross', role: 'Sales Exec', dept: 'Sales', email: 'mike@example.com', status: 'On Leave' },
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('add');
    const [currentEmployee, setCurrentEmployee] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        role: '',
        dept: 'IT',
        email: '',
        status: 'Active'
    });

    const handleOpenAdd = () => {
        setModalMode('add');
        setCurrentEmployee(null);
        setFormData({ name: '', role: '', dept: 'IT', email: '', status: 'Active' });
        setIsModalOpen(true);
    };

    const handleOpenEdit = (employee) => {
        setModalMode('edit');
        setCurrentEmployee(employee);
        setFormData({ ...employee });
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (modalMode === 'add') {
            setEmployees([...employees, { ...formData, id: employees.length + 1 }]);
        } else {
            setEmployees(employees.map(emp => emp.id === currentEmployee.id ? { ...formData, id: emp.id } : emp));
        }
        setIsModalOpen(false);
    };

    const columns = [
        {
            header: 'Employee',
            accessor: 'name',
            render: (item) => (
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                        {item.name.charAt(0)}
                    </div>
                    <div>
                        <div className="font-semibold text-gray-900">{item.name}</div>
                        <div className="text-xs text-gray-500">{item.email}</div>
                    </div>
                </div>
            )
        },
        { header: 'Role', accessor: 'role' },
        { header: 'Department', accessor: 'dept', filterable: true, render: (item) => <span className="bg-gray-100 px-2 py-1 rounded text-xs font-medium">{item.dept}</span> },
        {
            header: 'Status',
            accessor: 'status',
            filterable: true,
            render: (item) => (
                <span className={`status-badge ${item.status === 'Active' ? 'active' : 'warning'}`}>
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
                        <h1>Employee Management</h1>
                        <p>Manage employee profiles and details.</p>
                    </div>
                    <button className="btn-primary flex items-center gap-sm" onClick={handleOpenAdd}>
                        <Plus size={18} /> Add Employee
                    </button>
                </div>
            </div>

            <DataTable
                title="All Employees"
                columns={columns}
                data={employees}
                searchPlaceholder="Search employees..."
                itemsPerPage={10}
            />

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={modalMode === 'add' ? 'Add New Employee' : 'Edit Employee'}
            >
                <form onSubmit={handleSubmit} className="flex flex-col gap-md">
                    <div className="form-group">
                        <label className="form-label">Full Name</label>
                        <input
                            type="text"
                            className="form-input"
                            placeholder="e.g. John Doe"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-md" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                        <div className="form-group">
                            <label className="form-label">Role/Position</label>
                            <input
                                type="text"
                                className="form-input"
                                placeholder="e.g. Software Engineer"
                                value={formData.role}
                                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                required
                            />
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
                                <option value="Sales">Sales</option>
                                <option value="Marketing">Marketing</option>
                                <option value="Finance">Finance</option>
                            </select>
                        </div>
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

                    <div className="form-group">
                        <label className="form-label">Employment Status</label>
                        <select
                            className="form-select"
                            value={formData.status}
                            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        >
                            <option value="Active">Active</option>
                            <option value="On Leave">On Leave</option>
                            <option value="Terminated">Terminated</option>
                        </select>
                    </div>

                    <div className="flex justify-end gap-sm mt-4">
                        <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>
                            Cancel
                        </button>
                        <button type="submit" className="btn-primary flex items-center gap-sm">
                            <Save size={16} /> Save Employee
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default EmployeeManagement;

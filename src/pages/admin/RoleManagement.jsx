import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Save, X, Shield, Check } from 'lucide-react';
import { useToast } from '../../components/common/Toast';
import '../../styles/global.css';

const RoleManagement = () => {
    const { success, error } = useToast();

    // Available modules
    const modules = [
        { id: 'admin', name: 'Admin', icon: '🔐' },
        { id: 'finance', name: 'Finance', icon: '💰' },
        { id: 'operations', name: 'Operations', icon: '⚙️' },
        { id: 'hr', name: 'HR', icon: '👥' },
        { id: 'marketing', name: 'Marketing', icon: '📢' }
    ];

    // Initial roles with permissions
    const [roles, setRoles] = useState([
        {
            id: 1,
            name: 'Super Admin',
            description: 'Full system access',
            permissions: ['admin', 'finance', 'operations', 'hr', 'marketing'],
            userCount: 2,
            isSystem: true
        },
        {
            id: 2,
            name: 'Finance Manager',
            description: 'Finance module access',
            permissions: ['finance'],
            userCount: 5,
            isSystem: false
        },
        {
            id: 3,
            name: 'HR Manager',
            description: 'HR module access',
            permissions: ['hr'],
            userCount: 3,
            isSystem: false
        },
        {
            id: 4,
            name: 'Operations Manager',
            description: 'Operations module access',
            permissions: ['operations'],
            userCount: 4,
            isSystem: false
        },
        {
            id: 5,
            name: 'Marketing Manager',
            description: 'Marketing module access',
            permissions: ['marketing'],
            userCount: 6,
            isSystem: false
        }
    ]);

    const [editingRole, setEditingRole] = useState(null);
    const [isAddingRole, setIsAddingRole] = useState(false);
    const [newRole, setNewRole] = useState({
        name: '',
        description: '',
        permissions: []
    });

    const handlePermissionToggle = (roleId, moduleId) => {
        setRoles(roles.map(role => {
            if (role.id === roleId && !role.isSystem) {
                const hasPermission = role.permissions.includes(moduleId);
                return {
                    ...role,
                    permissions: hasPermission
                        ? role.permissions.filter(p => p !== moduleId)
                        : [...role.permissions, moduleId]
                };
            }
            return role;
        }));
    };

    const handleSaveRole = (roleId) => {
        const role = roles.find(r => r.id === roleId);
        success(`${role.name} permissions updated successfully!`);
        setEditingRole(null);
    };

    const handleAddRole = () => {
        if (!newRole.name.trim()) {
            error('Please enter a role name');
            return;
        }

        const role = {
            id: Date.now(),
            ...newRole,
            userCount: 0,
            isSystem: false
        };

        setRoles([...roles, role]);
        success(`${newRole.name} created successfully!`);
        setNewRole({ name: '', description: '', permissions: [] });
        setIsAddingRole(false);
    };

    const handleDeleteRole = (role) => {
        if (role.isSystem) {
            error('Cannot delete system roles');
            return;
        }

        if (window.confirm(`Delete ${role.name}? This will affect ${role.userCount} users.`)) {
            setRoles(roles.filter(r => r.id !== role.id));
            success(`${role.name} deleted successfully!`);
        }
    };

    return (
        <div>
            <div className="page-header">
                <h1>Role & Permission Management</h1>
                <p>Manage user roles and their module access permissions</p>
            </div>

            {/* Add Role Button */}
            <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
                <button
                    onClick={() => setIsAddingRole(true)}
                    style={{
                        padding: '0.75rem 1.5rem',
                        background: '#2563eb',
                        color: 'white',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        fontWeight: 500,
                        transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => e.target.style.background = '#1d4ed8'}
                    onMouseLeave={(e) => e.target.style.background = '#2563eb'}
                >
                    <Plus size={20} />
                    Add New Role
                </button>
            </div>

            {/* Add Role Form */}
            {isAddingRole && (
                <div style={{
                    background: 'white',
                    borderRadius: '12px',
                    padding: '1.5rem',
                    marginBottom: '2rem',
                    border: '2px solid #2563eb',
                    boxShadow: '0 4px 12px rgba(37, 99, 235, 0.1)'
                }}>
                    <h3 style={{ marginBottom: '1rem', color: '#1e293b' }}>Create New Role</h3>
                    <div style={{ display: 'grid', gap: '1rem', marginBottom: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.875rem' }}>
                                Role Name *
                            </label>
                            <input
                                type="text"
                                value={newRole.name}
                                onChange={(e) => setNewRole({ ...newRole, name: e.target.value })}
                                placeholder="e.g., Sales Manager"
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    border: '1.5px solid #d1d5db',
                                    borderRadius: '8px',
                                    fontSize: '0.875rem'
                                }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.875rem' }}>
                                Description
                            </label>
                            <input
                                type="text"
                                value={newRole.description}
                                onChange={(e) => setNewRole({ ...newRole, description: e.target.value })}
                                placeholder="Brief description of this role"
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    border: '1.5px solid #d1d5db',
                                    borderRadius: '8px',
                                    fontSize: '0.875rem'
                                }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: 500, fontSize: '0.875rem' }}>
                                Module Permissions
                            </label>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                                {modules.map(module => (
                                    <label
                                        key={module.id}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem',
                                            padding: '0.5rem 1rem',
                                            background: newRole.permissions.includes(module.id) ? '#dbeafe' : '#f3f4f6',
                                            border: `2px solid ${newRole.permissions.includes(module.id) ? '#2563eb' : '#e5e7eb'}`,
                                            borderRadius: '8px',
                                            cursor: 'pointer',
                                            transition: 'all 0.2s'
                                        }}
                                    >
                                        <input
                                            type="checkbox"
                                            checked={newRole.permissions.includes(module.id)}
                                            onChange={(e) => {
                                                setNewRole({
                                                    ...newRole,
                                                    permissions: e.target.checked
                                                        ? [...newRole.permissions, module.id]
                                                        : newRole.permissions.filter(p => p !== module.id)
                                                });
                                            }}
                                            style={{ cursor: 'pointer' }}
                                        />
                                        <span>{module.icon}</span>
                                        <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{module.name}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                        <button
                            onClick={() => {
                                setIsAddingRole(false);
                                setNewRole({ name: '', description: '', permissions: [] });
                            }}
                            style={{
                                padding: '0.625rem 1.25rem',
                                background: 'white',
                                border: '1.5px solid #d1d5db',
                                borderRadius: '8px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                            }}
                        >
                            <X size={16} />
                            Cancel
                        </button>
                        <button
                            onClick={handleAddRole}
                            style={{
                                padding: '0.625rem 1.25rem',
                                background: '#2563eb',
                                color: 'white',
                                borderRadius: '8px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                            }}
                        >
                            <Save size={16} />
                            Create Role
                        </button>
                    </div>
                </div>
            )}

            {/* Permission Matrix */}
            <div style={{
                background: 'white',
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
                border: '1px solid #e5e7eb'
            }}>
                <div style={{
                    background: '#2563eb',
                    padding: '1rem 1.5rem',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem'
                }}>
                    <Shield size={24} />
                    <h2 style={{ fontSize: '1.125rem', fontWeight: 600, margin: 0 }}>Permission Matrix</h2>
                </div>

                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e5e7eb' }}>
                                <th style={{
                                    padding: '1rem 1.5rem',
                                    textAlign: 'left',
                                    fontWeight: 600,
                                    fontSize: '0.875rem',
                                    color: '#475569',
                                    minWidth: '200px'
                                }}>
                                    Role
                                </th>
                                {modules.map(module => (
                                    <th key={module.id} style={{
                                        padding: '1rem',
                                        textAlign: 'center',
                                        fontWeight: 600,
                                        fontSize: '0.875rem',
                                        color: '#475569'
                                    }}>
                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem' }}>
                                            <span style={{ fontSize: '1.5rem' }}>{module.icon}</span>
                                            <span>{module.name}</span>
                                        </div>
                                    </th>
                                ))}
                                <th style={{
                                    padding: '1rem 1.5rem',
                                    textAlign: 'center',
                                    fontWeight: 600,
                                    fontSize: '0.875rem',
                                    color: '#475569'
                                }}>
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {roles.map((role, index) => (
                                <tr key={role.id} style={{
                                    borderBottom: '1px solid #f1f5f9',
                                    background: index % 2 === 0 ? 'white' : '#f9fafb',
                                    transition: 'background 0.2s'
                                }}
                                    onMouseEnter={(e) => e.currentTarget.style.background = '#eff6ff'}
                                    onMouseLeave={(e) => e.currentTarget.style.background = index % 2 === 0 ? 'white' : '#f9fafb'}
                                >
                                    <td style={{ padding: '1rem 1.5rem' }}>
                                        <div>
                                            <div style={{ fontWeight: 600, color: '#1e293b', marginBottom: '0.25rem' }}>
                                                {role.name}
                                                {role.isSystem && (
                                                    <span style={{
                                                        marginLeft: '0.5rem',
                                                        padding: '0.125rem 0.5rem',
                                                        background: '#dbeafe',
                                                        color: '#1e40af',
                                                        fontSize: '0.75rem',
                                                        borderRadius: '4px',
                                                        fontWeight: 500
                                                    }}>
                                                        System
                                                    </span>
                                                )}
                                            </div>
                                            <div style={{ fontSize: '0.813rem', color: '#64748b' }}>
                                                {role.description}
                                            </div>
                                            <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.25rem' }}>
                                                {role.userCount} user{role.userCount !== 1 ? 's' : ''}
                                            </div>
                                        </div>
                                    </td>
                                    {modules.map(module => (
                                        <td key={module.id} style={{ padding: '1rem', textAlign: 'center' }}>
                                            <label style={{ display: 'flex', justifyContent: 'center', cursor: role.isSystem ? 'not-allowed' : 'pointer' }}>
                                                <input
                                                    type="checkbox"
                                                    checked={role.permissions.includes(module.id)}
                                                    onChange={() => handlePermissionToggle(role.id, module.id)}
                                                    disabled={role.isSystem}
                                                    style={{
                                                        width: '20px',
                                                        height: '20px',
                                                        cursor: role.isSystem ? 'not-allowed' : 'pointer',
                                                        accentColor: '#2563eb'
                                                    }}
                                                />
                                            </label>
                                        </td>
                                    ))}
                                    <td style={{ padding: '1rem 1.5rem', textAlign: 'center' }}>
                                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                                            {!role.isSystem && editingRole === role.id ? (
                                                <button
                                                    onClick={() => handleSaveRole(role.id)}
                                                    style={{
                                                        padding: '0.5rem',
                                                        background: '#10b981',
                                                        color: 'white',
                                                        borderRadius: '6px',
                                                        display: 'flex',
                                                        alignItems: 'center'
                                                    }}
                                                    title="Save changes"
                                                >
                                                    <Save size={16} />
                                                </button>
                                            ) : (
                                                !role.isSystem && (
                                                    <button
                                                        onClick={() => setEditingRole(role.id)}
                                                        style={{
                                                            padding: '0.5rem',
                                                            background: '#3b82f6',
                                                            color: 'white',
                                                            borderRadius: '6px',
                                                            display: 'flex',
                                                            alignItems: 'center'
                                                        }}
                                                        title="Edit permissions"
                                                    >
                                                        <Edit2 size={16} />
                                                    </button>
                                                )
                                            )}
                                            {!role.isSystem && (
                                                <button
                                                    onClick={() => handleDeleteRole(role)}
                                                    style={{
                                                        padding: '0.5rem',
                                                        background: '#ef4444',
                                                        color: 'white',
                                                        borderRadius: '6px',
                                                        display: 'flex',
                                                        alignItems: 'center'
                                                    }}
                                                    title="Delete role"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Legend */}
            <div style={{
                marginTop: '1.5rem',
                padding: '1rem 1.5rem',
                background: '#f8fafc',
                borderRadius: '8px',
                border: '1px solid #e5e7eb'
            }}>
                <div style={{ fontSize: '0.875rem', color: '#64748b', display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div style={{ width: '16px', height: '16px', background: '#2563eb', borderRadius: '2px' }}></div>
                        <span>Checked = Has Permission</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div style={{ width: '16px', height: '16px', background: 'white', border: '2px solid #d1d5db', borderRadius: '2px' }}></div>
                        <span>Unchecked = No Permission</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{
                            padding: '0.125rem 0.5rem',
                            background: '#dbeafe',
                            color: '#1e40af',
                            fontSize: '0.75rem',
                            borderRadius: '4px',
                            fontWeight: 500
                        }}>
                            System
                        </span>
                        <span>= Cannot be modified or deleted</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RoleManagement;

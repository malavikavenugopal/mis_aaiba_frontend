import React, { useState } from 'react';
import { Shield, Lock, Unlock, Settings } from 'lucide-react';
import DataTable from '../../components/common/DataTable';
import '../../styles/global.css';

const ModuleAccess = () => {
    const [modules, setModules] = useState([
        { id: 1, name: 'Finance Module', code: 'FIN', status: 'Enabled', accessLevel: 'Admin & Managers' },
        { id: 2, name: 'Operations Module', code: 'OPS', status: 'Enabled', accessLevel: 'Role Based' },
        { id: 3, name: 'HR Module', code: 'HRM', status: 'Enabled', accessLevel: 'Restricted' },
        { id: 4, name: 'Marketing Module', code: 'MKT', status: 'Disabled', accessLevel: 'None' },
    ]);

    const columns = [
        {
            header: 'Module Name',
            accessor: 'name',
            render: (item) => (
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-gray-100 rounded-lg text-gray-600">
                        <Shield size={18} />
                    </div>
                    <div>
                        <div className="font-medium text-gray-900">{item.name}</div>
                        <div className="text-xs text-gray-500">{item.code}</div>
                    </div>
                </div>
            )
        },
        { header: 'Access Level', accessor: 'accessLevel' },
        {
            header: 'Status',
            accessor: 'status',
            render: (item) => (
                <span className={`flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-semibold ${item.status === 'Enabled' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                    }`}>
                    {item.status === 'Enabled' ? <Unlock size={12} /> : <Lock size={12} />}
                    {item.status}
                </span>
            )
        },
        {
            header: 'Actions',
            render: (item) => (
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
                    <Settings size={14} /> Configure
                </button>
            )
        }
    ];

    return (
        <div className="container mx-auto">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Module Access Settings</h1>
                    <p className="text-sm text-gray-500">Enable or disable system modules globally.</p>
                </div>
            </div>

            <DataTable
                title="System Modules"
                columns={columns}
                data={modules}
                searchPlaceholder="Search modules..."
                itemsPerPage={10}
            />
        </div>
    );
};

export default ModuleAccess;

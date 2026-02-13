import React, { useState } from 'react';
import { Plus, Users, Award, Clock } from 'lucide-react';
import DataTable from '../../components/common/DataTable';
import '../../styles/global.css';

const Recruitment = () => {
    const [jobs, setJobs] = useState([
        { id: 1, title: 'Senior Frontend Developer', dept: 'IT', applicants: 45, status: 'Open', posted: '2 days ago' },
        { id: 2, title: 'Marketing Specialist', dept: 'Marketing', applicants: 12, status: 'Interviewing', posted: '1 week ago' },
        { id: 3, title: 'Accountant', dept: 'Finance', applicants: 8, status: 'Closed', posted: '2 weeks ago' },
    ]);

    const columns = [
        { header: 'Job Title', accessor: 'title', render: (item) => <span className="font-semibold">{item.title}</span> },
        { header: 'Department', accessor: 'dept' },
        { header: 'Applicants', accessor: 'applicants', render: (item) => <span className="flex items-center gap-1"><Users size={14} className="text-gray-400" /> {item.applicants}</span> },
        { header: 'Posted', accessor: 'posted', render: (item) => <span className="text-gray-500 text-sm">{item.posted}</span> },
        {
            header: 'Status',
            accessor: 'status',
            render: (item) => (
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${item.status === 'Open' ? 'bg-green-100 text-green-700' :
                        item.status === 'Interviewing' ? 'bg-blue-100 text-blue-700' :
                            'bg-gray-100 text-gray-600'
                    }`}>
                    {item.status}
                </span>
            )
        },
        {
            header: 'Actions',
            render: (item) => (
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    Details
                </button>
            )
        }
    ];

    return (
        <div className="container mx-auto">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Recruitment</h1>
                    <p className="text-sm text-gray-500">Manage job postings and applications.</p>
                </div>
                <button className="btn-primary flex items-center gap-2">
                    <Plus size={18} /> Post Job
                </button>
            </div>

            <DataTable
                title="Job Openings"
                columns={columns}
                data={jobs}
                searchPlaceholder="Search jobs..."
                itemsPerPage={10}
            />
        </div>
    );
};

export default Recruitment;

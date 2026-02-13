import React, { useState, useMemo } from 'react';
import { Search, ChevronLeft, ChevronRight, Filter, X, Calendar, Edit2, Trash2, Download } from 'lucide-react';
import '../../styles/global.css';

const DataTable = ({
    columns,
    data,
    title,
    actions,
    searchPlaceholder = "Search...",
    itemsPerPage: initialItemsPerPage = 10,
    showFilters = false
}) => {

    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(initialItemsPerPage);
    const [showFilterPanel, setShowFilterPanel] = useState(false);
    const [columnFilters, setColumnFilters] = useState({});

    // Filter data based on search term and column filters
    const filteredData = data.filter(item => {
        // Search filter
        const matchesSearch = Object.values(item).some(val =>
            String(val).toLowerCase().includes(searchTerm.toLowerCase())
        );

        // Column filters
        const matchesColumnFilters = Object.entries(columnFilters).every(([key, value]) => {
            if (!value || value === 'all') return true;
            return String(item[key]).toLowerCase() === value.toLowerCase();
        });

        return matchesSearch && matchesColumnFilters;
    });

    // Pagination logic
    // Count active filters
    const activeFilterCount = useMemo(() => {
        return Object.values(columnFilters).filter(value => value !== '').length;
    }, [columnFilters]);

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

    const handlePageChange = (newPage) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage);
        }
    };

    const handleItemsPerPageChange = (e) => {
        setItemsPerPage(Number(e.target.value));
        setCurrentPage(1);
    };

    const clearFilters = () => {
        setColumnFilters({});
        setSearchTerm('');
        setCurrentPage(1);
    };

    const handleColumnFilter = (columnKey, value) => {
        setColumnFilters(prev => ({
            ...prev,
            [columnKey]: value
        }));
        setCurrentPage(1);
    };

    // Get unique values for filterable columns
    const getUniqueValues = (accessor) => {
        const values = [...new Set(data.map(item => item[accessor]))];
        return values.filter(v => v !== null && v !== undefined);
    };

    // Generate page numbers with ellipsis
    const getPageNumbers = () => {
        const pages = [];
        const maxVisible = 5;

        if (totalPages <= maxVisible) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            if (currentPage <= 3) {
                for (let i = 1; i <= 4; i++) pages.push(i);
                pages.push('...');
                pages.push(totalPages);
            } else if (currentPage >= totalPages - 2) {
                pages.push(1);
                pages.push('...');
                for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
            } else {
                pages.push(1);
                pages.push('...');
                pages.push(currentPage - 1);
                pages.push(currentPage);
                pages.push(currentPage + 1);
                pages.push('...');
                pages.push(totalPages);
            }
        }
        return pages;
    };

    const handleExport = () => {
        if (!filteredData.length) return;

        const exportColumns = columns.filter(c => c.accessor !== 'actions');
        const headers = exportColumns.map(c => c.header).join(',');
        const csvContent = filteredData.map(row => {
            return exportColumns.map(c => {
                const value = row[c.accessor];
                const stringValue = String(value ?? '');
                // Escape quotes and wrap in quotes if contains comma
                if (stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')) {
                    return `"${stringValue.replace(/"/g, '""')}"`;
                }
                return stringValue;
            }).join(',');
        }).join('\n');

        const blob = new Blob([`${headers}\n${csvContent}`], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `${title?.replace(/\s+/g, '_') || 'export'}_${new Date().toISOString().slice(0, 10)}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="table-wrapper" style={{ marginTop: '2rem' }}>
            {/* Header Section */}
            <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
                <div>
                    <h2 className="text-xl font-bold text-gray-800">{title}</h2>
                    <p className="text-sm text-gray-500 mt-1">{filteredData.length} records found</p>
                </div>
                <div className="flex gap-3 items-center flex-wrap">
                    {/* Search Bar */}
                    <div className="search-container">
                        <Search className="search-icon" size={18} />
                        <input
                            type="text"
                            placeholder={searchPlaceholder}
                            className="search-input"
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setCurrentPage(1);
                            }}
                        />
                    </div>

                    {/* Export Button */}
                    <button
                        className="p-2 px-3 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-all flex items-center gap-2"
                        onClick={handleExport}
                        title="Download CSV"
                    >
                        <Download size={18} />
                        <span className="text-sm font-medium hide-mobile">Export</span>
                    </button>

                    {/* Filter Toggle Button */}
                    {showFilters && (
                        <button
                            className={`p-2 px-3 border rounded-lg transition-all flex items-center gap-2 ${showFilterPanel
                                ? 'bg-blue-50 border-blue-300 text-blue-700'
                                : 'border-gray-200 hover:bg-gray-50 text-gray-600'
                                }`}
                            onClick={() => setShowFilterPanel(!showFilterPanel)}
                        >
                            <Filter size={18} />
                            <span className="text-sm font-medium hide-mobile">Filters</span>
                            {activeFilterCount > 0 && (
                                <span className="bg-blue-600 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                                    {activeFilterCount}
                                </span>
                            )}
                        </button>
                    )}

                    {/* Additional Actions */}
                    {actions}
                </div>
            </div>

            {/* Filter Panel */}
            {showFilters && showFilterPanel && (
                <div className="filter-controls">
                    {columns
                        .filter(col => col.filterable)
                        .map((col, index) => (
                            <div key={index} className="filter-group">
                                <label className="filter-label">{col.header}</label>
                                <select
                                    className="filter-select"
                                    value={columnFilters[col.accessor] || 'all'}
                                    onChange={(e) => handleColumnFilter(col.accessor, e.target.value)}
                                >
                                    <option value="all">All</option>
                                    {getUniqueValues(col.accessor).map((value, i) => (
                                        <option key={i} value={value}>
                                            {value}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        ))}

                    {Object.keys(columnFilters).length > 0 && (
                        <button className="filter-clear-btn" onClick={clearFilters}>
                            <X size={16} style={{ display: 'inline', marginRight: '0.25rem' }} />
                            Clear Filters
                        </button>
                    )}
                </div>
            )}

            {/* Table */}
            <div className="table-container">
                <table className="data-table">
                    <thead>
                        <tr>
                            {columns.map((col, index) => (
                                <th
                                    key={index}
                                    style={{ width: col.width }}
                                >
                                    {col.header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {currentItems.length > 0 ? (
                            currentItems.map((item, index) => (
                                <tr key={index}>
                                    {columns.map((col, colIndex) => {
                                        if (col.accessor === 'actions') {
                                            return (
                                                <td key={colIndex} data-label={col.header} style={{ textAlign: 'center' }}>
                                                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                                                        <button
                                                            onClick={() => col.onEdit && col.onEdit(item)}
                                                            style={{
                                                                padding: '0.5rem',
                                                                background: '#3b82f6',
                                                                color: 'white',
                                                                borderRadius: '6px',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                border: 'none',
                                                                cursor: 'pointer',
                                                                transition: 'background 0.2s'
                                                            }}
                                                            onMouseEnter={(e) => e.target.style.background = '#2563eb'}
                                                            onMouseLeave={(e) => e.target.style.background = '#3b82f6'}
                                                            title="Edit"
                                                        >
                                                            <Edit2 size={16} />
                                                        </button>
                                                        <button
                                                            onClick={() => col.onDelete && col.onDelete(item)}
                                                            style={{
                                                                padding: '0.5rem',
                                                                background: '#ef4444',
                                                                color: 'white',
                                                                borderRadius: '6px',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                border: 'none',
                                                                cursor: 'pointer',
                                                                transition: 'background 0.2s'
                                                            }}
                                                            onMouseEnter={(e) => e.target.style.background = '#dc2626'}
                                                            onMouseLeave={(e) => e.target.style.background = '#ef4444'}
                                                            title="Delete"
                                                        >
                                                            <Trash2 size={16} />
                                                        </button>
                                                    </div>
                                                </td>
                                            );
                                        }
                                        return (
                                            <td key={colIndex} data-label={col.header}>
                                                {col.render ? col.render(item) : item[col.accessor]}
                                            </td>
                                        );
                                    })}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={columns.length}>
                                    <div className="table-empty-state">
                                        <Search size={48} />
                                        <h3>No results found</h3>
                                        <p>Try adjusting your search or filters</p>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {filteredData.length > 0 && (
                <div className="pagination-container">
                    <div className="pagination-info">
                        Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredData.length)} of {filteredData.length} entries
                    </div>

                    <div className="items-per-page">
                        <span>Show</span>
                        <select value={itemsPerPage} onChange={handleItemsPerPageChange}>
                            <option value={5}>5</option>
                            <option value={10}>10</option>
                            <option value={25}>25</option>
                            <option value={50}>50</option>
                        </select>
                        <span>per page</span>
                    </div>

                    <div className="pagination-controls">
                        <button
                            className="pagination-btn"
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                        >
                            <ChevronLeft size={16} />
                        </button>

                        {getPageNumbers().map((page, index) => (
                            page === '...' ? (
                                <span key={index} style={{ padding: '0 0.5rem', color: 'var(--text-muted)' }}>...</span>
                            ) : (
                                <button
                                    key={index}
                                    className={`pagination-btn ${currentPage === page ? 'active' : ''}`}
                                    onClick={() => handlePageChange(page)}
                                >
                                    {page}
                                </button>
                            )
                        ))}

                        <button
                            className="pagination-btn"
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages}
                        >
                            <ChevronRight size={16} />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );


};

export default DataTable;

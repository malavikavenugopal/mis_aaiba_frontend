import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
    X,
    LayoutDashboard,
    Users,
    Settings,
    LogOut,
    Shield,
    DollarSign,
    Briefcase,
    Truck,
    Megaphone,
    ChevronDown,
    ChevronRight,
    FileText,
    PieChart,
    ShoppingCart,
    Package,
    UserPlus,
    Calendar
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import styles from './Sidebar.module.css';

const Sidebar = ({ isOpen, onClose }) => {
    const { logout, user } = useAuth();
    const location = useLocation();

    // Auto-expand the menu matching the current URL on load / route change
    const getInitialOpenMenus = () => {
        const path = location.pathname;
        const open = {};
        if (path.startsWith('/admin')) open['Admin'] = true;
        if (path.startsWith('/finance')) open['Finance'] = true;
        if (path.startsWith('/operations')) open['Operations'] = true;
        if (path.startsWith('/hr')) open['HR'] = true;
        if (path.startsWith('/marketing')) open['Marketing'] = true;
        return open;
    };

    const [openMenus, setOpenMenus] = useState(getInitialOpenMenus);

    // Re-expand when route changes (e.g. navigating from header links)
    React.useEffect(() => {
        setOpenMenus(prev => {
            const updated = { ...prev };
            const path = location.pathname;
            if (path.startsWith('/admin')) updated['Admin'] = true;
            if (path.startsWith('/finance')) updated['Finance'] = true;
            if (path.startsWith('/operations')) updated['Operations'] = true;
            if (path.startsWith('/hr')) updated['HR'] = true;
            if (path.startsWith('/marketing')) updated['Marketing'] = true;
            return updated;
        });
    }, [location.pathname]);

    const toggleMenu = (menu) => {
        setOpenMenus(prev => ({ ...prev, [menu]: !prev[menu] }));
    };

    const handleLinkClick = () => {
        if (window.innerWidth <= 768 && onClose) {
            onClose();
        }
    };

    const menuItems = [
        {
            title: 'Admin',
            icon: Shield,
            path: '/admin',
            module: 'admin',
            submenu: [
                { title: 'Dashboard', path: '/admin' },
                { title: 'User Management', path: '/admin/users' },
                { title: 'Role Management', path: '/admin/roles' },
                { title: 'Module Access', path: '/admin/modules' },
                { title: 'Company Settings', path: '/admin/settings' },
            ]
        },
        {
            title: 'Finance',
            icon: DollarSign,
            path: '/finance',
            module: 'finance',
            submenu: [
                { title: 'Dashboard', path: '/finance' },
                { title: 'Chart of Accounts', path: '/finance/coa' },
                { title: 'Journal Entry', path: '/finance/journal' },
                { title: 'Accounts Payable', path: '/finance/ap' },
                { title: 'Accounts Receivable', path: '/finance/ar' },
                { title: 'Cash & Bank', path: '/finance/cash' },
                { title: 'Fixed Assets', path: '/finance/assets' },
            ]
        },
        {
            title: 'Operations',
            icon: Truck,
            path: '/operations',
            module: 'operations',
            submenu: [
                { title: 'Dashboard', path: '/operations' },
                { title: 'Inventory', path: '/operations/inventory' },
                { title: 'Procurement', path: '/operations/procurement' },
                { title: 'Production', path: '/operations/production' },
                { title: 'Orders', path: '/operations/orders' },
            ]
        },
        {
            title: 'HR',
            icon: Users,
            path: '/hr',
            module: 'hr',
            submenu: [
                { title: 'Dashboard', path: '/hr' },
                { title: 'Employees', path: '/hr/employees' },
                { title: 'Recruitment', path: '/hr/recruitment' },
                { title: 'Attendance', path: '/hr/attendance' },
                { title: 'Payroll', path: '/hr/payroll' },
                { title: 'Performance', path: '/hr/performance' },
            ]
        },
        {
            title: 'Marketing',
            icon: Megaphone,
            path: '/marketing',
            module: 'marketing',
            submenu: [
                { title: 'Dashboard', path: '/marketing' },
                { title: 'Leads', path: '/marketing/leads' },
                { title: 'CRM', path: '/marketing/crm' },
                { title: 'Campaigns', path: '/marketing/campaigns' },
                { title: 'Sales Tracking', path: '/marketing/sales' },
            ]
        },
    ];

    // Filter menu items based on user permissions
    const filteredMenuItems = menuItems.filter(item => {
        if (!user) return false;
        if (user.role === 'Super Admin') return true;
        return user.permissions?.includes(item.module);
    });

    return (
        <>
            <div
                className={`${styles.overlay} ${isOpen ? styles.overlayVisible : ''}`}
                onClick={onClose}
            ></div>
            <aside className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}>
                <div className={styles.logo}>
                    <h2>MIS System</h2>
                    <button className={styles.closeBtn} onClick={onClose}>
                        <X size={24} />
                    </button>
                </div>

                <div className={styles.userInfo}>
                    <div className={styles.avatar}>
                        {user?.name?.charAt(0) || 'U'}
                    </div>
                    <div>
                        <p className={styles.userName}>{user?.name || 'User'}</p>
                        <p className={styles.userRole}>{user?.role || 'Admin'}</p>
                    </div>
                </div>

                <nav className={styles.nav}>
                    {filteredMenuItems.map((item, index) => (
                        <div key={index}>
                            <div
                                className={`${styles.navItem} ${location.pathname.startsWith(item.path) ? styles.active : ''}`}
                                onClick={() => toggleMenu(item.title)}
                                style={{ cursor: 'pointer', display: 'flex', justifyContent: 'space-between' }}
                            >
                                <div className="flex items-center gap-sm">
                                    <item.icon size={20} />
                                    <span>{item.title}</span>
                                </div>
                                {item.submenu && (
                                    openMenus[item.title] ? <ChevronDown size={16} /> : <ChevronRight size={16} />
                                )}
                            </div>
                            {item.submenu && openMenus[item.title] && (
                                <div className={styles.submenu} style={{ paddingLeft: '2.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
                                    {item.submenu.map((sub, subIndex) => (
                                        <NavLink
                                            key={subIndex}
                                            to={sub.path}
                                            className={({ isActive }) => `${styles.subLink} ${isActive ? styles.activeSub : ''}`}
                                            style={{ textDecoration: 'none', color: 'var(--text-secondary)', fontSize: '0.9rem' }}
                                            onClick={handleLinkClick}
                                        >
                                            {sub.title}
                                        </NavLink>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </nav>

                <div className={styles.footer}>
                    <button onClick={logout} className={styles.logoutBtn}>
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;

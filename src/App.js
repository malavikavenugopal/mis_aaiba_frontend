import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './components/common/Toast';
import Layout from './components/layout/Layout';
import Login from './pages/auth/Login';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';
import AdminDashboard from './pages/admin/AdminDashboard';
import UserManagement from './pages/admin/UserManagement';
import RoleManagement from './pages/admin/RoleManagement';
import CompanySettings from './pages/admin/CompanySettings';
import ModuleAccess from './pages/admin/ModuleAccess';
import FinanceDashboard from './pages/finance/FinanceDashboard';
import ChartOfAccounts from './pages/finance/ChartOfAccounts';
import JournalEntry from './pages/finance/JournalEntry';
import AccountsPayable from './pages/finance/AccountsPayable';
import AccountsReceivable from './pages/finance/AccountsReceivable';
import CashBank from './pages/finance/CashBank';
import FixedAssets from './pages/finance/FixedAssets';
import OperationsDashboard from './pages/operations/OperationsDashboard';
import Inventory from './pages/operations/Inventory';
import Procurement from './pages/operations/Procurement';
import Production from './pages/operations/Production';
import OrderManagement from './pages/operations/OrderManagement';
import HRDashboard from './pages/hr/HRDashboard';
import EmployeeManagement from './pages/hr/EmployeeManagement';
import Recruitment from './pages/hr/Recruitment';
import AttendanceLeave from './pages/hr/AttendanceLeave';
import Payroll from './pages/hr/Payroll';
import Performance from './pages/hr/Performance';
import MarketingDashboard from './pages/marketing/MarketingDashboard';
import LeadManagement from './pages/marketing/LeadManagement';
import CRM from './pages/marketing/CRM';
import CampaignManagement from './pages/marketing/CampaignManagement';
import SalesTracking from './pages/marketing/SalesTracking';
import AIChat from './pages/admin/AIChat';
import './styles/global.css';

const ProtectedRoute = () => {
  const { user, loading } = useAuth();
  if (loading) {
    return null;
  }
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
};

function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />

            <Route element={<ProtectedRoute />}>
              <Route path="/" element={<Layout />}>
                <Route index element={<Navigate to="/admin" replace />} />
                <Route path="admin" element={<AdminDashboard />} />
                <Route path="admin/users" element={<UserManagement />} />
                <Route path="admin/roles" element={<RoleManagement />} />
                <Route path="admin/settings" element={<CompanySettings />} />
                <Route path="admin/modules" element={<ModuleAccess />} />
                <Route path="finance" element={<FinanceDashboard />} />
                <Route path="finance/coa" element={<ChartOfAccounts />} />
                <Route path="finance/journal" element={<JournalEntry />} />
                <Route path="finance/ap" element={<AccountsPayable />} />
                <Route path="finance/ar" element={<AccountsReceivable />} />
                <Route path="finance/cash" element={<CashBank />} />
                <Route path="finance/assets" element={<FixedAssets />} />
                <Route path="operations" element={<OperationsDashboard />} />
                <Route path="operations/inventory" element={<Inventory />} />
                <Route path="operations/procurement" element={<Procurement />} />
                <Route path="operations/production" element={<Production />} />
                <Route path="operations/orders" element={<OrderManagement />} />
                <Route path="hr" element={<HRDashboard />} />
                <Route path="hr/employees" element={<EmployeeManagement />} />
                <Route path="hr/recruitment" element={<Recruitment />} />
                <Route path="hr/attendance" element={<AttendanceLeave />} />
                <Route path="hr/payroll" element={<Payroll />} />
                <Route path="hr/performance" element={<Performance />} />
                <Route path="marketing" element={<MarketingDashboard />} />
                <Route path="marketing/leads" element={<LeadManagement />} />
                <Route path="marketing/crm" element={<CRM />} />
                <Route path="marketing/campaigns" element={<CampaignManagement />} />
                <Route path="marketing/sales" element={<SalesTracking />} />
                <Route path="ai-chat" element={<AIChat />} />
              </Route>
            </Route>
          </Routes>
        </Router>
      </AuthProvider>
    </ToastProvider >
  );
}

export default App;

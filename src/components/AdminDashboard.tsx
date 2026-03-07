import React, { useState, useEffect } from 'react';
import { 
  Users, 
  FileText, 
  CheckCircle, 
  XCircle, 
  Clock, 
  TrendingUp, 
  Search, 
  Bell, 
  LogOut,
  LayoutDashboard,
  Settings,
  BarChart3,
  ShieldCheck,
  Trash2,
  Mail,
  Calendar,
  UserCog,
  Edit2,
  UserCheck,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getAllLoans, updateLoanStatus, deleteLoan, getAllUsers, deleteUser, updateUserDetails } from '../services/firestoreService';

interface AdminDashboardProps {
  user: any;
  onLogout: () => void;
  processingFee: number;
  setProcessingFee: (fee: number) => void;
  platformConfig: {
    allowEmailLogin: boolean;
    allowPhoneLogin: boolean;
    minMonthlyIncome: number;
    maxEmiRatio: number;
  };
  setPlatformConfig: (config: any) => void;
}

const SidebarItem = ({ icon: Icon, label, active, onClick }: any) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all font-bold group ${
      active 
        ? 'bg-infincred-dark text-white shadow-xl shadow-black/10 scale-[1.02]' 
        : 'text-gray-500 hover:bg-gray-50 hover:text-infincred-dark'
    }`}
  >
    <Icon className={`w-5 h-5 transition-transform duration-300 ${active ? 'scale-110' : 'group-hover:scale-110'}`} />
    <span className="text-sm">{label}</span>
  </button>
);

const AdminStatCard = ({ label, value, trend, icon: Icon, color, gradient }: any) => (
  <div className="bg-white p-6 rounded-3xl border border-white shadow-xl shadow-gray-200/50 relative overflow-hidden group hover:-translate-y-1 transition-all">
    <div className={`absolute top-0 right-0 w-32 h-32 ${gradient} opacity-10 rounded-full -mr-10 -mt-10 transition-all group-hover:scale-110`}></div>
    <div className="flex justify-between items-start mb-4 relative z-10">
      <div className={`p-4 rounded-2xl ${color} shadow-sm`}>
        <Icon className="w-6 h-6" />
      </div>
      {trend && (
        <span className={`text-xs font-black px-3 py-1 rounded-full ${trend.includes('+') ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'}`}>
          {trend}
        </span>
      )}
    </div>
    <p className="text-gray-500 text-sm font-bold mb-1 relative z-10">{label}</p>
    <p className="text-3xl font-black text-gray-900 relative z-10">{value}</p>
  </div>
);

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  user, 
  onLogout, 
  processingFee, 
  setProcessingFee,
  platformConfig,
  setPlatformConfig
}) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [tempFee, setTempFee] = useState(processingFee.toString());
  const [tempConfig, setTempConfig] = useState({
    minMonthlyIncome: platformConfig.minMonthlyIncome.toString(),
    maxEmiRatio: platformConfig.maxEmiRatio.toString(),
  });

  const [allApplications, setAllApplications] = useState<any[]>([]);
  const [allUsers, setAllUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [editingUser, setEditingUser] = useState<any>(null);
  const [editForm, setEditForm] = useState({ name: '', role: '' });
  const [userToDelete, setUserToDelete] = useState<any>(null);
  const [loanToDelete, setLoanToDelete] = useState<any>(null);
  const [userSearch, setUserSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  useEffect(() => {
    const unsubLoans = getAllLoans((loans) => {
      setAllApplications(loans);
      setLoading(false);
    });
    const unsubUsers = getAllUsers((users) => {
      setAllUsers(users);
    });
    return () => {
      unsubLoans();
      unsubUsers();
    };
  }, []);

  const handleStatusUpdate = async (loanId: string, status: string) => {
    try {
      await updateLoanStatus(loanId, status);
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const handleDeleteLoan = async (loanId: string) => {
    const loan = allApplications.find(l => l.id === loanId);
    if (loan) setLoanToDelete(loan);
  };

  const stats = {
    totalDisbursed: allApplications
      .filter(app => app.status === 'Approved' || app.status === 'Completed')
      .reduce((sum, app) => sum + parseInt(app.amount.replace(/[^0-9]/g, '') || '0'), 0),
    activeApps: allApplications.length,
    totalCustomers: allUsers.length,
    pendingApps: allApplications.filter(app => app.status === 'Pending').length
  };

  return (
    <div className="flex min-h-screen bg-[#F8F9FA] font-sans">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-gray-100 hidden lg:flex flex-col sticky top-0 h-screen p-8">
        <div className="flex items-center gap-3 group cursor-pointer mb-12">
          <div className="w-10 h-10 bg-infincred-dark rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
            <span className="text-white font-black text-xl">If</span>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black text-infincred-dark tracking-tighter leading-none">InfinCred</span>
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mt-1">Admin Panel</span>
          </div>
        </div>
        
        <nav className="flex-grow space-y-2">
          <SidebarItem 
            icon={LayoutDashboard} 
            label="Overview" 
            active={activeTab === 'overview'} 
            onClick={() => setActiveTab('overview')}
          />
          <SidebarItem 
            icon={FileText} 
            label="Applications" 
            active={activeTab === 'applications'} 
            onClick={() => setActiveTab('applications')}
          />
          <SidebarItem 
            icon={Users} 
            label="Customers" 
            active={activeTab === 'customers'} 
            onClick={() => setActiveTab('customers')}
          />
          <SidebarItem 
            icon={UserCog} 
            label="User Management" 
            active={activeTab === 'users'} 
            onClick={() => setActiveTab('users')}
          />
          <SidebarItem 
            icon={BarChart3} 
            label="Analytics" 
            active={activeTab === 'analytics'} 
            onClick={() => setActiveTab('analytics')}
          />
          <SidebarItem 
            icon={Settings} 
            label="Platform Settings" 
            active={activeTab === 'settings'} 
            onClick={() => setActiveTab('settings')}
          />
        </nav>

        <div className="mt-auto pt-6 border-t border-gray-100">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all font-bold group"
          >
            <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-10 max-w-7xl mx-auto w-full overflow-y-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-black text-infincred-dark tracking-tight mb-2">
              Admin <span className="vibrant-text italic">Dashboard.</span>
            </h1>
            <p className="text-gray-500 font-medium">Manage applications, users, and platform settings.</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center bg-white border border-gray-200 rounded-2xl px-4 py-2.5 focus-within:ring-2 focus-within:ring-infincred-blue/20 transition-all">
              <Search className="w-5 h-5 text-gray-400 mr-2" />
              <input 
                type="text" 
                placeholder="Search anything..." 
                className="bg-transparent border-none focus:outline-none text-sm font-medium w-48"
              />
            </div>
            <button 
              onClick={() => alert('No new notifications')}
              className="p-3 bg-white border border-gray-200 rounded-2xl text-gray-500 hover:text-infincred-dark relative transition-all hover:shadow-md"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="w-12 h-12 bg-infincred-dark rounded-2xl flex items-center justify-center text-white font-black shadow-lg shadow-black/10">
              {user.name[0]}
            </div>
          </div>
        </header>

        {activeTab === 'overview' ? (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              <AdminStatCard 
                label="Total Disbursed" 
                value={`₹${(stats.totalDisbursed / 10000000).toFixed(2)} Cr`} 
                trend="+18.2%" 
                icon={TrendingUp} 
                color="bg-blue-50 text-blue-600" 
                gradient="bg-blue-600"
              />
              <AdminStatCard 
                label="Active Applications" 
                value={stats.activeApps.toLocaleString()} 
                trend="+5.4%" 
                icon={FileText} 
                color="bg-purple-50 text-purple-600" 
                gradient="bg-purple-600"
              />
              <AdminStatCard 
                label="Total Customers" 
                value={allUsers.filter(u => u.role === 'user').length.toLocaleString()} 
                trend="+12.1%" 
                icon={Users} 
                color="bg-green-50 text-green-600" 
                gradient="bg-green-600"
              />
              <AdminStatCard 
                label="Total Users" 
                value={allUsers.length.toLocaleString()} 
                trend="+8.5%" 
                icon={UserCog} 
                color="bg-orange-50 text-orange-600" 
                gradient="bg-orange-600"
              />
            </div>

            {/* Recent Applications */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h3 className="font-bold text-gray-900">Recent Applications</h3>
                <button 
                  onClick={() => setActiveTab('applications')}
                  className="text-infincred-blue text-sm font-bold hover:underline"
                >
                  View All
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                      <th className="px-6 py-4 font-bold">ID</th>
                      <th className="px-6 py-4 font-bold">Customer</th>
                      <th className="px-6 py-4 font-bold">Loan Type</th>
                      <th className="px-6 py-4 font-bold">Purpose</th>
                      <th className="px-6 py-4 font-bold">Amount</th>
                      <th className="px-6 py-4 font-bold">Status</th>
                      <th className="px-6 py-4 font-bold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {allApplications.slice(0, 5).map((app) => (
                      <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 font-semibold text-gray-900">{app.id.slice(-6)}</td>
                        <td className="px-6 py-4 text-gray-600">{app.userName || 'Unknown'}</td>
                        <td className="px-6 py-4 text-gray-600">{app.type}</td>
                        <td className="px-6 py-4 text-gray-500 text-sm truncate max-w-[150px]" title={app.purpose}>{app.purpose}</td>
                        <td className="px-6 py-4 font-bold text-gray-900">₹{parseInt(app.amount).toLocaleString()}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            app.status === 'Approved' ? 'bg-green-50 text-green-600' : 
                            app.status === 'Pending' ? 'bg-orange-50 text-orange-600' : 
                            app.status === 'Rejected' ? 'bg-red-50 text-red-600' :
                            'bg-blue-50 text-blue-600'
                          }`}>
                            {app.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            <button 
                              onClick={() => handleStatusUpdate(app.id, 'Approved')}
                              className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="Approve"
                            >
                              <CheckCircle className="w-5 h-5" />
                            </button>
                            <button 
                              onClick={() => handleStatusUpdate(app.id, 'Rejected')}
                              className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Reject"
                            >
                              <XCircle className="w-5 h-5" />
                            </button>
                            <button 
                              onClick={() => handleDeleteLoan(app.id)}
                              className="p-1.5 text-gray-400 hover:bg-gray-50 rounded-lg transition-colors" title="Delete"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        ) : activeTab === 'applications' ? (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h3 className="font-bold text-gray-900">All Applications</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                    <th className="px-6 py-4 font-bold">ID</th>
                    <th className="px-6 py-4 font-bold">Customer</th>
                    <th className="px-6 py-4 font-bold">Loan Type</th>
                    <th className="px-6 py-4 font-bold">Purpose</th>
                    <th className="px-6 py-4 font-bold">Amount</th>
                    <th className="px-6 py-4 font-bold">Status</th>
                    <th className="px-6 py-4 font-bold">Date</th>
                    <th className="px-6 py-4 font-bold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {allApplications.map((app) => (
                    <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-semibold text-gray-900">{app.id.slice(-6)}</td>
                      <td className="px-6 py-4 text-gray-600">{app.userName || 'Unknown'}</td>
                      <td className="px-6 py-4 text-gray-600">{app.type}</td>
                      <td className="px-6 py-4 text-gray-500 text-sm truncate max-w-[200px]" title={app.purpose}>{app.purpose}</td>
                      <td className="px-6 py-4 font-bold text-gray-900">₹{parseInt(app.amount).toLocaleString()}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          app.status === 'Approved' ? 'bg-green-50 text-green-600' : 
                          app.status === 'Pending' ? 'bg-orange-50 text-orange-600' : 
                          app.status === 'Rejected' ? 'bg-red-50 text-red-600' :
                          'bg-blue-50 text-blue-600'
                        }`}>
                          {app.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-500 text-sm">{app.date}</td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button 
                            onClick={() => handleStatusUpdate(app.id, 'Approved')}
                            className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="Approve"
                          >
                            <CheckCircle className="w-5 h-5" />
                          </button>
                          <button 
                            onClick={() => handleStatusUpdate(app.id, 'Rejected')}
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Reject"
                          >
                            <XCircle className="w-5 h-5" />
                          </button>
                          <button 
                            onClick={() => handleDeleteLoan(app.id)}
                            className="p-1.5 text-gray-400 hover:bg-gray-50 rounded-lg transition-colors" title="Delete"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : activeTab === 'customers' ? (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h3 className="font-bold text-gray-900">All Customers</h3>
                <p className="text-xs text-gray-500 font-medium">Manage your registered loan customers.</p>
              </div>
              <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search customers..." 
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-infincred-blue/20 w-full text-sm"
                />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 text-gray-500 text-[10px] uppercase tracking-widest">
                    <th className="px-6 py-4 font-black">Customer</th>
                    <th className="px-6 py-4 font-black">Contact Info</th>
                    <th className="px-6 py-4 font-black">Joined</th>
                    <th className="px-6 py-4 font-black">Last Login</th>
                    <th className="px-6 py-4 font-black">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {allUsers
                    .filter(u => u.role === 'user')
                    .filter(u => 
                      u.name.toLowerCase().includes(userSearch.toLowerCase()) || 
                      u.email.toLowerCase().includes(userSearch.toLowerCase())
                    )
                    .map((u) => (
                    <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <button 
                          onClick={() => setSelectedUser(u)}
                          className="flex items-center gap-3 group text-left"
                        >
                          <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-infincred-blue font-bold text-sm group-hover:bg-infincred-blue group-hover:text-white transition-colors">
                            {u.name[0]}
                          </div>
                          <div>
                            <span className="font-bold text-gray-900 group-hover:text-infincred-blue transition-colors block">{u.name}</span>
                            <span className="text-[10px] text-gray-400 font-mono">{u.id.slice(0, 8)}...</span>
                          </div>
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Mail className="w-3 h-3 text-gray-400" />
                            {u.email}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Calendar className="w-3 h-3 text-gray-400" />
                          {u.createdAt?.toDate ? u.createdAt.toDate().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : 'N/A'}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-sm text-gray-600 font-medium">
                            {u.lastLogin?.toDate ? u.lastLogin.toDate().toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }) : 'N/A'}
                          </span>
                          <span className="text-[10px] text-gray-400">
                            {u.lastLogin?.toDate ? u.lastLogin.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button 
                            onClick={() => setSelectedUser(u)}
                            className="p-2 text-gray-400 hover:text-infincred-blue hover:bg-blue-50 rounded-lg transition-colors"
                            title="View Details"
                          >
                            <FileText className="w-5 h-5" />
                          </button>
                          <button 
                            onClick={() => setUserToDelete(u)}
                            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete User"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : activeTab === 'users' ? (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h3 className="font-bold text-gray-900">User Management</h3>
                <p className="text-xs text-gray-500 font-medium">Manage platform administrators and staff.</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                <select 
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none text-sm font-bold"
                >
                  <option value="all">All Roles</option>
                  <option value="admin">Admins</option>
                  <option value="user">Standard Users</option>
                </select>
                <div className="relative flex-grow">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input 
                    type="text" 
                    placeholder="Search by name or email..." 
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-infincred-blue/20 w-full text-sm"
                  />
                </div>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 text-gray-500 text-[10px] uppercase tracking-widest">
                    <th className="px-6 py-4 font-black">User</th>
                    <th className="px-6 py-4 font-black">Role</th>
                    <th className="px-6 py-4 font-black">Access Status</th>
                    <th className="px-6 py-4 font-black">Last Activity</th>
                    <th className="px-6 py-4 font-black">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {allUsers
                    .filter(u => roleFilter === 'all' || u.role === roleFilter)
                    .filter(u => 
                      u.name.toLowerCase().includes(userSearch.toLowerCase()) || 
                      u.email.toLowerCase().includes(userSearch.toLowerCase())
                    )
                    .map((u) => (
                    <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${u.role === 'admin' ? 'bg-purple-50 text-purple-600' : 'bg-blue-50 text-infincred-blue'}`}>
                            {u.name[0]}
                          </div>
                          <div>
                            <p className="font-bold text-gray-900">{u.name}</p>
                            <p className="text-[10px] text-gray-400 font-mono">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-md text-[10px] font-black uppercase tracking-widest ${u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-700'}`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${u.lastLogin ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                          <span className="text-xs font-bold text-gray-500">{u.lastLogin ? 'Active' : 'Never Logged In'}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-xs text-gray-500 font-medium">
                          {u.lastLogin?.toDate ? u.lastLogin.toDate().toLocaleDateString() : 'N/A'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button 
                            onClick={() => {
                              setEditingUser(u);
                              setEditForm({ name: u.name, role: u.role });
                            }}
                            className="p-2 text-gray-400 hover:text-infincred-blue hover:bg-blue-50 rounded-xl transition-all"
                            title="Edit User"
                          >
                            <Edit2 className="w-5 h-5" />
                          </button>
                          <button 
                            onClick={() => setUserToDelete(u)}
                            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                            title="Delete User"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : activeTab === 'settings' ? (
          <div className="max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] border border-white shadow-2xl overflow-hidden">
              <div className="p-8 border-b border-gray-100 bg-gray-50/50">
                <h3 className="text-2xl font-black text-gray-900 tracking-tight">Financial Settings</h3>
                <p className="text-gray-500 font-medium">Configure fees and eligibility rules.</p>
              </div>
              <div className="p-8 space-y-8">
                <div>
                  <label className="block text-sm font-black text-gray-700 mb-3">Loan Processing Fee (₹)</label>
                  <div className="flex gap-4">
                    <input 
                      type="number" 
                      value={tempFee}
                      onChange={(e) => setTempFee(e.target.value)}
                      className="flex-grow px-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-4 focus:ring-infincred-blue/10 transition-all font-bold"
                    />
                    <button 
                      onClick={() => {
                        const fee = parseInt(tempFee);
                        if (!isNaN(fee)) setProcessingFee(fee);
                      }}
                      className="btn-primary px-8"
                    >
                      Update
                    </button>
                  </div>
                </div>

                <div className="pt-8 border-t border-gray-100">
                  <h4 className="text-lg font-black text-gray-900 mb-6">Eligibility Rules</h4>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Min Monthly Income (₹)</label>
                      <input 
                        type="number" 
                        value={tempConfig.minMonthlyIncome}
                        onChange={(e) => setTempConfig({...tempConfig, minMonthlyIncome: e.target.value})}
                        className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-4 focus:ring-infincred-blue/10 transition-all font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Max EMI to Income Ratio</label>
                      <input 
                        type="number" 
                        step="0.1"
                        value={tempConfig.maxEmiRatio}
                        onChange={(e) => setTempConfig({...tempConfig, maxEmiRatio: e.target.value})}
                        className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-4 focus:ring-infincred-blue/10 transition-all font-bold"
                      />
                    </div>
                    <button 
                      onClick={() => {
                        setPlatformConfig({
                          ...platformConfig,
                          minMonthlyIncome: parseInt(tempConfig.minMonthlyIncome),
                          maxEmiRatio: parseFloat(tempConfig.maxEmiRatio)
                        });
                        alert('Eligibility rules updated!');
                      }}
                      className="w-full btn-secondary py-4 shadow-sm"
                    >
                      Save Eligibility Rules
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] border border-white shadow-2xl overflow-hidden">
              <div className="p-8 border-b border-gray-100 bg-gray-50/50">
                <h3 className="text-2xl font-black text-gray-900 tracking-tight">Authentication Settings</h3>
                <p className="text-gray-500 font-medium">Manage how customers access the platform.</p>
              </div>
              <div className="p-8 space-y-6">
                <div className="flex items-center justify-between p-6 bg-blue-50/50 rounded-3xl border border-blue-100">
                  <div>
                    <p className="font-black text-gray-900">Email Login</p>
                    <p className="text-xs text-gray-500 font-medium">Allow customers to login with email</p>
                  </div>
                  <button 
                    onClick={() => setPlatformConfig({...platformConfig, allowEmailLogin: !platformConfig.allowEmailLogin})}
                    className={`w-14 h-7 rounded-full relative transition-all ${platformConfig.allowEmailLogin ? 'vibrant-gradient' : 'bg-gray-300'}`}
                  >
                    <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${platformConfig.allowEmailLogin ? 'left-8' : 'left-1'}`}></div>
                  </button>
                </div>
                <div className="flex items-center justify-between p-6 bg-purple-50/50 rounded-3xl border border-purple-100">
                  <div>
                    <p className="font-black text-gray-900">Phone Login</p>
                    <p className="text-xs text-gray-500 font-medium">Allow customers to login with phone</p>
                  </div>
                  <button 
                    onClick={() => setPlatformConfig({...platformConfig, allowPhoneLogin: !platformConfig.allowPhoneLogin})}
                    className={`w-14 h-7 rounded-full relative transition-all ${platformConfig.allowPhoneLogin ? 'vibrant-gradient' : 'bg-gray-300'}`}
                  >
                    <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${platformConfig.allowPhoneLogin ? 'left-8' : 'left-1'}`}></div>
                  </button>
                </div>

                <div className="pt-6 border-t border-gray-100">
                  <h4 className="font-bold text-gray-900 mb-4">Security Policies</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl opacity-50">
                      <div>
                        <p className="font-bold text-sm text-gray-900">Two-Factor Auth</p>
                        <p className="text-xs text-gray-500">Require OTP for all logins</p>
                      </div>
                      <div className="w-12 h-6 bg-gray-200 rounded-full relative">
                        <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm">
            <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center text-infincred-blue mb-6">
              <ShieldCheck className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Management</h3>
            <p className="text-gray-500 max-w-md text-center">
              This section is currently under development. You will be able to manage {activeTab} here soon.
            </p>
          </div>
        )}
      </main>

      {/* User Detail Modal */}
      <AnimatePresence>
        {selectedUser && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedUser(null)}
              className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"
            ></motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-4xl rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Modal Header */}
              <div className="p-8 border-b border-gray-100 flex justify-between items-start bg-gray-50/50">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 bg-infincred-blue rounded-3xl flex items-center justify-center text-white text-3xl font-black shadow-xl shadow-blue-200">
                    {selectedUser.name[0]}
                  </div>
                  <div>
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight">{selectedUser.name}</h2>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="flex items-center gap-1.5 text-gray-500 font-bold text-sm">
                        <Mail className="w-4 h-4" /> {selectedUser.email}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${selectedUser.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                        {selectedUser.role}
                      </span>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedUser(null)}
                  className="p-2 hover:bg-white rounded-xl transition-colors text-gray-400 hover:text-gray-900"
                >
                  <XCircle className="w-8 h-8" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-8 overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
                  <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Customer ID</p>
                    <p className="font-bold text-gray-900 font-mono">{selectedUser.id}</p>
                  </div>
                  <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Joined Date</p>
                    <p className="font-bold text-gray-900">
                      {selectedUser.createdAt?.toDate ? selectedUser.createdAt.toDate().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' }) : 'N/A'}
                    </p>
                  </div>
                  <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Last Login</p>
                    <p className="font-bold text-gray-900">
                      {selectedUser.lastLogin?.toDate ? selectedUser.lastLogin.toDate().toLocaleString() : 'N/A'}
                    </p>
                  </div>
                </div>

                <h3 className="text-xl font-black text-gray-900 mb-6 flex items-center gap-3">
                  <FileText className="w-6 h-6 text-infincred-blue" />
                  Application History
                </h3>

                <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                        <th className="px-6 py-4 font-bold">ID</th>
                        <th className="px-6 py-4 font-bold">Type</th>
                        <th className="px-6 py-4 font-bold">Purpose</th>
                        <th className="px-6 py-4 font-bold">Amount</th>
                        <th className="px-6 py-4 font-bold">Status</th>
                        <th className="px-6 py-4 font-bold">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {allApplications.filter(app => app.userId === selectedUser.id).length > 0 ? (
                        allApplications.filter(app => app.userId === selectedUser.id).map((app) => (
                          <tr key={app.id}>
                            <td className="px-6 py-4 font-bold text-gray-900 font-mono text-sm">{app.id.slice(-6)}</td>
                            <td className="px-6 py-4 text-gray-600 font-medium">{app.type}</td>
                            <td className="px-6 py-4 text-gray-500 text-xs truncate max-w-[150px]" title={app.purpose}>{app.purpose}</td>
                            <td className="px-6 py-4 font-black text-gray-900">₹{parseInt(app.amount).toLocaleString()}</td>
                            <td className="px-6 py-4">
                              <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                                app.status === 'Approved' ? 'bg-green-50 text-green-600' : 
                                app.status === 'Pending' ? 'bg-orange-50 text-orange-600' : 
                                app.status === 'Rejected' ? 'bg-red-50 text-red-600' :
                                'bg-blue-50 text-blue-600'
                              }`}>
                                {app.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-gray-500 text-sm font-medium">{app.date}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="px-6 py-12 text-center">
                            <div className="flex flex-col items-center gap-2">
                              <Clock className="w-10 h-10 text-gray-200" />
                              <p className="text-gray-400 font-bold">No applications found for this user.</p>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-8 border-t border-gray-100 bg-gray-50/50 flex justify-end gap-4">
                <button 
                  onClick={() => setSelectedUser(null)}
                  className="px-8 py-3 bg-white border border-gray-200 rounded-2xl font-black text-gray-600 hover:bg-gray-50 transition-all"
                >
                  Close
                </button>
                <button 
                  onClick={() => setUserToDelete(selectedUser)}
                  className="px-8 py-3 bg-red-50 text-red-600 border border-red-100 rounded-2xl font-black hover:bg-red-100 transition-all flex items-center gap-2"
                >
                  <Trash2 className="w-5 h-5" /> Delete User
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Edit User Modal */}
      <AnimatePresence>
        {editingUser && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditingUser(null)}
              className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"
            ></motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden"
            >
              <div className="p-8 border-b border-gray-100 bg-gray-50/50">
                <h3 className="text-2xl font-black text-gray-900 tracking-tight">Edit User</h3>
                <p className="text-gray-500 font-medium">Update user information and permissions.</p>
              </div>
              <div className="p-8 space-y-6">
                <div>
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Full Name</label>
                  <input 
                    type="text" 
                    value={editForm.name}
                    onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                    className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-4 focus:ring-infincred-blue/10 transition-all font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">User Role</label>
                  <select 
                    value={editForm.role}
                    onChange={(e) => setEditForm({...editForm, role: e.target.value})}
                    className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-4 focus:ring-infincred-blue/10 transition-all font-bold appearance-none"
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              </div>
              <div className="p-8 border-t border-gray-100 bg-gray-50/50 flex gap-4">
                <button 
                  onClick={() => setEditingUser(null)}
                  className="flex-1 py-4 bg-white border border-gray-200 rounded-2xl font-black text-gray-600 hover:bg-gray-50 transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={async () => {
                    await updateUserDetails(editingUser.id, editForm);
                    setEditingUser(null);
                  }}
                  className="flex-1 py-4 vibrant-gradient text-white rounded-2xl font-black shadow-lg shadow-blue-200 hover:scale-105 transition-all flex items-center justify-center gap-2"
                >
                  <UserCheck className="w-5 h-5" /> Save Changes
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {(userToDelete || loanToDelete) && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => { setUserToDelete(null); setLoanToDelete(null); }}
              className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"
            ></motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden"
            >
              <div className="p-8 border-b border-gray-100 bg-red-50/30">
                <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center text-red-600 mb-4">
                  <AlertCircle className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-gray-900 tracking-tight">Confirm Deletion</h3>
                <p className="text-gray-500 font-medium">
                  {userToDelete 
                    ? `Are you sure you want to delete user "${userToDelete.name}"? This action cannot be undone.` 
                    : "Are you sure you want to delete this loan application? This action cannot be undone."}
                </p>
              </div>
              <div className="p-8 border-t border-gray-100 bg-gray-50/50 flex gap-4">
                <button 
                  onClick={() => { setUserToDelete(null); setLoanToDelete(null); }}
                  className="flex-1 py-4 bg-white border border-gray-200 rounded-2xl font-black text-gray-600 hover:bg-gray-50 transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={async () => {
                    if (userToDelete) {
                      await deleteUser(userToDelete.id);
                      if (selectedUser?.id === userToDelete.id) setSelectedUser(null);
                      setUserToDelete(null);
                    } else if (loanToDelete) {
                      await deleteLoan(loanToDelete.id);
                      setLoanToDelete(null);
                    }
                  }}
                  className="flex-1 py-4 bg-red-600 text-white rounded-2xl font-black shadow-lg shadow-red-200 hover:scale-105 transition-all flex items-center justify-center gap-2"
                >
                  <Trash2 className="w-5 h-5" /> Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

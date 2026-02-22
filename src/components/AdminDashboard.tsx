import React, { useState } from 'react';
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
  ShieldCheck
} from 'lucide-react';
import { motion } from 'motion/react';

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
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold ${
      active 
        ? 'vibrant-gradient text-white shadow-lg shadow-blue-200 scale-105' 
        : 'text-gray-500 hover:bg-white hover:text-infincred-blue hover:shadow-sm'
    }`}
  >
    <Icon className="w-5 h-5" />
    <span>{label}</span>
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

  const allApplications = [
    { id: 'LN-8821', user: 'John Doe', type: 'Personal Loan', amount: '₹5,00,000', status: 'Approved', date: '21 Feb 2024' },
    { id: 'LN-7742', user: 'Jane Smith', type: 'Education Loan', amount: '₹12,00,000', status: 'Pending', date: '18 Feb 2024' },
    { id: 'LN-9910', user: 'Robert Wilson', type: 'Business Loan', amount: '₹25,00,000', status: 'Pending', date: '20 Feb 2024' },
    { id: 'LN-5521', user: 'Michael Brown', type: 'Personal Loan', amount: '₹2,00,000', status: 'Completed', date: '15 Jan 2024' },
    { id: 'LN-4412', user: 'Sarah Davis', type: 'Business Loan', amount: '₹10,00,000', status: 'Rejected', date: '10 Dec 2023' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-100 p-6 hidden lg:flex flex-col">
        <div className="flex items-center gap-2 mb-10">
          <div className="w-8 h-8 bg-infincred-blue rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">If</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold text-infincred-blue tracking-tight leading-none">InfinCred</span>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Admin Panel</span>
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
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-all font-semibold"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-4 lg:p-8 overflow-y-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-500">Welcome back, {user.name}. Here's the platform overview.</p>
          </div>
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative flex-grow md:flex-grow-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search applications..." 
                className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-infincred-blue/20 w-full"
              />
            </div>
            <button className="p-2 bg-white border border-gray-200 rounded-xl text-gray-500 hover:text-infincred-blue relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center text-white font-bold">
              A
            </div>
          </div>
        </header>

        {activeTab === 'overview' ? (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              <AdminStatCard 
                label="Total Disbursed" 
                value="₹124.5 Cr" 
                trend="+18.2%" 
                icon={TrendingUp} 
                color="bg-blue-50 text-blue-600" 
                gradient="bg-blue-600"
              />
              <AdminStatCard 
                label="Active Applications" 
                value="1,284" 
                trend="+5.4%" 
                icon={FileText} 
                color="bg-purple-50 text-purple-600" 
                gradient="bg-purple-600"
              />
              <AdminStatCard 
                label="Total Customers" 
                value="45,290" 
                trend="+12.1%" 
                icon={Users} 
                color="bg-green-50 text-green-600" 
                gradient="bg-green-600"
              />
              <AdminStatCard 
                label="Pending Approvals" 
                value="156" 
                icon={Clock} 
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
                      <th className="px-6 py-4 font-bold">Amount</th>
                      <th className="px-6 py-4 font-bold">Status</th>
                      <th className="px-6 py-4 font-bold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {allApplications.slice(0, 5).map((app) => (
                      <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 font-semibold text-gray-900">{app.id}</td>
                        <td className="px-6 py-4 text-gray-600">{app.user}</td>
                        <td className="px-6 py-4 text-gray-600">{app.type}</td>
                        <td className="px-6 py-4 font-bold text-gray-900">{app.amount}</td>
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
                            <button className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="Approve">
                              <CheckCircle className="w-5 h-5" />
                            </button>
                            <button className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Reject">
                              <XCircle className="w-5 h-5" />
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
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Users,
  CreditCard,
  Activity,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  Shield,
  TrendingUp,
  DollarSign,
  Clock
} from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';
import api from '../../services/api';
import { formatCurrency } from '../../utils/formatters';

const AdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalAccounts: 0,
    totalAssets: 0,
    transactions24h: 0
  });
  const { admin, logout } = useAdminAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get('/admin/dashboard/stats');
      setStats(response.stats);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    }
  };

  const navigation = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Users', href: '/admin/users', icon: Users },
    { name: 'Accounts', href: '/admin/accounts', icon: CreditCard },
    { name: 'Transactions', href: '/admin/transactions', icon: Activity },
    { name: 'Settings', href: '/admin/settings', icon: Settings },
  ];

  const statCards = [
    { 
      name: 'Total Users', 
      value: stats.totalUsers || '1,234', 
      icon: Users, 
      color: 'from-blue-500 to-blue-600',
      change: '+12%'
    },
    { 
      name: 'Active Accounts', 
      value: stats.totalAccounts || '2,456', 
      icon: CreditCard, 
      color: 'from-green-500 to-green-600',
      change: '+8%'
    },
    { 
      name: 'Total Assets', 
      value: formatCurrency(stats.totalAssets || 25000), 
      icon: DollarSign, 
      color: 'from-purple-500 to-purple-600',
      change: '+15%'
    },
    { 
      name: '24h Transactions', 
      value: stats.transactions24h || '342', 
      icon: Clock, 
      color: 'from-orange-500 to-orange-600',
      change: '+5%'
    },
  ];

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 z-40 lg:hidden ${sidebarOpen ? '' : 'hidden'}`}>
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)} />
        <div className="relative flex-1 flex flex-col max-w-xs w-full bg-gray-800">
          <div className="absolute top-0 right-0 -mr-12 pt-2">
            <button
              className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="h-6 w-6 text-white" />
            </button>
          </div>
          <SidebarContent 
            navigation={navigation} 
            location={location} 
            admin={admin} 
            onLogout={handleLogout} 
          />
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:flex lg:flex-shrink-0">
        <div className="flex flex-col w-64">
          <div className="flex flex-col h-0 flex-1 bg-gray-800">
            <SidebarContent 
              navigation={navigation} 
              location={location} 
              admin={admin} 
              onLogout={handleLogout} 
            />
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64 flex flex-col">
        <div className="sticky top-0 z-10 flex-shrink-0 flex h-16 bg-gray-800 shadow">
          <button
            type="button"
            className="px-4 border-r border-gray-700 text-gray-400 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-red-500 lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
          <div className="flex-1 px-4 flex justify-between">
            <div className="flex-1 flex items-center">
              <h1 className="text-xl font-semibold text-white">
                Admin Dashboard
              </h1>
            </div>
            <div className="ml-4 flex items-center md:ml-6 space-x-3">
              <button className="p-1 rounded-full text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-red-500">
                <Bell className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>

        <main className="flex-1 bg-gray-900">
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {statCards.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-gray-800 rounded-lg shadow-lg overflow-hidden border border-gray-700"
                  >
                    <div className="p-5">
                      <div className="flex items-center">
                        <div className="flex-shrink-0">
                          <div className={`p-3 rounded-md bg-gradient-to-r ${stat.color}`}>
                            <stat.icon className="h-6 w-6 text-white" />
                          </div>
                        </div>
                        <div className="ml-5 w-0 flex-1">
                          <dl>
                            <dt className="text-sm font-medium text-gray-400 truncate">
                              {stat.name}
                            </dt>
                            <dd className="flex items-baseline">
                              <div className="text-2xl font-semibold text-white">
                                {stat.value}
                              </div>
                              <div className="ml-2 flex items-baseline text-sm font-semibold text-green-500">
                                {stat.change}
                              </div>
                            </dd>
                          </dl>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-gray-800 rounded-lg shadow-lg border border-gray-700 p-6"
                >
                  <h3 className="text-lg font-medium text-white mb-4">Recent Activity</h3>
                  <div className="space-y-3">
                    {[1, 2, 3, 4, 5].map((item) => (
                      <div key={item} className="flex items-center justify-between py-2 border-b border-gray-700">
                        <div className="flex items-center">
                          <Activity className="w-5 h-5 text-gray-400 mr-3" />
                          <div>
                            <p className="text-sm text-white">User registered</p>
                            <p className="text-xs text-gray-400">2 minutes ago</p>
                          </div>
                        </div>
                        <span className="text-xs text-gray-400">john@example.com</span>
                      </div>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-gray-800 rounded-lg shadow-lg border border-gray-700 p-6"
                >
                  <h3 className="text-lg font-medium text-white mb-4">Quick Actions</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <Link 
                      to="/admin/users"
                      className="p-4 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors text-center"
                    >
                      <Users className="w-6 h-6 text-red-500 mx-auto mb-2" />
                      <span className="text-sm text-white">Manage Users</span>
                    </Link>
                    <Link 
                      to="/admin/accounts"
                      className="p-4 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors text-center"
                    >
                      <CreditCard className="w-6 h-6 text-red-500 mx-auto mb-2" />
                      <span className="text-sm text-white">View Accounts</span>
                    </Link>
                    <Link 
                      to="/admin/transactions"
                      className="p-4 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors text-center"
                    >
                      <TrendingUp className="w-6 h-6 text-red-500 mx-auto mb-2" />
                      <span className="text-sm text-white">Transactions</span>
                    </Link>
                    <Link 
                      to="/admin/settings"
                      className="p-4 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors text-center"
                    >
                      <Settings className="w-6 h-6 text-red-500 mx-auto mb-2" />
                      <span className="text-sm text-white">Settings</span>
                    </Link>
                  </div>
                </motion.div>
              </div>

              {/* Outlet for nested routes */}
              <Outlet />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

const SidebarContent = ({ navigation, location, admin, onLogout }) => {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center h-16 flex-shrink-0 px-4 bg-gray-900">
        <Link to="/" className="flex items-center">
          <Shield className="w-8 h-8 text-red-500" />
          <span className="ml-2 text-xl font-bold text-white">BoardBank</span>
          <span className="ml-2 text-xs bg-red-600 text-white px-2 py-0.5 rounded">ADMIN</span>
        </Link>
      </div>
      <div className="flex-1 flex flex-col overflow-y-auto">
        <nav className="flex-1 px-2 py-4 space-y-1">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`
                  group flex items-center px-2 py-2 text-sm font-medium rounded-md
                  ${isActive
                    ? 'bg-gray-900 text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }
                `}
              >
                <item.icon
                  className={`
                    mr-3 flex-shrink-0 h-6 w-6
                    ${isActive ? 'text-red-500' : 'text-gray-400 group-hover:text-gray-300'}
                  `}
                />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="flex-shrink-0 flex border-t border-gray-700 p-4">
        <div className="flex items-center w-full">
          <div className="flex-shrink-0">
            <div className="h-10 w-10 rounded-full bg-red-600 flex items-center justify-center">
              <span className="text-white font-medium">
                {admin?.firstName?.[0] || 'A'}
              </span>
            </div>
          </div>
          <div className="ml-3 flex-1">
            <p className="text-sm font-medium text-white">
              {admin?.firstName} {admin?.lastName}
            </p>
            <p className="text-xs text-gray-400">{admin?.adminRole || 'Admin'}</p>
          </div>
          <button
            onClick={onLogout}
            className="p-1 text-gray-400 hover:text-white"
            title="Logout"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  TrendingDown,
  ArrowRight,
  CreditCard,
  PiggyBank,
  DollarSign,
  Activity,
  ArrowBigRight,
  ArrowBigLeftDash
} from 'lucide-react';
import accountService from '../../services/accountService';
import transferService from '../../services/transferService';
import { formatCurrency, formatDate } from '../../utils/formatters';

const Overview = () => {
  const [accounts, setAccounts] = useState([]);
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalBalance, setTotalBalance] = useState(0);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const accountsResponse = await accountService.getAllAccounts();
      const accountsData = accountsResponse.accounts;
      setAccounts(accountsData);
      
      const total = accountsData.reduce((sum, acc) => sum + parseFloat(acc.balance), 0);
      setTotalBalance(total);

      // Fetch transactions for the first account
      if (accountsData.length > 0) {
        const transactionsResponse = await transferService.getTransactionHistory(
          accountsData[0].id,
          5
        );
        setRecentTransactions(transactionsResponse.transactions || []);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    {
      name: 'Total Balance',
      value: formatCurrency(totalBalance),
      icon: DollarSign,
      change: '+12.5%',
      changeType: 'positive'
    },
    {
      name: 'Monthly Spending',
      value: formatCurrency(1245.67),
      icon: TrendingDown,
      change: '-3.2%',
      changeType: 'positive'
    },
    {
      name: 'Savings',
      value: formatCurrency(accounts.find(a => a.account_type === 'savings')?.balance || 0),
      icon: PiggyBank,
      change: '+8.1%',
      changeType: 'positive'
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-6 text-white"
      >
        <h2 className="text-2xl font-bold mb-2">Welcome back! 👋</h2>
        <p className="text-primary-100">Here's what's happening with your accounts today.</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-gray-100 rounded-lg">
                <stat.icon className="w-5 h-5 text-gray-600" />
              </div>
              <span className={`text-sm font-medium ${
                stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
              }`}>
                {stat.change}
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-1">{stat.name}</p>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Accounts Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Accounts List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Your Accounts</h3>
            <Link 
              to="/dashboard/accounts"
              className="text-sm text-primary-600 hover:text-primary-700 flex items-center"
            >
              View All
              <ArrowBigRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          <div className="space-y-3">
            {accounts.map((account) => (
              <div key={account.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <div className="p-2 bg-white rounded-lg mr-3">
                    <CreditCard className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 capitalize">
                      {account.account_type} Account
                    </p>
                    <p className="text-sm text-gray-500">
                      {account.account_number}
                    </p>
                  </div>
                </div>
                <p className="font-semibold text-gray-900">
                  {formatCurrency(account.balance)}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Transactions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Transactions</h3>
            <Link 
              to="/dashboard/transactions"
              className="text-sm text-primary-600 hover:text-primary-700 flex items-center"
            >
              View All
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          {recentTransactions.length > 0 ? (
            <div className="space-y-3">
              {recentTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <div className="p-2 bg-white rounded-lg mr-3">
                      <Activity className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        {transaction.description || 'Transfer'}
                      </p>
                      <p className="text-sm text-gray-500">
                        {formatDate(transaction.created_at)}
                      </p>
                    </div>
                  </div>
                  <p className="font-semibold text-gray-900">
                    {formatCurrency(transaction.amount)}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Activity className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No recent transactions</p>
            </div>
          )}
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link to="/dashboard/transfers">
            <button className="w-full p-4 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors">
              <ArrowBigLeftDash className="w-6 h-6 text-primary-600 mx-auto mb-2" />
              <span className="text-sm font-medium text-primary-700">Transfer Money</span>
            </button>
          </Link>
          <button className="w-full p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <DollarSign className="w-6 h-6 text-gray-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-gray-700">Deposit Check</span>
          </button>
          <button className="w-full p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <CreditCard className="w-6 h-6 text-gray-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-gray-700">Pay Bills</span>
          </button>
          <button className="w-full p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <TrendingUp className="w-6 h-6 text-gray-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-gray-700">Invest</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Overview;
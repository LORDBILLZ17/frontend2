import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  CreditCard, 
  PiggyBank, 
  TrendingUp, 
  Eye, 
  EyeOff,
  Download,
  Filter,
  Plus
} from 'lucide-react';
import accountService from '../../services/accountService';
import transferService from '../../services/transferService';
import { formatCurrency, formatAccountNumber } from '../../utils/formatters';
import Button from '../../components/ui/Button';
import toast from 'react-hot-toast';

const Accounts = () => {
  const [accounts, setAccounts] = useState([]);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [showBalance, setShowBalance] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAccounts();
  }, []);

  useEffect(() => {
    if (selectedAccount) {
      fetchTransactions(selectedAccount.id);
    }
  }, [selectedAccount]);

  const fetchAccounts = async () => {
    try {
      const response = await accountService.getAllAccounts();
      setAccounts(response.accounts);
      if (response.accounts.length > 0 && !selectedAccount) {
        setSelectedAccount(response.accounts[0]);
      }
    } catch (error) {
      console.error('Error fetching accounts:', error);
      toast.error('Failed to load accounts');
    } finally {
      setLoading(false);
    }
  };

  const fetchTransactions = async (accountId) => {
    try {
      const response = await transferService.getTransactionHistory(accountId);
      setTransactions(response.transactions || []);
    } catch (error) {
      console.error('Error fetching transactions:', error);
    }
  };

  const getAccountIcon = (type) => {
    switch(type) {
      case 'checking': return CreditCard;
      case 'savings': return PiggyBank;
      case 'credit': return TrendingUp;
      default: return CreditCard;
    }
  };

  const getAccountColor = (type) => {
    switch(type) {
      case 'checking': return 'from-blue-500 to-blue-600';
      case 'savings': return 'from-green-500 to-green-600';
      case 'credit': return 'from-purple-500 to-purple-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Accounts Overview */}
      <div className="grid md:grid-cols-3 gap-6">
        {accounts.map((account) => {
          const Icon = getAccountIcon(account.account_type);
          const gradientColor = getAccountColor(account.account_type);
          
          return (
            <motion.div
              key={account.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              className={`cursor-pointer ${selectedAccount?.id === account.id ? 'ring-2 ring-primary-500' : ''}`}
              onClick={() => setSelectedAccount(account)}
            >
              <div className={`bg-gradient-to-br ${gradientColor} rounded-xl p-6 text-white shadow-lg`}>
                <div className="flex items-center justify-between mb-4">
                  <Icon className="w-8 h-8 opacity-90" />
                  <span className="text-sm font-medium uppercase tracking-wider opacity-90">
                    {account.account_type}
                  </span>
                </div>
                <div className="mb-2">
                  <p className="text-sm opacity-90">Account Number</p>
                  <p className="font-mono text-lg">{formatAccountNumber(account.account_number)}</p>
                </div>
                <div>
                  <p className="text-sm opacity-90">Available Balance</p>
                  <p className="text-2xl font-bold">
                    {showBalance ? formatCurrency(account.balance) : '••••••'}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Account Details */}
      {selectedAccount && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 capitalize">
                {selectedAccount.account_type} Account Details
              </h2>
              <p className="text-sm text-gray-500">
                Account Number: {selectedAccount.account_number}
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowBalance(!showBalance)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                {showBalance ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>

          {/* Account Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Current Balance</p>
              <p className="text-xl font-bold text-gray-900">
                {showBalance ? formatCurrency(selectedAccount.balance) : '••••••'}
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Monthly Inflow</p>
              <p className="text-xl font-bold text-green-600">
                {showBalance ? formatCurrency(3450.00) : '••••••'}
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Monthly Outflow</p>
              <p className="text-xl font-bold text-red-600">
                {showBalance ? formatCurrency(2180.50) : '••••••'}
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Interest Rate</p>
              <p className="text-xl font-bold text-gray-900">
                {selectedAccount.account_type === 'savings' ? '5.00% APY' : 'N/A'}
              </p>
            </div>
          </div>

          {/* Transactions */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Recent Transactions</h3>
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
                <Button variant="primary" size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  New Transfer
                </Button>
              </div>
            </div>

            {transactions.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Description
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Type
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Amount
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {transactions.map((transaction) => (
                      <tr key={transaction.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {new Date(transaction.created_at).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {transaction.description || 'Transfer'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {transaction.type}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-medium">
                          <span className={transaction.from_account_id === selectedAccount.id ? 'text-red-600' : 'text-green-600'}>
                            {transaction.from_account_id === selectedAccount.id ? '-' : '+'}
                            {showBalance ? formatCurrency(transaction.amount) : '••••••'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                            {transaction.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-12">
                <CreditCard className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No transactions found for this account</p>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Accounts;
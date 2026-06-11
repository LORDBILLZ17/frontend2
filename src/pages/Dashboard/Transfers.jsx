import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeftRight, CheckCircle } from 'lucide-react';
import Button from '../../components/ui/Button';
import accountService from '../../services/accountService';
import transferService from '../../services/transferService';
import { formatCurrency } from '../../utils/formatters';
import toast from 'react-hot-toast';

const Transfers = () => {
  const [accounts, setAccounts] = useState([]);
  const [formData, setFormData] = useState({
    fromAccountId: '',
    toAccountNumber: '',
    amount: '',
    description: ''
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    try {
      const response = await accountService.getAllAccounts();
      setAccounts(response.accounts);
      if (response.accounts.length > 0) {
        setFormData(prev => ({
          ...prev,
          fromAccountId: response.accounts[0].id
        }));
      }
    } catch (error) {
      console.error('Error fetching accounts:', error);
      toast.error('Failed to load accounts');
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.fromAccountId) {
      newErrors.fromAccountId = 'Please select an account';
    }
    
    if (!formData.toAccountNumber) {
      newErrors.toAccountNumber = 'Recipient account number is required';
    }
    
    if (!formData.amount) {
      newErrors.amount = 'Amount is required';
    } else if (parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Amount must be greater than 0';
    }
    
    const sourceAccount = accounts.find(a => a.id === formData.fromAccountId);
    if (sourceAccount && parseFloat(formData.amount) > parseFloat(sourceAccount.balance)) {
      newErrors.amount = 'Insufficient funds';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setLoading(true);
    try {
      await transferService.makeTransfer({
        fromAccountId: formData.fromAccountId,
        toAccountNumber: formData.toAccountNumber,
        amount: parseFloat(formData.amount),
        description: formData.description
      });
      
      toast.success('Transfer completed successfully!');
      setFormData({
        ...formData,
        toAccountNumber: '',
        amount: '',
        description: ''
      });
      fetchAccounts(); // Refresh account balances
    } catch (error) {
      toast.error(error.response?.data?.message || 'Transfer failed');
    } finally {
      setLoading(false);
    }
  };

  const selectedAccount = accounts.find(a => a.id === formData.fromAccountId);

  return (
    <div className="max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
      >
        <div className="flex items-center mb-6">
          <div className="p-2 bg-primary-100 rounded-lg mr-3">
            <ArrowLeftRight className="w-6 h-6 text-primary-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Transfer Money</h2>
            <p className="text-sm text-gray-600">Send money securely to any account</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* From Account */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              From Account
            </label>
            <select
              name="fromAccountId"
              value={formData.fromAccountId}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              {accounts.map((account) => (
                <option key={account.id} value={account.id}>
                  {account.account_type.charAt(0).toUpperCase() + account.account_type.slice(1)} 
                  Account - {account.account_number} ({formatCurrency(account.balance)})
                </option>
              ))}
            </select>
            {selectedAccount && (
              <p className="mt-1 text-sm text-gray-500">
                Available Balance: {formatCurrency(selectedAccount.balance)}
              </p>
            )}
          </div>

          {/* To Account */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              To Account Number
            </label>
            <input
              type="text"
              name="toAccountNumber"
              value={formData.toAccountNumber}
              onChange={handleChange}
              className={`
                w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 
                ${errors.toAccountNumber 
                  ? 'border-red-300 focus:ring-red-500' 
                  : 'border-gray-300 focus:ring-primary-500'
                }
              `}
              placeholder="Enter recipient account number"
            />
            {errors.toAccountNumber && (
              <p className="mt-1 text-sm text-red-600">{errors.toAccountNumber}</p>
            )}
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Amount
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                step="0.01"
                min="0.01"
                className={`
                  w-full pl-8 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 
                  ${errors.amount 
                    ? 'border-red-300 focus:ring-red-500' 
                    : 'border-gray-300 focus:ring-primary-500'
                  }
                `}
                placeholder="0.00"
              />
            </div>
            {errors.amount && (
              <p className="mt-1 text-sm text-red-600">{errors.amount}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description (Optional)
            </label>
            <input
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="What's this for?"
            />
          </div>

          {/* Transfer Summary */}
          {formData.amount && formData.toAccountNumber && (
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="text-sm font-medium text-gray-700 mb-2">Transfer Summary</h3>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Amount:</span>
                  <span className="font-medium">{formatCurrency(formData.amount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">To:</span>
                  <span className="font-medium">{formData.toAccountNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">New Balance:</span>
                  <span className="font-medium">
                    {selectedAccount && formatCurrency(selectedAccount.balance - parseFloat(formData.amount || 0))}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full"
            disabled={loading}
          >
            {loading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </>
            ) : (
              <>
                <CheckCircle className="w-5 h-5 mr-2" />
                Complete Transfer
              </>
            )}
          </Button>
        </form>
      </motion.div>
    </div>
  );
};

export default Transfers;
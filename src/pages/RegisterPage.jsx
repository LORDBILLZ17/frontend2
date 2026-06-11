import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Shield, Zap, PiggyBank } from 'lucide-react';
import RegisterForm from '../components/auth/RegisterForm';
import { useAuth } from '../context/AuthContext';
import MultiStepRegisterForm from '../components/auth/MultiStepRegisterForm';

const RegisterPage = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const benefits = [
    {
      icon: Shield,
      title: 'No Hidden Fees',
      description: 'Zero monthly fees, no minimum balance'
    },
    {
      icon: Zap,
      title: 'Fast Setup',
      description: 'Open your account in under 2 minutes'
    },
    {
      icon: PiggyBank,
      title: 'High Yield Savings',
      description: 'Earn 5.00% APY on your savings'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Benefits */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-8">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4 mr-2" />
                Join 2M+ members
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Start Your <span className="gradient-text">Financial Journey</span>
              </h1>
              <p className="text-xl text-gray-600">
                Open your free BoardBank account in minutes and experience banking that works for you.
              </p>
            </div>

            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100"
                >
                  <div className="flex-shrink-0">
                    <benefit.icon className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{benefit.title}</h3>
                    <p className="text-gray-600">{benefit.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl p-6 text-white">
              <p className="text-lg font-semibold mb-2">🎉 Special Offer</p>
              <p className="mb-4">Get a $50 bonus when you open a checking account and make your first deposit!</p>
              <p className="text-sm opacity-90">Terms and conditions apply.</p>
            </div>
          </motion.div>

          {/* Right Column - Registration Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900">Create Your Free Account</h2>
                <p className="text-gray-600 mt-2">Get started in minutes - no credit check required</p>
              </div>
              
               <MultiStepRegisterForm />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
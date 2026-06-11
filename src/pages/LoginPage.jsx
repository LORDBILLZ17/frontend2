import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Lock } from 'lucide-react';
import LoginForm from '../components/auth/LoginForm';
import { useAuth } from '../context/authcontext';

const LoginPage = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="hidden lg:block"
          >
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Welcome Back to <span className="gradient-text">BoardBank</span>
              </h1>
              <p className="text-xl text-gray-600">
                Access your accounts and manage your finances securely.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <Shield className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Bank-Level Security</h3>
                  <p className="text-gray-600">Your data is protected with 256-bit encryption and multi-factor authentication.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <Lock className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Secure Login</h3>
                  <p className="text-gray-600">We'll never share your information. All communication is encrypted.</p>
                </div>
              </div>
            </div>

            <div className="mt-12 p-6 bg-white rounded-xl shadow-lg border border-gray-100">
              <p className="text-gray-700 italic">
                "BoardBank has made managing my finances so much easier. The security features give me complete peace of mind."
              </p>
              <div className="mt-4 flex items-center">
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-primary-600 font-semibold">JD</span>
                </div>
                <div className="ml-3">
                  <p className="font-semibold text-gray-900">Jessica Davis</p>
                  <p className="text-sm text-gray-500">Member since 2022</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Login Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900">Sign In to Your Account</h2>
                <p className="text-gray-600 mt-2">Enter your credentials to continue</p>
              </div>
              
              <LoginForm />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
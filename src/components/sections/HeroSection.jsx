import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Sparkles } from 'lucide-react';
import Button from '../ui/Button';

const HeroSection = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-blue-50" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4 mr-2" />
              The future of banking is here
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Smarter Banking
              <br />
              <span className="gradient-text">Starts with BoardBank</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Experience banking that's fast, secure, and completely fee-free. 
              Join millions who've already made the switch to smarter money management.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button variant="primary" size="lg" className="text-lg">
                Open Account in Minutes
              </Button>
              <Button variant="outline" size="lg" className="text-lg">
                Learn More
              </Button>
            </div>
            
            {/* Trust Indicators */}
            <div className="flex items-center gap-8">
              <div className="flex items-center">
                <Shield className="w-5 h-5 text-primary-600 mr-2" />
                <span className="text-sm text-gray-600">Bank-Level Security</span>
              </div>
              <div className="flex items-center">
                <Zap className="w-5 h-5 text-primary-600 mr-2" />
                <span className="text-sm text-gray-600">Instant Transfers</span>
              </div>
            </div>
          </motion.div>
          
          {/* Right Content - Banking Dashboard Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-6 border border-gray-100">
              {/* Mock Banking Card */}
              <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-xl p-6 text-white mb-6">
                <div className="flex justify-between items-start mb-8">
                  <span className="text-xl font-bold">BoardBank</span>
                  <span className="text-sm opacity-90">Platinum Debit</span>
                </div>
                <div className="mb-6">
                  <p className="text-sm opacity-90 mb-1">Total Balance</p>
                  <p className="text-3xl font-bold">$12,458.32</p>
                </div>
                <div className="text-sm opacity-90">
                  **** **** **** 4582
                </div>
              </div>
              
              {/* Mock Transaction List */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Recent Transactions</span>
                  <span className="text-xs text-primary-600">View All</span>
                </div>
                {['Starbucks', 'Amazon', 'Netflix'].map((merchant, i) => (
                  <div key={i} className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-sm font-medium">{merchant}</span>
                    <span className="text-sm text-gray-600">-${(Math.random() * 50).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-72 h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" />
            <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
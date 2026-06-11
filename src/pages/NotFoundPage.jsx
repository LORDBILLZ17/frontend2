import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Search, ArrowLeft } from 'lucide-react';
import Button from '../components/ui/Button';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-blue-50 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl w-full text-center"
      >
        {/* 404 Illustration */}
        <div className="mb-8">
          <div className="text-9xl font-bold gradient-text mb-4">404</div>
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
            Page Not Found
          </h1>
          <p className="text-xl text-gray-600">
            Oops! The page you're looking for doesn't exist or has been moved.
          </p>
        </div>

        {/* Suggestions */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Here are some helpful links instead:
          </h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            <Link to="/" className="group">
              <div className="p-4 bg-gray-50 rounded-lg hover:bg-primary-50 transition-colors text-left">
                <Home className="w-6 h-6 text-primary-600 mb-2" />
                <h3 className="font-medium text-gray-900 group-hover:text-primary-600">
                  Home Page
                </h3>
                <p className="text-sm text-gray-600">
                  Return to our homepage
                </p>
              </div>
            </Link>
            
            <Link to="/products" className="group">
              <div className="p-4 bg-gray-50 rounded-lg hover:bg-primary-50 transition-colors text-left">
                <Search className="w-6 h-6 text-primary-600 mb-2" />
                <h3 className="font-medium text-gray-900 group-hover:text-primary-600">
                  Our Products
                </h3>
                <p className="text-sm text-gray-600">
                  Explore our banking products
                </p>
              </div>
            </Link>
            
            <Link to="/contact" className="group">
              <div className="p-4 bg-gray-50 rounded-lg hover:bg-primary-50 transition-colors text-left">
                <MessageCircle className="w-6 h-6 text-primary-600 mb-2" />
                <h3 className="font-medium text-gray-900 group-hover:text-primary-600">
                  Contact Support
                </h3>
                <p className="text-sm text-gray-600">
                  Get help from our team
                </p>
              </div>
            </Link>
            
            <Link to="/dashboard" className="group">
              <div className="p-4 bg-gray-50 rounded-lg hover:bg-primary-50 transition-colors text-left">
                <LayoutDashboard className="w-6 h-6 text-primary-600 mb-2" />
                <h3 className="font-medium text-gray-900 group-hover:text-primary-600">
                  Dashboard
                </h3>
                <p className="text-sm text-gray-600">
                  Go to your dashboard
                </p>
              </div>
            </Link>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="primary" size="lg" onClick={() => window.history.back()}>
            <ArrowLeft className="w-5 h-5 mr-2" />
            Go Back
          </Button>
          <Link to="/">
            <Button variant="outline" size="lg">
              <Home className="w-5 h-5 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>

        {/* Search Bar */}
        <div className="mt-8 max-w-md mx-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search for pages..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// Add missing imports
import { MessageCircle, LayoutDashboard } from 'lucide-react';

export default NotFoundPage;
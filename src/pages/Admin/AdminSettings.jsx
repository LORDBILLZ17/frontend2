import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Shield, Bell, Globe } from 'lucide-react';

const AdminSettings = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gray-800 rounded-lg shadow-lg border border-gray-700 p-6 mt-6"
    >
      <h2 className="text-xl font-semibold text-white mb-6">Admin Settings</h2>
      
      <div className="space-y-6">
        <div className="bg-gray-700 rounded-lg p-4">
          <h3 className="text-white font-medium mb-4">Security Settings</h3>
          <div className="space-y-3">
            <label className="flex items-center">
              <input type="checkbox" className="rounded bg-gray-600 border-gray-500 text-red-600" />
              <span className="ml-2 text-gray-300">Require 2FA for all admins</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" className="rounded bg-gray-600 border-gray-500 text-red-600" defaultChecked />
              <span className="ml-2 text-gray-300">Session timeout after 8 hours</span>
            </label>
          </div>
        </div>
        
        <div className="bg-gray-700 rounded-lg p-4">
          <h3 className="text-white font-medium mb-4">Notification Settings</h3>
          <div className="space-y-3">
            <label className="flex items-center">
              <input type="checkbox" className="rounded bg-gray-600 border-gray-500 text-red-600" defaultChecked />
              <span className="ml-2 text-gray-300">Email alerts for suspicious activity</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" className="rounded bg-gray-600 border-gray-500 text-red-600" defaultChecked />
              <span className="ml-2 text-gray-300">New user registration notifications</span>
            </label>
          </div>
        </div>
        
        <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
          Save Settings
        </button>
      </div>
    </motion.div>
  );
};

export default AdminSettings;
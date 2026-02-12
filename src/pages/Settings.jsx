import React, { useState } from 'react';
import { User, Bell, Lock, Globe, Mail } from 'lucide-react';
import { cn } from '../utils/cn';

const tabs = [
  { name: 'Profile', icon: User },
  { name: 'Notifications', icon: Bell },
  { name: 'Security', icon: Lock },
  { name: 'Team', icon: Globe },
];

export function Settings() {
  const [activeTab, setActiveTab] = useState('Profile');

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight text-gray-900">Settings</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Tabs */}
        <div className="w-full lg:w-64 flex flex-col gap-1">
            {tabs.map((tab) => (
                <button
                    key={tab.name}
                    onClick={() => setActiveTab(tab.name)}
                    className={cn(
                        "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors text-left",
                        activeTab === tab.name 
                            ? "bg-blue-50 text-blue-700" 
                            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    )}
                >
                    <tab.icon className="w-5 h-5" />
                    {tab.name}
                </button>
            ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-white rounded-xl shadow-sm ring-1 ring-gray-900/5 p-6 lg:p-8">
            {activeTab === 'Profile' && (
                <div className="space-y-8">
                    <div>
                        <h2 className="text-lg font-medium text-gray-900">Profile Information</h2>
                        <p className="text-sm text-gray-500">Update your account's profile information and email address.</p>
                    </div>

                    <div className="flex items-center gap-6 pb-6 border-b border-gray-100">
                         <img
                            alt="Profile"
                            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                            className="h-20 w-20 rounded-full object-cover ring-4 ring-gray-50"
                        />
                        <div>
                            <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
                                Change Avatar
                            </button>
                            <p className="mt-2 text-xs text-gray-500">JPG, GIF or PNG. 1MB max.</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                            <input 
                                type="text" 
                                defaultValue="Alex"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                            <input 
                                type="text" 
                                defaultValue="Morgan"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                            />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input 
                                    type="email" 
                                    defaultValue="alex@helpdesk.com"
                                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                />
                            </div>
                        </div>
                        <div className="sm:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                            <textarea 
                                rows={4}
                                defaultValue="Senior Customer Support Agent with 5+ years of experience."
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
                            />
                        </div>
                    </div>
                    
                    <div className="flex justify-end pt-6 border-t border-gray-100">
                        <button className="px-5 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm">
                            Save Changes
                        </button>
                    </div>
                </div>
            )}
            
            {activeTab === 'Notifications' && (
                <div className="space-y-6">
                    <div>
                         <h2 className="text-lg font-medium text-gray-900">Notifications</h2>
                         <p className="text-sm text-gray-500">Manage how you receive notifications.</p>
                    </div>
                    
                    <div className="space-y-4">
                        {['Email me when a ticket is assigned to me', 'Email me when a ticket is resolved', 'Email me weekly reports'].map((label, idx) => (
                             <div key={idx} className="flex items-center gap-3">
                                <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                                <label className="text-sm text-gray-700">{label}</label>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
}

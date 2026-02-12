import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Ticket, Users, BarChart3, Settings, LogOut } from 'lucide-react';
import { cn } from '../utils/cn';

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'My Tickets', href: '/tickets', icon: Ticket },
  { name: 'Customers', href: '/customers', icon: Users },
  { name: 'Reports', href: '/reports', icon: BarChart3 },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar({ className }) {
  return (
    <div className={cn("flex h-full flex-col justify-between border-r border-gray-800 bg-gray-900 w-64 transition-all duration-300", className)}>
      <div className="px-4 py-6">
        <div className="flex items-center gap-3 px-2 mb-8">
            <div className="bg-blue-600 p-2 rounded-lg shadow-lg shadow-blue-900/50 flex items-center justify-center">
                <Ticket className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-100 tracking-tight">
            HelpDesk
            </span>
        </div>

        <ul className="space-y-1">
          {navigation.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    'group flex items-center rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200',
                    isActive
                      ? 'bg-blue-600/10 text-blue-400 border-r-2 border-blue-500'
                      : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon className={cn("mr-3 h-5 w-5 flex-shrink-0 transition-colors", isActive ? "text-blue-500" : "text-gray-500 group-hover:text-gray-300")} />
                    {item.name}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      <div className="p-4 border-t border-gray-800">
        <button className="group flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-400 hover:bg-gray-800 hover:text-white transition-all">
            <LogOut className="h-5 w-5 text-gray-500 group-hover:text-gray-300" />
            Logout
        </button>
        
        <div className="mt-4 flex items-center gap-3 rounded-lg bg-gray-800/50 p-3 hover:bg-gray-800 transition-colors cursor-pointer border border-gray-700/50 shadow-sm">
            <img
              alt="Profile"
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
              className="size-9 rounded-full object-cover ring-2 ring-gray-700"
            />
            <div className="overflow-hidden">
              <p className="truncate text-sm font-medium text-white">Alex Morgan</p>
              <p className="truncate text-xs font-medium text-gray-500">alex@helpdesk.com</p>
            </div>
        </div>
      </div>
    </div>
  );
}

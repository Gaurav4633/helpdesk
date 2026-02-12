import React from 'react';
import { Search, Bell, Menu } from 'lucide-react';
import { cn } from '../utils/cn';

export function Header({ toggleSidebar }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-gray-200 bg-white/80 px-6 backdrop-blur-md transition-all sm:px-8">
      <div className="flex items-center gap-4">
        <button 
            className="block lg:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-md"
            onClick={toggleSidebar}
        >
            <Menu className="h-6 w-6" />
        </button>
        <div className="relative hidden sm:block">
          <label className="sr-only" htmlFor="search"> Search </label>
          <input
            className="h-10 w-full rounded-lg border-none bg-gray-100 pl-4 pr-10 text-sm shadow-sm sm:w-64 focus:ring-2 focus:ring-blue-500 transition-all focus:bg-white"
            id="search"
            type="search"
            placeholder="Search tickets..."
          />
          <button
            type="button"
            className="absolute top-1/2 right-1 -translate-y-1/2 rounded-md bg-gray-50 p-2 text-gray-600 transition hover:text-gray-700"
          >
            <span className="sr-only">Search</span>
            <Search className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          className="relative block shrink-0 rounded-full bg-white p-2.5 text-gray-600 shadow-sm hover:text-gray-700 hover:bg-gray-50 transition-colors border border-gray-100"
        >
          <span className="sr-only">Notifications</span>
          <Bell className="h-5 w-5" />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
        </button>

        <span className="hidden sm:block h-8 w-px bg-gray-200"></span>

        <button className="block shrink-0">
          <span className="sr-only">Profile</span>
          <img
            alt="Man"
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
            className="h-10 w-10 rounded-full object-cover border-2 border-white shadow-sm hover:border-blue-100 transition-all"
          />
        </button>
      </div>
    </header>
  );
}

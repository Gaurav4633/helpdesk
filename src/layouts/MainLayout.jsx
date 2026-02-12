import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';
import { cn } from '../utils/cn';

export function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 font-sans">
      {/* Sidebar for desktop */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 lg:border-r lg:border-gray-200 lg:bg-gray-900 lg:pt-5 lg:pb-4">
        <Sidebar className="h-full w-full border-none" />
      </aside>

      {/* Sidebar for mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
            <div className="fixed inset-0 bg-gray-900/80 backdrop-blur-sm transition-opacity" onClick={() => setSidebarOpen(false)}></div>
            
            <div className="relative flex w-full max-w-xs flex-1 flex-col bg-gray-900 pt-5 pb-4 transition ease-in-out duration-300 transform translate-x-0">
                <div className="absolute top-0 right-0 -mr-12 pt-2">
                    <button
                        className="ml-1 flex h-10 w-10 items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <span className="sr-only">Close sidebar</span>
                        <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                <Sidebar className="h-full w-full border-none" />
            </div>
            <div className="w-14 shrink-0">
                {/* Dummy element to force sidebar to shrink to fit close icon */}
            </div>
        </div>
      )}

      <div className="flex flex-1 flex-col overflow-hidden lg:pl-64 transition-all duration-300">
        <Header toggleSidebar={() => setSidebarOpen(true)} />

        <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
            <div className="mx-auto max-w-7xl h-full">
                <Outlet />
            </div>
        </main>
      </div>
    </div>
  );
}

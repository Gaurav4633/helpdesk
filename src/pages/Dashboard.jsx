import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowUpRight, ArrowDownRight, Users, Ticket, Clock, CheckCircle } from 'lucide-react';
import { cn } from '../utils/cn';

export function Dashboard() {
  const { stats } = useApp();

  const getIcon = (label) => {
    switch (label) {
      case 'Total Tickets': return Ticket;
      case 'Avg. Response Time': return Clock;
      case 'Resolution Rate': return CheckCircle;
      case 'Active Customers': return Users;
      default: return Ticket;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">Dashboard</h1>
        <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">Last 30 Days</span>
            <button className="px-3 py-1.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 shadow-sm transition-all">
                Export Report
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = getIcon(stat.label);
          const isPositive = stat.changeType === 'increase';
          const isNeutral = stat.changeType === 'neutral';

          return (
            <div key={stat.label} className="overflow-hidden rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 transition-all hover:shadow-md">
              <div className="flex items-center justify-between">
                <div className="p-2 bg-blue-50 rounded-lg">
                    <Icon className="h-6 w-6 text-blue-600" />
                </div>
                <span
                  className={cn(
                    "inline-flex items-baseline rounded-full px-2.5 py-0.5 text-sm font-medium md:mt-2 lg:mt-0",
                    isPositive ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
                  )}
                >
                  {isPositive ? <ArrowUpRight className="-ml-1 mr-0.5 h-4 w-4 shrink-0 self-center text-green-500" /> : <ArrowDownRight className="-ml-1 mr-0.5 h-4 w-4 shrink-0 self-center text-red-500" />}
                  {stat.change}
                </span>
              </div>
              <div className="mt-4">
                  <p className="truncate text-sm font-medium text-gray-500">{stat.label}</p>
                  <p className="mt-1 text-3xl font-semibold tracking-tight text-gray-900">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity / Chart Placeholder */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 h-96">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Ticket Volume</h3>
            <div className="h-80 flex items-end justify-between gap-2">
                {[...Array(12)].map((_, i) => (
                    <div key={i} className="w-full bg-blue-100 rounded-t-sm hover:bg-blue-200 transition-colors" style={{ height: `${Math.random() * 80 + 20}%` }}></div>
                ))}
            </div>
        </div>
        
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 h-96">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Customer Satisfaction</h3>
            <div className="flex items-center justify-center h-full">
                <div className="relative w-48 h-48 rounded-full border-[12px] border-blue-100 border-t-blue-600 flex items-center justify-center">
                    <span className="text-3xl font-bold text-gray-900">4.8</span>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}

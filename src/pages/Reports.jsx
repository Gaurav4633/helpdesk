import React from 'react';
import { BarChart3, TrendingUp, TrendingDown, Calendar } from 'lucide-react';

export function Reports() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">Reports</h1>
        <div className="flex items-center gap-2 bg-white rounded-lg p-1 border border-gray-200 shadow-sm">
            <button className="px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 rounded-md">Last 7 Days</button>
            <button className="px-3 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md">Last 30 Days</button>
            <button className="px-3 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md">Last Quarter</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm ring-1 ring-gray-900/5">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-gray-500">New Tickets</h3>
                <span className="p-1.5 bg-green-50 text-green-600 rounded-lg"><TrendingUp className="w-4 h-4" /></span>
            </div>
            <p className="text-3xl font-bold text-gray-900">142</p>
            <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
                <span className="font-semibold">+12%</span> vs last week
            </p>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm ring-1 ring-gray-900/5">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-gray-500">Solved Tickets</h3>
                <span className="p-1.5 bg-green-50 text-green-600 rounded-lg"><TrendingUp className="w-4 h-4" /></span>
            </div>
            <p className="text-3xl font-bold text-gray-900">128</p>
            <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
                <span className="font-semibold">+8%</span> vs last week
            </p>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm ring-1 ring-gray-900/5">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-gray-500">Avg. First Response</h3>
                <span className="p-1.5 bg-red-50 text-red-600 rounded-lg"><TrendingDown className="w-4 h-4" /></span>
            </div>
            <p className="text-3xl font-bold text-gray-900">1h 42m</p>
            <p className="text-xs text-red-600 mt-2 flex items-center gap-1">
                <span className="font-semibold">+15m</span> vs last week
            </p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm ring-1 ring-gray-900/5">
        <h3 className="text-lg font-bold text-gray-900 mb-6">Ticket Volume Trends</h3>
        <div className="h-64 flex items-end justify-between gap-4">
            {[35, 42, 28, 55, 48, 62, 58, 45, 50, 65, 70, 60, 55, 48, 52, 40, 45, 50, 55, 60, 65, 70, 75, 80, 75, 70, 65, 60, 55, 50].map((h, i) => (
                <div key={i} className="w-full bg-blue-500/10 hover:bg-blue-500 rounded-t-sm transition-all group relative" style={{ height: `${h}%` }}>
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        {h}
                    </div>
                </div>
            ))}
        </div>
        <div className="flex justify-between mt-4 text-xs text-gray-400">
            <span>Nov 1</span>
            <span>Nov 15</span>
            <span>Nov 30</span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm ring-1 ring-gray-900/5">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Top Tags</h3>
            <div className="space-y-4">
                {[
                    { tag: 'Bug', count: 45, color: 'bg-red-500' },
                    { tag: 'Feature Request', count: 32, color: 'bg-blue-500' },
                    { tag: 'Billing', count: 28, color: 'bg-green-500' },
                    { tag: 'Login Issue', count: 15, color: 'bg-yellow-500' },
                ].map((item) => (
                    <div key={item.tag} className="flex items-center gap-4">
                        <span className="w-24 text-sm font-medium text-gray-600">{item.tag}</span>
                        <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div className={`h-full ${item.color}`} style={{ width: `${(item.count / 45) * 100}%` }}></div>
                        </div>
                        <span className="w-8 text-sm text-gray-500 text-right">{item.count}</span>
                    </div>
                ))}
            </div>
        </div>
        
         <div className="bg-white p-6 rounded-xl shadow-sm ring-1 ring-gray-900/5">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Agent Performance</h3>
             <table className="w-full text-sm text-left">
                <thead>
                    <tr className="border-b border-gray-100 text-gray-500">
                        <th className="pb-3 font-medium">Agent</th>
                        <th className="pb-3 font-medium text-right">Resolved</th>
                        <th className="pb-3 font-medium text-right">Rating</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                    <tr className="group hover:bg-gray-50">
                        <td className="py-3 flex items-center gap-2">
                            <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" className="w-6 h-6 rounded-full" />
                            <span className="font-medium text-gray-900">Alex Morgan</span>
                        </td>
                        <td className="py-3 text-right text-gray-600">42</td>
                        <td className="py-3 text-right text-green-600 font-medium">4.9</td>
                    </tr>
                    <tr className="group hover:bg-gray-50">
                        <td className="py-3 flex items-center gap-2">
                            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" className="w-6 h-6 rounded-full" />
                            <span className="font-medium text-gray-900">Sarah Chen</span>
                        </td>
                        <td className="py-3 text-right text-gray-600">38</td>
                        <td className="py-3 text-right text-green-600 font-medium">4.8</td>
                    </tr>
                </tbody>
             </table>
        </div>
      </div>
    </div>
  );
}

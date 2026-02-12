import React from 'react';
import { useApp } from '../context/AppContext';
import { cn } from '../utils/cn';
import { Search, Filter } from 'lucide-react';

export function TicketList({ className }) {
  const { tickets, selectedTicketId, selectTicket, customers } = useApp();

  const getStatusColor = (status) => {
    switch (status) {
      case 'Open': return 'bg-green-100 text-green-700 border-green-200';
      case 'In Progress': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Pending': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Resolved': return 'bg-gray-100 text-gray-700 border-gray-200';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Urgent': return 'text-red-600 bg-red-50 border-red-100';
      case 'High': return 'text-orange-600 bg-orange-50 border-orange-100';
      case 'Medium': return 'text-blue-600 bg-blue-50 border-blue-100';
      case 'Low': return 'text-gray-600 bg-gray-50 border-gray-100';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className={cn("flex flex-col h-full bg-white border-r border-gray-200 w-full md:w-80 lg:w-96 shrink-0", className)}>
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Tickets</h2>
          <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg">
            <Filter className="w-5 h-5" />
          </button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search tickets..." 
            className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {tickets.map(ticket => {
          const customer = customers.find(c => c.id === ticket.customerId);
          const isSelected = selectedTicketId === ticket.id;

          return (
            <div 
              key={ticket.id}
              onClick={() => selectTicket(ticket.id)}
              className={cn(
                "p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors group",
                isSelected ? "bg-blue-50/50 border-l-4 border-l-blue-600" : "border-l-4 border-l-transparent"
              )}
            >
              <div className="flex justify-between items-start mb-2">
                <span className={cn("text-xs font-medium px-2 py-0.5 rounded border", getStatusColor(ticket.status))}>
                  {ticket.status}
                </span>
                <span className="text-xs text-gray-400">
                  {new Date(ticket.updated_at).toLocaleDateString()}
                </span>
              </div>
              
              <h3 className={cn("text-sm font-semibold mb-1 line-clamp-2", isSelected ? "text-blue-900" : "text-gray-900")}>
                {ticket.title}
              </h3>
              
              <p className="text-xs text-gray-500 line-clamp-2 mb-3">
                {ticket.summary}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <img 
                        src={customer?.avatar} 
                        alt={customer?.name} 
                        className="w-5 h-5 rounded-full object-cover"
                    />
                    <span className="text-xs text-gray-600 font-medium">{customer?.name}</span>
                </div>
                <span className={cn("text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wide border", getPriorityColor(ticket.priority))}>
                  {ticket.priority}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

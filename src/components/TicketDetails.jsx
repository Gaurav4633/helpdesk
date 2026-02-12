import React from 'react';
import { useApp } from '../context/AppContext';
import { cn } from '../utils/cn';
import { User, Tag, Clock, AlertCircle, CheckCircle, HelpCircle } from 'lucide-react';

export function TicketDetails({ className }) {
  const { selectedTicket, customers, users, updateTicketStatus, updateTicketPriority, updateTicketAssignee } = useApp();

  if (!selectedTicket) return null;

  const customer = customers.find(c => c.id === selectedTicket.customerId);
  const assignee = users.find(u => u.id === selectedTicket.assigneeId);

  return (
    <div className={cn("w-80 border-l border-gray-200 bg-white h-full overflow-y-auto shrink-0 flex flex-col", className)}>
      <div className="p-6 border-b border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-1">Ticket Details</h3>
        <span className="text-xs text-gray-500 font-mono">#{selectedTicket.id.toUpperCase()}</span>
      </div>

      <div className="p-6 space-y-8 flex-1">
        {/* Status & Priority */}
        <div className="space-y-4">
            <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Status</label>
                <div className="relative">
                    <select 
                        value={selectedTicket.status}
                        onChange={(e) => updateTicketStatus(selectedTicket.id, e.target.value)}
                        className="w-full appearance-none bg-gray-50 border border-gray-200 text-gray-700 py-2.5 px-3 pr-8 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow cursor-pointer hover:bg-gray-100"
                    >
                        <option value="Open">Open</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Pending">Pending</option>
                        <option value="Resolved">Resolved</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                    </div>
                </div>
            </div>

            <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Priority</label>
                <div className="relative">
                    <select 
                        value={selectedTicket.priority}
                        onChange={(e) => updateTicketPriority(selectedTicket.id, e.target.value)}
                        className="w-full appearance-none bg-gray-50 border border-gray-200 text-gray-700 py-2.5 px-3 pr-8 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow cursor-pointer hover:bg-gray-100"
                    >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                        <option value="Urgent">Urgent</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                    </div>
                </div>
            </div>
            
             <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Assignee</label>
                <div className="relative">
                    <select 
                        value={selectedTicket.assigneeId || ''}
                        onChange={(e) => updateTicketAssignee(selectedTicket.id, e.target.value)}
                        className="w-full appearance-none bg-gray-50 border border-gray-200 text-gray-700 py-2.5 px-3 pr-8 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow cursor-pointer hover:bg-gray-100"
                    >
                        <option value="">Unassigned</option>
                        {users.map(u => (
                            <option key={u.id} value={u.id}>{u.name}</option>
                        ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                    </div>
                </div>
            </div>
        </div>

        {/* Customer Info Card */}
        <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 block">Customer</label>
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                    <img 
                        src={customer?.avatar} 
                        alt={customer?.name} 
                        className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
                    />
                    <div>
                        <h4 className="text-sm font-bold text-gray-900">{customer?.name}</h4>
                        <p className="text-xs text-gray-500">{customer?.company}</p>
                    </div>
                </div>
                <div className="space-y-2 pt-2 border-t border-gray-200">
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                        <span className="w-4 h-4 text-gray-400 flex items-center justify-center">@</span>
                        <span className="truncate">{customer?.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                        <Tag className="w-3.5 h-3.5 text-gray-400" />
                        <span>{customer?.totalTickets} Total Tickets</span>
                    </div>
                </div>
                <button className="w-full mt-3 py-1.5 bg-white border border-gray-300 rounded-lg text-xs font-medium text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
                    View Profile
                </button>
            </div>
        </div>

        {/* Tags */}
        <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Tags</label>
            <div className="flex flex-wrap gap-2">
                {selectedTicket.tags.map((tag, idx) => (
                    <span key={idx} className="px-2.5 py-1 bg-gray-100 text-gray-600 text-xs rounded-md border border-gray-200 font-medium">
                        {tag}
                    </span>
                ))}
                <button className="px-2.5 py-1 bg-white border-dashed border border-gray-300 text-gray-400 text-xs rounded-md hover:text-gray-600 hover:border-gray-400 transition-colors">
                    + Add
                </button>
            </div>
        </div>
      </div>
        
      <div className="p-4 border-t border-gray-200 bg-gray-50 mt-auto">
          <div className="flex justify-between items-center text-xs text-gray-400 mb-2">
            <span>Created</span>
            <span>{new Date(selectedTicket.created_at).toLocaleDateString()}</span>
          </div>
          <div className="flex justify-between items-center text-xs text-gray-400">
            <span>Updated</span>
            <span>{new Date(selectedTicket.updated_at).toLocaleDateString()}</span>
          </div>
      </div>
    </div>
  );
}

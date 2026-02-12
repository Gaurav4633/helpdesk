import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { cn } from '../utils/cn';
import { Send, Image, Smile, Paperclip } from 'lucide-react';

export function TicketChat({ className }) {
  const { selectedTicket, ticketMessages, addMessage, customers, users, currentUser } = useApp();
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);

  const customer = selectedTicket ? customers.find(c => c.id === selectedTicket.customerId) : null;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [ticketMessages, selectedTicket]);

  const handleSend = (e) => {
    e.preventDefault();
    if (inputText.trim()) {
      addMessage(inputText);
      setInputText('');
    }
  };

  const getSender = (senderId) => {
    const user = users.find(u => u.id === senderId);
    if (user) return { ...user, type: 'user' };
    
    const cust = customers.find(c => c.id === senderId);
    if (cust) return { ...cust, type: 'customer' };

    return { name: 'Unknown', avatar: '', type: 'unknown' };
  };

  if (!selectedTicket) {
    return (
      <div className={cn("flex-1 flex items-center justify-center h-full bg-gray-50 text-gray-500", className)}>
        Select a ticket to view conversation
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col h-full w-full bg-gray-50 border-r border-gray-200", className)}>
      {/* Chat Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white shadow-sm">
        <div className="flex items-center gap-3">
            <img 
                src={customer?.avatar} 
                alt={customer?.name} 
                className="w-10 h-10 rounded-full object-cover border-2 border-gray-100"
            />
            <div>
                <h3 className="text-sm font-bold text-gray-900">{customer?.name}</h3>
                <p className="text-xs text-gray-500">{customer?.company} • {customer?.email}</p>
            </div>
        </div>
        <div className="flex items-center gap-2">
            <span className={cn(
                "px-2 py-1 text-xs font-semibold rounded-full border",
                selectedTicket.status === 'Open' ? "bg-green-100 text-green-700 border-green-200" :
                selectedTicket.status === 'In Progress' ? "bg-blue-100 text-blue-700 border-blue-200" :
                "bg-gray-100 text-gray-600 border-gray-200"
            )}>
                {selectedTicket.status}
            </span>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="flex justify-center my-4">
            <span className="bg-gray-200 text-gray-600 text-xs px-3 py-1 rounded-full shadow-sm">
                Ticket created on {new Date(selectedTicket.created_at).toLocaleDateString()}
            </span>
        </div>

        {ticketMessages.map((msg) => {
          const sender = getSender(msg.senderId);
          const isMe = msg.senderId === currentUser.id;
          const isCustomer = sender.type === 'customer';

          return (
            <div 
                key={msg.id} 
                className={cn(
                    "flex gap-3 max-w-3xl", 
                    isMe ? "ml-auto flex-row-reverse" : ""
                )}
            >
                <img 
                    src={sender.avatar} 
                    alt={sender.name} 
                    className="w-8 h-8 rounded-full object-cover shrink-0 self-end border border-gray-200 shadow-sm"
                />
                
                <div className={cn(
                    "flex flex-col gap-1",
                    isMe ? "items-end" : "items-start"
                )}>
                    <div className="flex items-center gap-2 px-1">
                        <span className="text-xs font-semibold text-gray-700">{sender.name}</span>
                        <span className="text-[10px] text-gray-400">
                            {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                    </div>
                    
                    <div className={cn(
                        "px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm max-w-lg",
                        isMe 
                            ? "bg-blue-600 text-white rounded-br-none" 
                            : isCustomer 
                                ? "bg-white border border-gray-200 text-gray-800 rounded-bl-none"
                                : "bg-yellow-50 border border-yellow-100 text-gray-800 rounded-bl-none" // Internal note style (if any)
                    )}>
                        {msg.text}
                    </div>
                </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Reply Input */}
      <div className="p-4 bg-white border-t border-gray-200">
        <form onSubmit={handleSend} className="relative flex items-end gap-2 bg-gray-50 p-2 rounded-xl border border-gray-200 focus-within:ring-2 focus-within:ring-blue-100 focus-within:border-blue-300 transition-all shadow-sm">
            <div className="flex gap-1 pb-2 pl-2 text-gray-400">
                <button type="button" className="p-1.5 hover:bg-gray-200 rounded-full transition-colors"><Paperclip className="w-4 h-4" /></button>
                <button type="button" className="p-1.5 hover:bg-gray-200 rounded-full transition-colors"><Image className="w-4 h-4" /></button>
                <button type="button" className="p-1.5 hover:bg-gray-200 rounded-full transition-colors"><Smile className="w-4 h-4" /></button>
            </div>
            
            <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type your reply..."
                className="flex-1 max-h-32 min-h-[44px] py-2.5 px-3 bg-transparent border-none focus:ring-0 resize-none text-sm text-gray-800 placeholder-gray-400"
                rows={1}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSend(e);
                    }
                }}
            />
            
            <button 
                type="submit"
                disabled={!inputText.trim()}
                className="p-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md active:scale-95 mb-1 mr-1"
            >
                <Send className="w-4 h-4" />
            </button>
        </form>
        <div className="text-center mt-2 text-xs text-gray-400">
            Press <span className="font-semibold">Enter</span> to send, <span className="font-semibold">Shift + Enter</span> for new line
        </div>
      </div>
    </div>
  );
}

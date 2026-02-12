import React, { createContext, useContext, useState, useEffect } from 'react';
import { tickets as initialTickets, users, customers, messages as initialMessages, stats } from '../data/mockData';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [tickets, setTickets] = useState(initialTickets);
  const [messages, setMessages] = useState(initialMessages);
  const [selectedTicketId, setSelectedTicketId] = useState(initialTickets[0]?.id || null);
  const [currentUser, setCurrentUser] = useState(users[0]); // Default to first agent

  // Derived state
  const selectedTicket = tickets.find(t => t.id === selectedTicketId);
  const ticketMessages = messages.filter(m => m.ticketId === selectedTicketId);
  const selectedCustomer = selectedTicket ? customers.find(c => c.id === selectedTicket.customerId) : null;

  const selectTicket = (id) => {
    setSelectedTicketId(id);
  };

  const addMessage = (text) => {
    if (!selectedTicketId) return;

    const newMessage = {
      id: `m${Date.now()}`,
      ticketId: selectedTicketId,
      senderId: currentUser.id,
      text,
      timestamp: new Date().toISOString(),
      isInternal: false
    };

    setMessages([...messages, newMessage]);
    
    // Also update ticket updated_at
    setTickets(tickets.map(t => 
      t.id === selectedTicketId 
        ? { ...t, updated_at: new Date().toISOString(), status: t.status === 'Resolved' ? 'Open' : t.status } 
        : t
    ));
  };

  const updateTicketStatus = (ticketId, status) => {
    setTickets(tickets.map(t => 
      t.id === ticketId ? { ...t, status } : t
    ));
  };

  const updateTicketPriority = (ticketId, priority) => {
    setTickets(tickets.map(t => 
      t.id === ticketId ? { ...t, priority } : t
    ));
  };
  
  const updateTicketAssignee = (ticketId, assigneeId) => {
    setTickets(tickets.map(t => 
        t.id === ticketId ? { ...t, assigneeId } : t
      ));
  }

  const value = {
    tickets,
    users,
    customers,
    messages,
    stats,
    currentUser,
    selectedTicketId,
    selectedTicket,
    selectedCustomer,
    ticketMessages,
    selectTicket,
    addMessage,
    updateTicketStatus,
    updateTicketPriority,
    updateTicketAssignee,
    setCurrentUser
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

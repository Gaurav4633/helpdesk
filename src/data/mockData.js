export const users = [
  {
    id: 'u1',
    name: 'Alex Morgan',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    role: 'Agent',
    email: 'alex@helpdesk.com'
  },
  {
    id: 'u2',
    name: 'Sarah Chen',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    role: 'Admin',
    email: 'sarah@helpdesk.com'
  }
];

export const customers = [
  {
    id: 'c1',
    name: 'Tom Cook',
    email: 'tom@example.com',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    company: 'Tuple',
    status: 'Active',
    totalTickets: 12
  },
  {
    id: 'c2',
    name: 'Whitney Francis',
    email: 'whitney@example.com',
    avatar: 'https://images.unsplash.com/photo-1517365830460-955ce3ccd263?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    company: 'Workcation',
    status: 'Active',
    totalTickets: 5
  },
  {
    id: 'c3',
    name: 'Leonard Krasner',
    email: 'leonard@example.com',
    avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    company: 'Krasner Inc',
    status: 'Inactive',
    totalTickets: 2
  },
  {
    id: 'c4',
    name: 'Floyd Miles',
    email: 'floyd@example.com',
    avatar: 'https://images.unsplash.com/photo-1463453091185-61582044d556?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    company: 'Reform',
    status: 'Active',
    totalTickets: 8
  },
  {
    id: 'c5',
    name: 'Emily Selman',
    email: 'emily@example.com',
    avatar: 'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    company: 'Protocol',
    status: 'Active',
    totalTickets: 1
  }
];

export const tickets = [
  {
    id: 't1',
    title: 'Cannot access the dashboard',
    status: 'Open',
    priority: 'High',
    assigneeId: 'u1',
    customerId: 'c1',
    created_at: '2023-10-25T10:00:00Z',
    updated_at: '2023-10-25T10:30:00Z',
    tags: ['Bug', 'Login'],
    summary: 'User is reporting a 500 error when trying to access the main dashboard after login.'
  },
  {
    id: 't2',
    title: 'Feature request: Dark mode',
    status: 'In Progress',
    priority: 'Medium',
    assigneeId: 'u2',
    customerId: 'c2',
    created_at: '2023-10-24T14:15:00Z',
    updated_at: '2023-10-25T09:00:00Z',
    tags: ['Feature', 'UI'],
    summary: 'Customer would like a dark mode option for late night work.'
  },
  {
    id: 't3',
    title: 'Billing issue - Double charge',
    status: 'Open',
    priority: 'Urgent',
    assigneeId: null,
    customerId: 'c3',
    created_at: '2023-10-26T08:00:00Z',
    updated_at: '2023-10-26T08:00:00Z',
    tags: ['Billing', 'Refund'],
    summary: 'Customer was charged twice for the monthly subscription.'
  },
  {
    id: 't4',
    title: 'API Documentation missing endpoints',
    status: 'Resolved',
    priority: 'Low',
    assigneeId: 'u1',
    customerId: 'c4',
    created_at: '2023-10-20T11:20:00Z',
    updated_at: '2023-10-22T16:45:00Z',
    tags: ['Documentation', 'API'],
    summary: 'The /users/search endpoint is not documented in the public API docs.'
  },
  {
    id: 't5',
    title: 'Integration with Slack failing',
    status: 'Pending',
    priority: 'Medium',
    assigneeId: 'u2',
    customerId: 'c5',
    created_at: '2023-10-25T15:30:00Z',
    updated_at: '2023-10-26T09:15:00Z',
    tags: ['Integration', 'Slack'],
    summary: 'Webhooks are not firing when a new ticket is created.'
  }
];

export const messages = [
  {
    id: 'm1',
    ticketId: 't1',
    senderId: 'c1',
    text: "Hi, I'm trying to log in to my dashboard but I keep getting a 500 error page. Can you help?",
    timestamp: '2023-10-25T10:00:00Z',
    isInternal: false
  },
  {
    id: 'm2',
    ticketId: 't1',
    senderId: 'u1',
    text: "Hello Tom, thanks for reaching out. I'm looking into this right now. Could you tell me which browser you are using?",
    timestamp: '2023-10-25T10:05:00Z',
    isInternal: false
  },
  {
    id: 'm3',
    ticketId: 't1',
    senderId: 'c1',
    text: "I'm using Chrome on macOS. Latest version.",
    timestamp: '2023-10-25T10:10:00Z',
    isInternal: false
  },
  {
    id: 'm4',
    ticketId: 't2',
    senderId: 'c2',
    text: "Love the product! Any plans for a dark mode soon? My eyes are hurting at night.",
    timestamp: '2023-10-24T14:15:00Z',
    isInternal: false
  },
  {
    id: 'm5',
    ticketId: 't2',
    senderId: 'u2',
    text: "Hi Whitney! Yes, actually. We have it on our roadmap for Q4. I've marked this ticket as a feature request so you'll be notified when it ships.",
    timestamp: '2023-10-24T14:30:00Z',
    isInternal: false
  }
];

export const stats = [
  { label: 'Total Tickets', value: '1,234', change: '+12%', changeType: 'increase' },
  { label: 'Avg. Response Time', value: '1h 24m', change: '-5%', changeType: 'decrease' }, // decrease is good here
  { label: 'Resolution Rate', value: '94.2%', change: '+2.1%', changeType: 'increase' },
  { label: 'Active Customers', value: '892', change: '+4.5%', changeType: 'increase' }
];

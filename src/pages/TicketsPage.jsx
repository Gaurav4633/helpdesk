import React from 'react';
import { TicketList } from '../components/TicketList';
import { TicketChat } from '../components/TicketChat';
import { TicketDetails } from '../components/TicketDetails';

export function TicketsPage() {
  return (
    <div className="flex h-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm ring-1 ring-gray-900/5">
      <TicketList className="w-full md:w-80 lg:w-96 md:block" />
      <TicketChat className="hidden md:flex flex-1 min-w-0" />
      <TicketDetails className="hidden xl:flex" />
    </div>
  );
}

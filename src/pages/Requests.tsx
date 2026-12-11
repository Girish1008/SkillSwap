import React, { useState } from 'react';
import { Inbox, ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RequestCard } from '../components/cards/RequestCard';
import type { RequestItem } from '../types';

export const Requests: React.FC = () => {
  const { requests } = useApp();
  const [activeTab, setActiveTab] = useState<'received' | 'sent'>('received');

  const receivedRequests = requests.filter((r: RequestItem) => r.type === 'received');
  const sentRequests = requests.filter((r: RequestItem) => r.type === 'sent');

  const pendingReceivedCount = receivedRequests.filter((r: RequestItem) => r.status === 'Pending').length;
  const pendingSentCount = sentRequests.filter((r: RequestItem) => r.status === 'Pending').length;

  const currentList = activeTab === 'received' ? receivedRequests : sentRequests;

  return (
    <div className="space-y-6 pb-12">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight" style={{ color: 'var(--color-primary-text)' }}>
          Learning & Swap Requests
        </h1>
        <p className="text-sm mt-1" style={{ color: 'var(--color-secondary-text)' }}>
          Manage incoming requests from peers and track proposals you have sent.
        </p>
      </div>

      {/* Tabs: Received / Sent */}
      <div className="flex items-center gap-3 border-b" style={{ borderColor: 'var(--color-border)' }}>
        <button
          onClick={() => setActiveTab('received')}
          className={`flex items-center gap-2 pb-3 px-1 border-b-2 text-sm font-semibold transition-colors ${
            activeTab === 'received'
              ? 'border-teal-600 text-teal-600 dark:text-teal-400'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <ArrowDownLeft className="w-4 h-4" />
          <span>Received Requests</span>
          <span
            className={`text-xs px-2 py-0.5 rounded-full font-medium ${
              activeTab === 'received'
                ? 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            {receivedRequests.length}
            {pendingReceivedCount > 0 && ` (${pendingReceivedCount} pending)`}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('sent')}
          className={`flex items-center gap-2 pb-3 px-1 border-b-2 text-sm font-semibold transition-colors ${
            activeTab === 'sent'
              ? 'border-teal-600 text-teal-600 dark:text-teal-400'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <ArrowUpRight className="w-4 h-4" />
          <span>Sent Requests</span>
          <span
            className={`text-xs px-2 py-0.5 rounded-full font-medium ${
              activeTab === 'sent'
                ? 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            {sentRequests.length}
            {pendingSentCount > 0 && ` (${pendingSentCount} pending)`}
          </span>
        </button>
      </div>

      {/* Requests List */}
      {currentList.length > 0 ? (
        <div className="space-y-4">
          {currentList.map((request: RequestItem) => (
            <RequestCard key={request.id} request={request} />
          ))}
        </div>
      ) : (
        <div
          className="rounded-xl border p-12 text-center"
          style={{
            backgroundColor: 'var(--color-card-bg)',
            borderColor: 'var(--color-border)'
          }}
        >
          <Inbox className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h3 className="font-bold text-base text-slate-700 dark:text-slate-200">
            No {activeTab} requests found
          </h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            {activeTab === 'received'
              ? 'You have responded to all pending incoming requests. As other students discover your skills, their proposals will appear here.'
              : 'You have not sent any requests yet. Explore the Discover Skills page to send your first learning proposal!'}
          </p>
        </div>
      )}
    </div>
  );
};

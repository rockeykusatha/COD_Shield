'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ORDERS, type VerificationStatus } from './data';

import {
  Search,
  ShieldAlert,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  RefreshCw,
  Plus,
} from 'lucide-react';

interface Order {
  id: string;
  buyer: string;
  phone: string;
  amount: string;
  risk: 'Low' | 'Medium' | 'High';
  score: number;
  status: 'Verified' | 'Flagged' | 'Pending OTP';
  date: string;
}

// const INITIAL_ORDERS: Order[] = [
//   {
//     id: 'ORD-9841',
//     customer: 'Aarav Sharma',
//     phone: '+977 9841234567',
//     amount: 'Rs. 4,800',
//     risk: 'Low',
//     score: 12,
//     status: 'Verified',
//     date: '2 mins ago',
//   },
//   {
//     id: 'ORD-9840',
//     customer: 'Priya Patel',
//     phone: '+977 9801122334',
//     amount: 'Rs. 14,500',
//     risk: 'High',
//     score: 88,
//     status: 'Flagged',
//     date: '18 mins ago',
//   },
//   {
//     id: 'ORD-9839',
//     customer: 'Rohan Thapa',
//     phone: '+977 9851098765',
//     amount: 'Rs. 2,650',
//     risk: 'Medium',
//     score: 54,
//     status: 'Pending OTP',
//     date: '1 hour ago',
//   },
//   {
//     id: 'ORD-9838',
//     customer: 'Sneha Gurung',
//     phone: '+977 9818765432',
//     amount: 'Rs. 8,900',
//     risk: 'Low',
//     score: 19,
//     status: 'Verified',
//     date: '3 hours ago',
//   },
//   {
//     id: 'ORD-9835',
//     customer: 'Bikash Shrestha',
//     phone: '+977 9803344556',
//     amount: 'Rs. 8,200',
//     risk: 'High',
//     score: 81,
//     status: 'Flagged',
//     date: '4 hours ago',
//   },
// ];

export default function OrdersPage() {
  const [filter, setFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSyncing, setIsSyncing] = useState<boolean>(false);

  const filteredOrders = ORDERS.filter((order) => {
    const matchesTab =
    filter === 'All' ||
    (filter === 'Verified' && order.verification === 'confirmed') ||
    (filter === 'Pending OTP' && order.verification === 'unconfirmed') ||
    (filter === 'Flagged' && order.verification === 'cancelled');

    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.buyer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.phone.includes(searchQuery);
    return matchesTab && matchesSearch;
  });

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 800);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white-900">ABC COD Orders</h1>
          <p className="text-sm text-slate-500">
            Monitor risk scores and automated buyer verification.
          </p>
        </div>
        <button
          type="button"
          onClick={handleSync}
          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
        >
          <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
          {isSyncing ? 'Syncing...' : 'Sync Store Orders'}
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total COD Orders', value: '1,284', sub: '+12% this week' },
          { label: 'Auto-Verified', value: '1,092', sub: '85% verification rate' },
          { label: 'High-Risk Blocked', value: '114', sub: 'Rs. 2,45,000 RTO saved' },
          { label: 'Pending Action', value: '78', sub: 'Awaiting WhatsApp reply' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-xs font-medium text-slate-500 uppercase">{stat.label}</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
            <p className="text-xs text-emerald-600 mt-1">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-wrap gap-4 justify-between items-center">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Order ID, Name, or Phone..."
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {/* <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"> */}
          <Link
            href="/orders/createForm"
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-medium"
          >
            <Plus className="w-4 h-4" /> Create Order
          </Link>
      {/* </div> */}
          {['All', 'Verified', 'Pending OTP', 'Flagged'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                filter === tab
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th className="py-3.5 px-6">Order ID</th>
              <th className="py-3.5 px-6">Buyer</th>
              <th className="py-3.5 px-6">Amount</th>
              <th className="py-3.5 px-6">RTO Risk Score</th>
              <th className="py-3.5 px-6">Shield Status</th>
              <th className="py-3.5 px-6 text-right">Workflow</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-sm">
            {filteredOrders.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-8 text-center text-slate-500">
                  No orders match your current filter or search query.
                </td>
              </tr>
            ) : (
              filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50 transition">
                  <td className="py-4 px-6 font-semibold text-slate-900">
                    <div>{order.id}</div>
                    <div className="text-xs font-normal text-slate-400">{order.created}</div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="font-medium text-slate-900">{order.buyer}</div>
                    <div className="text-xs text-slate-500">{order.phone}</div>
                  </td>
                  <td className="py-4 px-6 font-medium">{order.currency}{order.amount}</td>
                  <td className="py-4 px-6">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                        order.risk === 'High'
                          ? 'bg-red-100 text-red-700'
                          : order.risk === 'Medium'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-emerald-100 text-emerald-700'
                      }`}
                    >
                      {order.risk} ({order.score}/100)
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center gap-1.5 text-slate-700 font-medium">
                      {order.verification === 'confirmed' && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      )}
                      {order.verification === 'cancelled' && (
                        <ShieldAlert className="w-4 h-4 text-red-500" />
                      )}
                      {order.verification === 'unconfirmed' && (
                        <Clock className="w-4 h-4 text-amber-500" />
                      )}
                      {order.verification == 'confirmed' && 'Verified'}
                      {order.verification == 'unconfirmed' && 'Pending OTP'}
                      {order.verification == 'cancelled' && 'Flagged'}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <Link
                      href={`/orders/${order.id}`}
                      className="inline-flex items-center gap-1 text-emerald-600 hover:text-emerald-700 font-medium"
                    >
                      Inspect <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
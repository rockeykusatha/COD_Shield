'use client';

import { useState } from "react";
import Link from 'next/link';
import {
  ShieldCheck,
  TrendingDown,
  Banknote,
  AlertTriangle,
  MessageSquare,
  PhoneCall,
  CheckCircle2,
} from 'lucide-react';

const WEEKLY_DATA = [
  { day: 'Mon', verified: 145, blocked: 18 },
  { day: 'Tue', verified: 180, blocked: 22 },
  { day: 'Wed', verified: 165, blocked: 15 },
  { day: 'Thu', verified: 210, blocked: 29 },
  { day: 'Fri', verified: 195, blocked: 19 },
  { day: 'Sat', verified: 230, blocked: 31 },
  { day: 'Sun', verified: 190, blocked: 24 },
];

const HIGH_RISK_ALERTS = [
  {
    id: 'ORD-9840',
    customer: 'Priya Patel',
    amount: 'Rs. 14,500',
    reason: '3 Prior RTOs on Network',
    score: 88,
  },
  {
    id: 'ORD-9835',
    customer: 'Bikash Shrestha',
    amount: 'Rs. 8,200',
    reason: 'Invalid Landmark / Unreachable',
    score: 81,
  },
  {
    id: 'ORD-9829',
    customer: 'Nisha Karki',
    amount: 'Rs. 18,900',
    reason: 'High Cart Value + New Account',
    score: 76,
  },
];

export default function DashboardPage() {

  const [hasMembership, setHasMembership] = useState<boolean>(false);
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">ABC Protection Overview</h1>
          <p className="text-sm text-slate-500">
            Real-time Cash-on-Delivery risk analytics and RTO savings for ABC.
          </p>
        </div>
        <div className="flex items-center gap-3">

          {/* Dynamic Shield Engine Status Badge */}
          {hasMembership ? (
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Shield Engine Active
          </span>
          ) : (
            <Link
            href="/settings"
            title="Upgrade membership to activate Shield Engine"
            className="inliine-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-semibold hover:bg-red-100 transition"
            >
            <span className="w-2 h-2 rounded-full bg-red-500"/>
              Shield Engine Inactive
            </Link>
          )}
          <Link
            href="/orders"
            className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
          >
            View All Orders
          </Link>
        </div>
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start">
            <p className="text-xs font-medium text-slate-500 uppercase">RTO Savings (30d)</p>
            <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
              <Banknote className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2">Rs. 2,45,000</p>
          <p className="text-xs text-emerald-600 mt-1 font-medium">+24% vs last month</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start">
            <p className="text-xs font-medium text-slate-500 uppercase">RTO Rate Drop</p>
            <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
              <TrendingDown className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2">28.4% → 9.1%</p>
          <p className="text-xs text-slate-500 mt-1">19.3% net reduction</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start">
            <p className="text-xs font-medium text-slate-500 uppercase">Auto-Verified Orders</p>
            <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2">1,315</p>
          <p className="text-xs text-emerald-600 mt-1 font-medium">89.2% customer response</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start">
            <p className="text-xs font-medium text-slate-500 uppercase">Fake Orders Blocked</p>
            <div className="p-2 bg-red-50 rounded-lg text-red-600">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2">158</p>
          <p className="text-xs text-red-600 mt-1 font-medium">12 awaiting manual review</p>
        </div>
      </div>

      {/* Middle Row: Weekly Bar Chart & Channel Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Weekly COD Verification Activity
              </h2>
              <p className="text-xs text-slate-500">
                Verified dispatches vs. blocked high-risk orders
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5 text-slate-600">
                <span className="w-3 h-3 rounded-sm bg-emerald-500" /> Verified
              </span>
              <span className="flex items-center gap-1.5 text-slate-600">
                <span className="w-3 h-3 rounded-sm bg-red-400" /> Blocked
              </span>
            </div>
          </div>

          <div className="h-52 flex items-end justify-between gap-3 pt-4 border-b border-slate-100">
            {WEEKLY_DATA.map((item) => (
              <div key={item.day} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex justify-center items-end gap-1.5 h-40">
                  <div
                    style={{ height: `${(item.verified / 250) * 100}%` }}
                    className="w-5 bg-emerald-500 rounded-t-md transition-all hover:bg-emerald-600"
                    title={`Verified: ${item.verified}`}
                  />
                  <div
                    style={{ height: `${(item.blocked / 250) * 100}%` }}
                    className="w-5 bg-red-400 rounded-t-md transition-all hover:bg-red-500"
                    title={`Blocked: ${item.blocked}`}
                  />
                </div>
                <span className="text-xs font-medium text-slate-500">{item.day}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
        {/* <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">Verification Channels</h2>
            <p className="text-xs text-slate-500 mb-6">
              How customers confirm their COD orders
            </p>

            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-sm font-medium mb-1.5">
                  <span className="flex items-center gap-2 text-slate-700">
                    <MessageSquare className="w-4 h-4 text-emerald-600" /> WhatsApp Bot
                  </span>
                  <span className="text-slate-900 font-bold">74%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '74%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm font-medium mb-1.5">
                  <span className="flex items-center gap-2 text-slate-700">
                    <PhoneCall className="w-4 h-4 text-blue-600" /> Automated IVR Call
                  </span>
                  <span className="text-slate-900 font-bold">18%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: '18%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm font-medium mb-1.5">
                  <span className="flex items-center gap-2 text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-amber-500" /> SMS OTP Link
                  </span>
                  <span className="text-slate-900 font-bold">8%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-400 rounded-full" style={{ width: '8%' }} />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-500">
            Avg. verification time: <strong className="text-slate-800">1 min 42 sec</strong>
          </div>
        </div>
      </div> */}

      {/* Bottom Row: High-Risk Queue */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-red-500" />
            <h2 className="font-bold text-slate-900 text-base">
              Flagged Orders Awaiting Review
            </h2>
          </div>
          <Link
            href="/orders"
            className="text-xs font-semibold text-emerald-600 hover:text-emerald-700"
          >
            View Full Queue →
          </Link>
        </div>
        <div className="divide-y divide-slate-200">
          {HIGH_RISK_ALERTS.map((alert) => (
            <div
              key={alert.id}
              className="px-6 py-4 flex flex-wrap items-center justify-between gap-4 hover:bg-slate-50"
            >
              {alert.id}
              {alert.customer}
              {alert.reason}
              {alert.amount}

              Risk: {alert.score}/100
              </div>
              ))}

          </div>
        </div>
      </div>
    
  )
}

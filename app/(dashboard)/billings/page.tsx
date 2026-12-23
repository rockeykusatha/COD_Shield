'use client';

import { useState } from 'react';
import { Check, Download, Zap } from 'lucide-react';

interface Plan {
  name: string;
  price: string;
  orders: string;
  features: string[];
  popular?: boolean;
}

const PLANS: Plan[] = [
  {
    name: 'Starter',
    price: 'Rs. 2,500',
    orders: '500 COD Verifications / mo',
    features: ['AI Risk Scoring', 'SMS OTP Verification', 'Basic Analytics'],
  },
  {
    name: 'Growth Shield',
    price: 'Rs. 6,500',
    orders: '2,500 COD Verifications / mo',
    features: [
      'WhatsApp Interactive Bot',
      'Automated IVR Voice Calls',
      'Shared RTO Blacklist Access',
      'Priority Support',
    ],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Rs. 15,000',
    orders: '10,000 COD Verifications / mo',
    features: [
      'Custom API Webhooks',
      'Dedicated Account Manager',
      'Multi-Store Sync',
      'Custom Risk Rules',
    ],
  },
];

export default function BillingPage() {
  const [currentPlan, setCurrentPlan] = useState<string>('Growth Shield');

  const activePlanObj = PLANS.find((p) => p.name === currentPlan) || PLANS[1];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">ABC Billing & Subscription</h1>
        <p className="text-sm text-slate-500">
          Manage your COD Shield plan, verification credits, and invoices for ABC.
        </p>
      </div>

      {/* Active Plan & Usage Banner */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
            <Zap className="w-3.5 h-3.5" /> Active Plan: {currentPlan}
          </div>
          <h2 className="text-xl font-bold text-slate-900">{activePlanObj.price} / month</h2>
          <p className="text-sm text-slate-500">
            Next billing date: January 1, 2027 • eSewa / ConnectIPS Auto-Pay
          </p>
        </div>

        {/* Credit Meter */}
        <div className="w-full md:w-80 space-y-2">
          <div className="flex justify-between text-sm font-medium">
            <span>Monthly Shield Credits</span>
            <span>1,840 / 2,500 used</span>
          </div>
          <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 rounded-full" style={{ width: '73%' }} />
          </div>
          <p className="text-xs text-slate-500">
            660 verifications remaining this cycle (Rs. 4 / extra order)
          </p>
        </div>
      </div>

      {/* Pricing Tiers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PLANS.map((plan) => {
          const isCurrent = currentPlan === plan.name;
          return (
            <div
              key={plan.name}
              className={`bg-white p-6 rounded-xl border flex flex-col justify-between ${
                isCurrent ? 'border-emerald-500 ring-2 ring-emerald-500/20' : 'border-slate-200'
              }`}
            >
              <div>
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-slate-900">{plan.name}</h3>
                  {plan.popular && (
                    <span className="text-xs bg-slate-900 text-white px-2.5 py-0.5 rounded-full">
                      Most Popular
                    </span>
                  )}
                </div>
                <p className="text-3xl font-bold text-slate-900 mt-4">
                  {plan.price} <span className="text-sm font-normal text-slate-500">/mo</span>
                </p>
                <p className="text-xs font-medium text-emerald-600 mt-1">{plan.orders}</p>
                <ul className="mt-6 space-y-3 text-sm text-slate-600">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0" /> {feat}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => setCurrentPlan(plan.name)}
                disabled={isCurrent}
                className={`mt-8 w-full py-2.5 rounded-lg text-sm font-semibold transition ${
                  isCurrent
                    ? 'bg-slate-100 text-slate-500 cursor-default'
                    : 'bg-slate-900 hover:bg-slate-800 text-white'
                }`}
              >
                {isCurrent ? 'Current Plan' : 'Switch Plan'}
              </button>
            </div>
          );
        })}
      </div>

      {/* Invoice History */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto shadow-sm">
        <div className="px-6 py-4 border-b border-slate-200">
          <h3 className="font-bold text-slate-900">ABC Invoice History</h3>
        </div>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
            <tr>
              <th className="py-3 px-6">Invoice ID</th>
              <th className="py-3 px-6">Date</th>
              <th className="py-3 px-6">Amount</th>
              <th className="py-3 px-6">Status</th>
              <th className="py-3 px-6 text-right">Receipt</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {[
              { id: 'INV-2026-12', date: 'Dec 01, 2026', amount: 'Rs. 6,500', status: 'Paid' },
              { id: 'INV-2026-11', date: 'Nov 01, 2026', amount: 'Rs. 6,500', status: 'Paid' },
            ].map((inv) => (
              <tr key={inv.id}>
                <td className="py-3.5 px-6 font-medium">{inv.id}</td>
                <td className="py-3.5 px-6 text-slate-500">{inv.date}</td>
                <td className="py-3.5 px-6 font-medium">{inv.amount}</td>
                <td className="py-3.5 px-6">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
                    {inv.status}
                  </span>
                </td>
                <td className="py-3.5 px-6 text-right">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900"
                  >
                    <Download className="w-4 h-4" /> PDF
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ORDERS } from '../data';
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  MessageSquare,
  PhoneCall,
  ShieldAlert,
  MapPin,
} from 'lucide-react';

export default function OrderDetailsPage() {
  const params = useParams();
  const orderId = params?.orderId as string;
  const order = ORDERS.find((item) => item.id === orderId);

  const [status, setStatus] = useState<'Unconfirmed' | 'Approved' | 'Cancelled'>(
    order?.verification === 'confirmed'
      ? 'Approved'
      : order?.verification === 'cancelled'
      ? 'Cancelled'
      : 'Unconfirmed'
  );
  const [actionToast, setActionToast] = useState<string | null>(null);
  const triggerAction = (message: string) => {
    setActionToast(message);
    setTimeout(() => setActionToast(null), 3000);
  };

  if (!order) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <h1 className="text-xl font-bold text-slate-900">Order not found</h1>
        <p className="mt-2 text-sm text-slate-500">No order matches {orderId}.</p>
        <Link href="/orders" className="mt-4 inline-block text-sm font-medium text-emerald-600">
          Back to orders
        </Link>
      </div>
    );
  }

  const workflowSteps = order.events.map((event, index) => ({
    title: event.title,
    time: event.time,
    status:
      index === order.events.length - 1 && status === 'Unconfirmed'
        ? 'active'
        : index === order.events.length - 1 && /risk/i.test(event.title)
        ? 'warning'
        : 'completed',
    detail: event.desc,
  }));

  return (
    <div className="space-y-6">
      {/* Notification Banner */}
      {actionToast && (
        <div className="bg-slate-900 text-white px-4 py-3 rounded-lg text-sm flex items-center justify-between shadow-md">
          <span>{actionToast}</span>
          <button
            type="button"
            onClick={() => setActionToast(null)}
            className="text-slate-400 hover:text-white text-xs"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link
            href="/orders"
            className="p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-slate-900">{orderId}</h1>
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  status === 'Approved'
                    ? 'bg-emerald-100 text-emerald-700'
                    : status === 'Cancelled'
                    ? 'bg-slate-200 text-slate-700'
                    : 'bg-red-100 text-red-700'
                }`}
              >
                Status: {status}
              </span>
            </div>
            <p className="text-sm text-slate-500">Placed on {order.created}</p>
          </div>
        </div>

        {/* Manual Override Actions */}
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => {
              setStatus('Cancelled');
              triggerAction(`Order ${orderId} has been cancelled and blocked from dispatch.`);
            }}
            className="flex items-center gap-2 px-4 py-2 border border-red-200 bg-red-50 text-red-700 rounded-lg text-sm font-medium hover:bg-red-100 transition"
          >
            <XCircle className="w-4 h-4" /> Cancel Order
          </button>
          <button
            type="button"
            onClick={() => {
              setStatus('Approved');
              triggerAction(`Order ${orderId} approved and pushed to courier manifest.`);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition"
          >
            <CheckCircle2 className="w-4 h-4" /> Approve for Dispatch
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Verification Workflow Timeline */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 mb-6">
            Shield Verification Workflow
          </h2>
          <div className="space-y-6 border-l-2 border-slate-200 ml-3 pl-6">
            {workflowSteps.map((step, index) => (
              <div key={index} className="relative">
                <span
                  className={`w-4 h-4 rounded-full absolute -left-[33px] top-1 border-2 border-white ${
                    step.status === 'completed'
                      ? 'bg-emerald-500'
                      : step.status === 'warning'
                      ? 'bg-amber-500'
                      : step.status === 'failed'
                      ? 'bg-red-500'
                      : 'bg-blue-600 animate-pulse'
                  }`}
                />
                <div className="flex justify-between items-start">
                  <h3 className="font-semibold text-slate-900">{step.title}</h3>
                  <span className="text-xs text-slate-400">{step.time}</span>
                </div>
                <p className="text-sm text-slate-600 mt-1">{step.detail}</p>
              </div>
            ))}
          </div>

          {/* Quick Re-trigger Actions */}
          <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() =>
                triggerAction('WhatsApp confirmation template re-sent to +977 9801122334.')
              }
              className="flex items-center gap-2 px-3 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-xs font-medium text-slate-700 transition"
            >
              <MessageSquare className="w-4 h-4 text-emerald-600" /> Resend WhatsApp Prompt
            </button>
            <button
              type="button"
              onClick={() =>
                triggerAction('Automated IVR verification call queued for +977 9801122334.')
              }
              className="flex items-center gap-2 px-3 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-xs font-medium text-slate-700 transition"
            >
              <PhoneCall className="w-4 h-4 text-blue-600" /> Trigger IVR Call Now
            </button>
          </div>
        </div>

        {/* Right Column: Risk Factors & Customer Info */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 flex items-center gap-2 mb-4">
              <ShieldAlert className="w-5 h-5 text-red-500" /> Risk Breakdown ({order.score}/100)
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="p-3 bg-red-50 text-red-800 rounded-lg">
                <strong>Risk Level:</strong> This order is classified as {order.risk} risk.
              </li>
              <li className="p-3 bg-amber-50 text-amber-800 rounded-lg">
                <strong>Order Amount:</strong> {order.currency} {order.amount.toLocaleString()} COD.
              </li>
              <li className="p-3 bg-slate-50 text-slate-700 rounded-lg flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-slate-500" />
                <span>{order.address}, {order.city}</span>
              </li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-sm">
            <div className="flex items-center justify-between gap-3 mb-3">
              <h3 className="font-bold text-slate-900">Customer Details</h3>
              <Link
                href={`/orders/createForm?orderId=${encodeURIComponent(orderId)}`}
                className="bg-blue-200 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-red-500 transition"
              >
                Edit
              </Link>
            </div>
            <div className="space-y-2">
              <p>
                <span className="text-slate-500">Name:</span> {order.buyer}
              </p>
              <p>
                <span className="text-slate-500">Phone:</span> {order.phone}
              </p>
              <p>
                <span className="text-slate-500">Address:</span> {order.address}, {order.city}
              </p>
              <p>
                <span className="text-slate-500">Currency:</span> {order.currency}
              </p>
              <p>
                <span className="text-slate-500">Amount:</span>{' '}
                {order.currency} {order.amount.toLocaleString()}
              </p>
              <div>
                <span className="text-slate-500">Items:</span>
                <ul className="mt-1 space-y-1 pl-4 list-disc">
                  {order.items.map((item, index) => (
                    <li key={`${item.name}-${index}`}>
                      {item.qty}x {item.name} — {order.currency}{' '}
                      {item.price.toLocaleString()}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

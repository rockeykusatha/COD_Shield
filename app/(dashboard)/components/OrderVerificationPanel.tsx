'use client';

import React, { useState } from 'react';
import { Send, ShieldCheck, Clock, XCircle, AlertCircle } from 'lucide-react';

type VerificationStatus = 'UNCONFIRMED' | 'CONFIRMED' | 'CANCELLED' | 'EXPIRED';

// Map internal risk codes to polite, plain-language messages
const RISK_SIGNAL_MESSAGES: Record<string, string> = {
  UNCONFIRMED_ORDER: 'The buyer has not confirmed yet.',
  INCOMPLETE_ADDRESS: 'The delivery address looks incomplete and may need a landmark.',
  FIRST_TIME_BUYER: 'This is a first-time Cash on Delivery order from this customer.',
  HIGH_ORDER_VALUE: 'Order total is higher than average for Cash on Delivery.',
  PREVIOUS_RTO: 'A previous delivery to this number could not be completed.',
};

interface OrderVerificationPanelProps {
  orderId: string;
  status: VerificationStatus;
  riskCodes: string[];
  onVerificationSent?: () => void;
}
export function OrderVerificationPanel({
  orderId,
  status,
  riskCodes,
  onVerificationSent,
}: OrderVerificationPanelProps) {
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSendVerification = async () => {
    if (sending) return;
    setSending(true);
    setFeedback(null);

    try {
      const res = await fetch(`/api/orders/${orderId}/send-verification`, {
        method: 'POST',
      });
      if (!res.ok) throw new Error('Failed to send');

      setFeedback('Verification link sent to buyer via SMS/WhatsApp.');
      onVerificationSent?.();
    } catch {
      setFeedback('Could not send verification link. Please try again.');
    } finally {
      setSending(false);
      }
  };

  const badgeConfig = {
    CONFIRMED: {
      label: 'Confirmed',
      classes: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      Icon: ShieldCheck,
    },
    UNCONFIRMED: {
      label: 'Unconfirmed',
      classes: 'bg-amber-100 text-amber-800 border-amber-200',
      Icon: Clock,
    },
    CANCELLED: {
      label: 'Cancelled by Buyer',
      classes: 'bg-red-100 text-red-800 border-red-200',
      Icon: XCircle,
    },
     EXPIRED: {
      label: 'Link Expired',
      classes: 'bg-slate-100 text-slate-700 border-slate-200',
      Icon: AlertCircle,
    },
  }[status];

  const BadgeIcon = badgeConfig.Icon;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
        <div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            Buyer Verification
          </h2>
          <div className="mt-1.5 flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${badgeConfig.classes}`}
            >
              <BadgeIcon className="h-3.5 w-3.5" />
              {badgeConfig.label}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={handleSendVerification}
          disabled={sending || status === 'CONFIRMED'}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Send className="h-4 w-4" />
          {sending ? 'Sending...' : 'Send verification'}
        </button>
      </div>

      {feedback && (
        <p className="mt-3 rounded-md bg-slate-100 px-3 py-2 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
          {feedback}
        </p>
      )}

      {/* Polite Risk Signals List */}
      <div className="mt-4">
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Delivery Notes & Signals
        </h3>
{riskCodes.length === 0 ? (
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Everything looks good for dispatch.
          </p>
        ) : (
          <ul className="space-y-2">
            {riskCodes.map((code) => (
              <li
                key={code}
                className="flex items-start gap-2 rounded-lg bg-slate-50 p-2.5 text-sm text-slate-700 dark:bg-slate-800/60 dark:text-slate-300"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                <span>
                  {RISK_SIGNAL_MESSAGES[code] ||
                    'Please double-check details before dispatching.'}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
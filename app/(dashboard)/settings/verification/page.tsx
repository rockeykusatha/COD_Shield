'use client';

import React, { useState } from 'react';
import {
  MessageSquare,
  Smartphone,
  PhoneCall,
  RefreshCw,
  Plus,
  Trash2,
} from 'lucide-react';

interface AutoRule {
  id: string;
  condition: string;
  action: 'auto_approve' | 'auto_reject' | 'flag_review';
  enabled: boolean;
}

export default function VerificationSettingsSection() {
  // 1. Verification Channels
  const [whatsappEnabled, setWhatsappEnabled] = useState(true);
  const [smsEnabled, setSmsEnabled] = useState(true);
  const [ivrEnabled, setIvrEnabled] = useState(false);

  // 2. Timing & Retries
  const [timeoutValue, setTimeoutValue] = useState(30);
  const [timeoutUnit, setTimeoutUnit] = useState<'minutes' | 'hours'>('minutes');
  const [retryAttempts, setRetryAttempts] = useState(2);
  const [retryIntervalMinutes, setRetryIntervalMinutes] = useState(15);

  // 3. Sender & Message Template
  const [senderName, setSenderName] = useState('COD Shield');
  const [senderPhone, setSenderPhone] = useState('+977 9800000000');
  const [messageTemplate, setMessageTemplate] = useState(
    'Hi {{customer_name}}, please confirm your Cash on Delivery order #{{order_id}} of {{currency}} {{amount}} from {{store_name}} by clicking here: {{verification_link}}'
  );

  // 4. Order Status Actions
  const [confirmedAction, setConfirmedAction] = useState('mark_ready_to_ship');
  const [unconfirmedAction, setUnconfirmedAction] = useState('hold_for_manual_review');
  const [cancelledAction, setCancelledAction] = useState('cancel_order_restock');
  const [expiredAction, setExpiredAction] = useState('send_final_reminder_then_hold');

  // 5. Automatic Approve / Reject Rules
  const [rules, setRules] = useState<AutoRule[]>([
    {
      id: 'rule-1',
      condition: 'Customer confirms within 30 minutes',
      action: 'auto_approve',
      enabled: true,
    },
    {
      id: 'rule-2',
      condition: 'Customer clicks "Cancel Order" on verification page',
      action: 'auto_reject',
      enabled: true,
    },
    {
      id: 'rule-3',
      condition: 'Order value exceeds NPR 15,000 and unverified after 2 retries',
      action: 'flag_review',
      enabled: true,
    },
  ]);
  const [newCondition, setNewCondition] = useState('');
  const [newAction, setNewAction] = useState<'auto_approve' | 'auto_reject' | 'flag_review'>('auto_approve');

  // 6. Verification Hours & Timezone
  const [restrictHours, setRestrictHours] = useState(true);
  const [startTime, setStartTime] = useState('08:00');
  const [endTime, setEndTime] = useState('21:00');
  const [timezone, setTimezone] = useState('Asia/Kathmandu');

  // Save Feedback
  const [saved, setSaved] = useState(false);

  const insertVariable = (variable: string) => {
    setMessageTemplate((prev) => `${prev} {{${variable}}}`);
  };

  const handleAddRule = () => {
    if (!newCondition.trim()) return;
    setRules((prev) => [
      ...prev,
      {
        id: `rule-${Date.now()}`,
        condition: newCondition.trim(),
        action: newAction,
        enabled: true,
      },
    ]);
    setNewCondition('');
  };

  const handleToggleRule = (id: string) => {
    setRules((prev) =>
      prev.map((rule) => (rule.id === id ? { ...rule, enabled: !rule.enabled } : rule))
    );
  };

  const handleDeleteRule = (id: string) => {
    setRules((prev) => prev.filter((rule) => rule.id !== id));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    window.setTimeout(() => setSaved(false), 3000);
  };

  const previewMessage = messageTemplate
    .replace('{{customer_name}}', 'Aarav Sharma')
    .replace('{{order_id}}', 'COD-4821')
    .replace('{{currency}}', 'NPR')
    .replace('{{amount}}', '2,450')
    .replace('{{store_name}}', senderName || 'Your Store')
    .replace('{{verification_link}}', 'https://codshield.app');

  const inputClass =
    'w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm focus:border-blue-500 focus:outline-none ';
  const selectClass =
    'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none  ';

  return (
    <form onSubmit={handleSave} className="mx-auto max-w-4xl space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900 ">
          Verification Settings
        </h1>
        <p className="mt-1 text-sm text-slate-500 ">
          Control outreach channels, retry windows, message templates, and automated order rules.
        </p>
      </div>

      {/* 1. Verification Channels */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm  ">
        <h2 className="text-base font-semibold text-slate-900 ">
          Verification Channels
        </h2>
        <p className="mt-1 text-xs text-slate-500 ">
          Select which channels COD Shield uses to contact buyers after checkout.
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {[
            {
              label: 'WhatsApp',
              description: 'Interactive confirmation buttons',
              icon: <MessageSquare className="mt-0.5 h-5 w-5 text-emerald-500" />,
              enabled: whatsappEnabled,
              toggle: () => setWhatsappEnabled((enabled) => !enabled),
            },
            {
              label: 'SMS',
              description: 'Direct link via carrier SMS',
              icon: <Smartphone className="mt-0.5 h-5 w-5 text-blue-500" />,
              enabled: smsEnabled,
              toggle: () => setSmsEnabled((enabled) => !enabled),
            },
            {
              label: 'IVR / Voice Call',
              description: 'Automated keypad press call',
              icon: <PhoneCall className="mt-0.5 h-5 w-5 text-amber-500" />,
              enabled: ivrEnabled,
              toggle: () => setIvrEnabled((enabled) => !enabled),
            },
          ].map((channel) => (
            <div key={channel.label} className="flex items-start justify-between rounded-lg border border-slate-200 p-4 ">
              <div className="flex items-start gap-3">
                {channel.icon}
                <div>
                  <p className="text-sm font-medium text-slate-900 ">{channel.label}</p>
                  <p className="mt-0.5 text-xs text-slate-500 ">{channel.description}</p>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={channel.enabled}
                onClick={channel.toggle}
                className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                  channel.enabled ? 'bg-blue-600' : 'bg-slate-300 '
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                    channel.enabled ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Timeout & Retry Attempts */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm  ">
        <div className="flex items-center gap-2">
          <RefreshCw className="h-4 w-4 text-slate-400" />
          <h2 className="text-base font-semibold text-slate-900 ">
            Timeout &amp; Retry Schedule
          </h2>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-700 ">
              Verification Timeout Duration
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                min={1}
                value={timeoutValue}
                onChange={(event) => setTimeoutValue(Number(event.target.value))}
                className={inputClass}
              />
              <select
                value={timeoutUnit}
                onChange={(event) => setTimeoutUnit(event.target.value as 'minutes' | 'hours')}
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm focus:border-blue-500 focus:outline-none  "
              >
                <option value="minutes">Minutes</option>
                <option value="hours">Hours</option>
              </select>
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-700 ">
              Max Retry Attempts
            </label>
            <select
              value={retryAttempts}
              onChange={(event) => setRetryAttempts(Number(event.target.value))}
              className={selectClass}
            >
              <option value={0}>0 (No retries)</option>
              <option value={1}>1 retry</option>
              <option value={2}>2 retries</option>
              <option value={3}>3 retries</option>
              <option value={5}>5 retries</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-700 ">
              Delay Between Retries (Mins)
            </label>
            <input
              type="number"
              min={5}
              value={retryIntervalMinutes}
              onChange={(event) => setRetryIntervalMinutes(Number(event.target.value))}
              disabled={retryAttempts === 0}
              className={`${inputClass} disabled:opacity-50`}
            />
          </div>
        </div>
      </div>

      {/* 3. Sender Identity & Message Template */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm  ">
        <h2 className="text-base font-semibold text-slate-900 ">
          Sender Details &amp; Message Template
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-700 ">
              Sender Name / Mask
            </label>
            <input
              type="text"
              value={senderName}
              onChange={(event) => setSenderName(event.target.value)}
              placeholder="e.g., COD Shield"
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-700 ">
              Sender Phone / WhatsApp Number
            </label>
            <input
              type="tel"
              value={senderPhone}
              onChange={(event) => setSenderPhone(event.target.value)}
              placeholder="+977 9800000000"
              className={inputClass}
            />
          </div>
        </div>

        <div className="mt-4">
          <label className="mb-1.5 block text-xs font-medium text-slate-700 ">
            Verification Message Template
          </label>
          <div className="mb-2 flex flex-wrap gap-1.5">
            {['customer_name', 'order_id', 'amount', 'store_name', 'verification_link'].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => insertVariable(tag)}
                className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700 hover:bg-slate-200   "
              >
                +{tag}
              </button>
            ))}
          </div>
          <textarea
            rows={3}
            value={messageTemplate}
            onChange={(event) => setMessageTemplate(event.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-transparent p-3 text-sm focus:border-blue-500 focus:outline-none "
          />
        </div>
        <div className="mt-3 rounded-lg bg-slate-50 p-3 ">
          <p className="text-xs font-medium text-slate-500 ">Live Buyer Preview</p>
          <p className="mt-1 text-sm text-slate-800 ">{previewMessage}</p>
        </div>
      </div>

      {/* 4. Actions by Order Verification Status */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm  ">
        <h2 className="text-base font-semibold text-slate-900 ">
          Order Status Actions
        </h2>
        <p className="mt-1 text-xs text-slate-500 ">
          Define what happens to an order when its verification outcome changes.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-700 ">
              When Confirmed by Buyer
            </label>
            <select value={confirmedAction} onChange={(event) => setConfirmedAction(event.target.value)} className={selectClass}>
              <option value="mark_ready_to_ship">Approve &amp; push to courier dispatch</option>
              <option value="tag_verified">Tag as Verified (manual dispatch)</option>
              <option value="notify_fulfillment">Approve &amp; notify fulfillment team</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-700 ">
              When Unconfirmed (Pending)
            </label>
            <select value={unconfirmedAction} onChange={(event) => setUnconfirmedAction(event.target.value)} className={selectClass}>
              <option value="hold_for_manual_review">Hold fulfillment &amp; flag for phone call</option>
              <option value="dispatch_low_risk">Dispatch automatically if risk score is Low</option>
              <option value="keep_pending">Keep in Pending queue</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-700 ">
              When Cancelled by Buyer
            </label>
            <select value={cancelledAction} onChange={(event) => setCancelledAction(event.target.value)} className={selectClass}>
              <option value="cancel_order_restock">Cancel order &amp; restock inventory</option>
              <option value="retention_call">Hold for customer retention call</option>
              <option value="tag_cancelled">Tag as Buyer Cancelled</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-700 ">
              When Verification Link Expires
            </label>
            <select value={expiredAction} onChange={(event) => setExpiredAction(event.target.value)} className={selectClass}>
              <option value="send_final_reminder_then_hold">Move to Unverified &amp; hold order</option>
              <option value="cancel_expired">Automatically cancel expired COD order</option>
              <option value="fallback_ivr">Trigger fallback IVR voice call</option>
            </select>
          </div>
        </div>
      </div>

      {/* 5. Automatic Approve / Reject Rules */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm  ">
        <h2 className="text-base font-semibold text-slate-900 ">
          Automatic Approve / Reject Rules
        </h2>
        <p className="mt-1 text-xs text-slate-500 ">
          Automate order decisions based on buyer response speed, order amount, or risk signals.
        </p>

        {/* Rule List */}
        <div className="mt-4 space-y-2">
          {rules.map((rule) => (
            <div key={rule.id} className="flex items-center gap-3 rounded-lg border border-slate-200 p-3 ">
              <input
                type="checkbox"
                checked={rule.enabled}
                onChange={() => handleToggleRule(rule.id)}
                className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <span className={`flex-1 text-sm ${rule.enabled ? 'text-slate-900 ' : 'text-slate-400 line-through'}`}>
                {rule.condition}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                  rule.action === 'auto_approve'
                    ? 'bg-emerald-500/15 text-emerald-500'
                    : rule.action === 'auto_reject'
                      ? 'bg-red-500/15 text-red-500'
                      : 'bg-amber-500/15 text-amber-500'
                }`}
              >
                {rule.action === 'auto_approve'
                  ? 'Auto-Approve'
                  : rule.action === 'auto_reject'
                    ? 'Auto-Reject'
                    : 'Flag Review'}
              </span>
              <button
                type="button"
                onClick={() => handleDeleteRule(rule.id)}
                aria-label="Delete rule"
                className="text-slate-400 hover:text-red-500"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Add New Rule */}
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={newCondition}
            onChange={(event) => setNewCondition(event.target.value)}
            placeholder="e.g., Automatically approve if repeat buyer has 3+ delivered orders"
            className="flex-1 rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm focus:border-blue-500 focus:outline-none "
          />
          <select
            value={newAction}
            onChange={(event) =>
              setNewAction(event.target.value as 'auto_approve' | 'auto_reject' | 'flag_review')
            }
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none  "
          >
            <option value="auto_approve">Auto-Approve</option>
            <option value="auto_reject">Auto-Reject</option>
            <option value="flag_review">Flag for Review</option>
          </select>
          <button
            type="button"
            onClick={handleAddRule}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            <Plus className="h-4 w-4" />
            Add Rule
          </button>
        </div>
      </div>

      {/* 6. Verification Hours & Timezone */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm  ">
        <h2 className="text-base font-semibold text-slate-900 ">
          Verification Hours &amp; Quiet Window
        </h2>
        <p className="mt-1 text-xs text-slate-500 ">``
          Queue messages outside active hours until the next morning so buyers aren&apos;t disturbed at night.
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm font-medium text-slate-700 ">Restrict sending hours</span>
          <button
            type="button"
            role="switch"
            aria-checked={restrictHours}
            onClick={() => setRestrictHours((enabled) => !enabled)}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
              restrictHours ? 'bg-blue-600' : 'bg-slate-300 '
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white transition ${
                restrictHours ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-700 ">
              Start Sending At
            </label>
            <input
              type="time"
              value={startTime}
              disabled={!restrictHours}
              onChange={(event) => setStartTime(event.target.value)}
              className={`${inputClass} disabled:opacity-50`}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-700 ">
              Stop Sending At
            </label>
            <input
              type="time"
              value={endTime}
              disabled={!restrictHours}
              onChange={(event) => setEndTime(event.target.value)}
              className={`${inputClass} disabled:opacity-50`}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-700 ">
              Schedule Timezone
            </label>
            <select value={timezone} onChange={(event) => setTimezone(event.target.value)} className={selectClass}>
              <option value="Asia/Kathmandu">Asia/Kathmandu (GMT+5:45)</option>
              <option value="Asia/Kolkata">Asia/Kolkata (GMT+5:30)</option>
              <option value="Asia/Dhaka">Asia/Dhaka (GMT+6:00)</option>
              <option value="Asia/Dubai">Asia/Dubai (GMT+4:00)</option>
              <option value="UTC">UTC</option>
            </select>
          </div>
        </div>
      </div>

      {/* Save Bar */}
      {saved && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700   ">
          Verification settings updated
        </div>
      )}
      <button
        type="submit"
        className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
      >
        Save Verification Settings
      </button>
    </form>
  );
}

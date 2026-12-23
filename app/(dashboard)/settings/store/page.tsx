'use client';

import React, { useEffect, useState } from 'react';
import {
  Camera,
  CheckCircle2,
  Globe,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Plus,
  Store,
} from 'lucide-react';

interface StoreRecord {
  id: string;
  name: string;
  domain: string;
  country: string;
  currency: string;
  contact_email: string;
  contact_phone: string;
  warehouse_address: string;
  logo_url: string | null;
  timezone: string;
  cod_enabled: boolean;
  status: 'active' | 'paused' | 'inactive';
}

const STORAGE_KEY = 'cod-shield-stores';

const EMPTY_STORE: Omit<StoreRecord, 'id'> = {
  name: '',
  domain: '',
  country: 'Nepal',
  currency: 'NPR',
  contact_email: '',
  contact_phone: '',
  warehouse_address: '',
  logo_url: null,
  timezone: 'Asia/Kathmandu',
  cod_enabled: true,
  status: 'active',
};

export default function StoreWorkspaceSection() {
  const [loading, setLoading] = useState(true);
  const [stores, setStores] = useState<StoreRecord[]>([]);
  const [selectedStoreId, setSelectedStoreId] = useState('');
  const [isAddingNew, setIsAddingNew] = useState(false);

  const [name, setName] = useState('');
  const [domain, setDomain] = useState('');
  const [country, setCountry] = useState('Nepal');
  const [currency, setCurrency] = useState('NPR');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [warehouseAddress, setWarehouseAddress] = useState('');
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [timezone, setTimezone] = useState('Asia/Kathmandu');
  const [codEnabled, setCodEnabled] = useState(true);
  const [status, setStatus] = useState<'active' | 'paused' | 'inactive'>('active');

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const populateForm = (store: StoreRecord) => {
    setName(store.name);
    setDomain(store.domain);
    setCountry(store.country);
    setCurrency(store.currency);
    setContactEmail(store.contact_email);
    setContactPhone(store.contact_phone);
    setWarehouseAddress(store.warehouse_address);
    setLogoUrl(store.logo_url);
    setTimezone(store.timezone);
    setCodEnabled(store.cod_enabled);
    setStatus(store.status);
  };

  useEffect(() => {
    const loadStores = async () => {
      await Promise.resolve();
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        const parsed = saved ? (JSON.parse(saved) as StoreRecord[]) : [];
        setStores(parsed);

        if (parsed.length > 0) {
          setSelectedStoreId(parsed[0].id);
          populateForm(parsed[0]);
        } else {
          setIsAddingNew(true);
        }
      } catch {
        setStores([]);
        setIsAddingNew(true);
        setMessage('Saved store data could not be loaded.');
      } finally {
        setLoading(false);
      }
    };

    void loadStores();
  }, []);

  const persistStores = (nextStores: StoreRecord[]) => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextStores));
    setStores(nextStores);
  };

  const handleSelectStore = (id: string) => {
    setIsAddingNew(false);
    setSelectedStoreId(id);
    const found = stores.find((store) => store.id === id);
    if (found) populateForm(found);
  };

  const handleStartAddStore = () => {
    setIsAddingNew(true);
    setSelectedStoreId('');
    populateForm({ id: '', ...EMPTY_STORE });
  };

  const handleLogoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/') || file.size > 2 * 1024 * 1024) {
      setMessage('Logo must be an image smaller than 2MB.');
      event.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => setLogoUrl(String(reader.result));
    reader.readAsDataURL(file);
  };

  const validate = () => {
    if (name.trim().length < 2) return 'Store name must be at least 2 characters.';
    if (domain && !/^https?:\/\/.+/i.test(domain)) {
      return 'Store domain must include http:// or https://.';
    }
    if (contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
      return 'Enter a valid contact email.';
    }
    if (contactPhone && contactPhone.replace(/\D/g, '').length < 7) {
      return 'Enter a valid contact phone number.';
    }
    return null;
  };

  const handleSaveStore = (event: React.FormEvent) => {
    event.preventDefault();

    const validationError = validate();
    if (validationError) {
      setMessage(validationError);
      return;
    }

    setSaving(true);
    setMessage(null);

    const record: StoreRecord = {
      id: isAddingNew ? `store-${Date.now()}` : selectedStoreId,
      name: name.trim(),
      domain: domain.trim(),
      country,
      currency,
      contact_email: contactEmail.trim(),
      contact_phone: contactPhone.trim(),
      warehouse_address: warehouseAddress.trim(),
      logo_url: logoUrl,
      timezone,
      cod_enabled: codEnabled,
      status,
    };

    const addingNewStore = isAddingNew;
    const nextStores = addingNewStore
      ? [...stores, record]
      : stores.map((store) => (store.id === selectedStoreId ? record : store));

    try {
      persistStores(nextStores);
      setSelectedStoreId(record.id);
      setIsAddingNew(false);
      setMessage(addingNewStore ? 'New store created.' : 'Store settings saved.');
    } catch {
      setMessage('Could not save store data in this browser.');
    } finally {
      setSaving(false);
      window.setTimeout(() => setMessage(null), 3000);
    }
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-slate-400" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Store &amp; Workspace</h1>
          <p className="mt-1 text-sm text-slate-500">
            Configure store identity, dispatch address, currency, and Cash on Delivery status.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {stores.length > 0 && (
            <select
              value={isAddingNew ? '' : selectedStoreId}
              onChange={(event) => handleSelectStore(event.target.value)}
              aria-label="Switch store"
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-blue-500 focus:outline-none"
            >
              {isAddingNew && <option value="" disabled>New Store</option>}
              {stores.map((store) => (
                <option key={store.id} value={store.id}>
                  {store.name} ({store.currency})
                </option>
              ))}
            </select>
          )}
          <button
            type="button"
            onClick={handleStartAddStore}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-xs font-medium text-white hover:bg-blue-700"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Store
          </button>
        </div>
      </div>

      <form
        onSubmit={handleSaveStore}
        className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <h2 className="text-base font-semibold text-slate-900">
            {isAddingNew ? 'Create New Store' : 'Store Details'}
          </h2>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
              status === 'active'
                ? 'bg-emerald-100 text-emerald-700'
                : status === 'paused'
                  ? 'bg-amber-100 text-amber-700'
                  : 'bg-red-100 text-red-700'
            }`}
          >
            {status}
          </span>
        </div>

        <div className="flex items-center gap-5">
          <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
            {logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={logoUrl} alt="Business logo" className="h-full w-full object-cover" />
            ) : (
              <Store className="h-7 w-7 text-slate-400" />
            )}
          </div>
          <div>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100">
              <Camera className="h-3.5 w-3.5" />
              Upload Business Logo
              <input type="file" accept="image/*" onChange={handleLogoChange} className="hidden" />
            </label>
            <p className="mt-1.5 text-xs text-slate-500">PNG, JPG or WebP. Maximum 2MB.</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="Store Name" icon={<Store />} value={name} onChange={setName} required placeholder="e.g., Kathmandu Mart" />
          <TextField label="Store URL / Domain" icon={<Globe />} value={domain} onChange={setDomain} placeholder="https://yourstore.com.np" />
          <SelectField label="Country" value={country} onChange={setCountry} options={['Nepal', 'India', 'Bangladesh', 'United Arab Emirates', 'Other']} />
          <SelectField label="Currency" value={currency} onChange={setCurrency} options={[
            ['NPR', 'NPR (Rs.)'],
            ['INR', 'INR (₹)'],
            ['BDT', 'BDT (৳)'],
            ['AED', 'AED'],
            ['USD', 'USD ($)'],
          ]} />
          <TextField label="Support / Contact Email" icon={<Mail />} value={contactEmail} onChange={setContactEmail} type="email" placeholder="support@yourstore.com" />
          <TextField label="Support / Contact Phone" icon={<Phone />} value={contactPhone} onChange={setContactPhone} type="tel" placeholder="+977 9800000000" />
          <div className="sm:col-span-2">
            <TextField label="Default Delivery / Warehouse Address" icon={<MapPin />} value={warehouseAddress} onChange={setWarehouseAddress} placeholder="Street, City, Province" />
          </div>
          <SelectField label="Timezone" value={timezone} onChange={setTimezone} options={[
            ['Asia/Kathmandu', 'Asia/Kathmandu (GMT+5:45)'],
            ['Asia/Kolkata', 'Asia/Kolkata (GMT+5:30)'],
            ['Asia/Dhaka', 'Asia/Dhaka (GMT+6:00)'],
            ['Asia/Dubai', 'Asia/Dubai (GMT+4:00)'],
            ['UTC', 'UTC'],
          ]} />
          <SelectField label="Store Status" value={status} onChange={(value) => setStatus(value as StoreRecord['status'])} options={[
            ['active', 'Active (Verifying orders)'],
            ['paused', 'Paused (Temporarily halted)'],
            ['inactive', 'Inactive (Archived)'],
          ]} />
        </div>

        <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
          <div>
            <p className="text-sm font-medium text-slate-900">Cash on Delivery (COD) Verification</p>
            <p className="mt-1 text-xs text-slate-500">
              Enable automated buyer verification links and risk scoring for COD orders in this store.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={codEnabled}
            onClick={() => setCodEnabled((enabled) => !enabled)}
            className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors ${
              codEnabled ? 'bg-blue-600' : 'bg-slate-300'
            }`}
          >
            <span className={`inline-block h-5 w-5 translate-y-0.5 rounded-full bg-white transition-transform ${codEnabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
          </button>
        </div>

        {message && (
          <div className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs ${
            message.toLowerCase().startsWith('error') || message.toLowerCase().includes('cannot') || message.toLowerCase().includes('must') || message.toLowerCase().includes('valid')
              ? 'border-red-200 bg-red-50 text-red-700'
              : 'border-emerald-200 bg-emerald-50 text-emerald-700'
          }`}>
            {message.toLowerCase().includes('saved') || message.toLowerCase().includes('created') ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : null}
            {message}
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {saving ? 'Saving...' : isAddingNew ? 'Create Store' : 'Save Store Settings'}
          </button>
        </div>
      </form>
    </div>
  );
}

function TextField({
  label,
  icon,
  value,
  onChange,
  required,
  placeholder,
  type = 'text',
}: {
  label: string;
  icon?: React.ReactNode;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-slate-700">{label}</label>
      <div className={icon ? 'relative' : undefined}>
        {icon && <span className="pointer-events-none absolute left-3 top-2.5 [&>svg]:h-4 [&>svg]:w-4 text-slate-400">{icon}</span>}
        <input
          type={type}
          required={required}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className={`w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 ${icon ? 'pl-9' : ''}`}
        />
      </div>
    </div>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[] | [string, string][];
}) {
  const normalizedOptions = options.map((option) =>
    Array.isArray(option) ? option : [option, option]
  ) as [string, string][];

  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-slate-700">{label}</label>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
      >
        {normalizedOptions.map(([optionValue, optionLabel]) => (
          <option key={optionValue} value={optionValue}>
            {optionLabel}
          </option>
        ))}
      </select>
    </div>
  );
}

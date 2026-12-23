'use client';

import { useState } from 'react';
import { Upload, FileSpreadsheet, CheckCircle2, XCircle, Copy } from 'lucide-react';

interface FailedRow {
  row: number;
  orderId: string;
  reason: string;
}

interface ImportSummary {
  imported: number;
  failed: number;
  duplicates: number;
  failedRows: FailedRow[];
}

export default function CsvImportPage() {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [summary, setSummary] = useState<ImportSummary | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setUploading(true);
    setError(null);
    setSummary(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/orders/import', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || 'Failed to upload CSV file');
      }

      const data: ImportSummary = await res.json();
      setSummary(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Import Orders via CSV</h1>
        <p className="text-sm text-slate-500">
          Bulk upload COD orders for automated risk scoring and verification.
        </p>
        <p className='text-sm text-green-500'>
            File should contains in formatted order.
        </p>
        <p className='text-sm text-red-500'>
            Order_id, buyer_name, phone, address, city, amount, items
        </p>
      </div>

      {/* Upload Box */}
      <form
        onSubmit={handleUpload}
        className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4"
      >
        <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-xl p-8 cursor-pointer hover:bg-slate-50 transition">
          <FileSpreadsheet className="w-10 h-10 text-slate-400 mb-2" />
          <span className="text-sm font-semibold text-slate-800">
            {file ? file.name : 'Click to choose a .csv file'}
          </span>
          <span className="text-xs text-slate-500 mt-1">
            Required columns: order_id, customer_name, phone, address, city, amount
          </span>
          <input
            type="file"
            accept=".csv,text/csv"
            className="hidden"
            onChange={(e) => {
              setFile(e.target.files?.[0] || null);
              setSummary(null);
              setError(null);
            }}
          />
        </label>

        {error && (
          <p className="text-xs text-red-600 font-medium">{error}</p>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={!file || uploading}
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-lg text-sm font-semibold disabled:opacity-50"
          >
            <Upload className="w-4 h-4" />
            {uploading ? 'Uploading & Processing...' : 'Upload CSV'}
          </button>
        </div>
      </form>

      {/* Summary & Failed Rows */}
      {summary && (
        <div className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-600" />
              <div>
                <p className="text-xs font-semibold text-emerald-800 uppercase">Imported</p>
                <p className="text-2xl font-bold text-emerald-900">{summary.imported}</p>
              </div>
            </div>

            <div className="bg-red-50 border border-red-200 p-4 rounded-xl flex items-center gap-3">
              <XCircle className="w-6 h-6 text-red-600" />
              <div>
                <p className="text-xs font-semibold text-red-800 uppercase">Failed</p>
                <p className="text-2xl font-bold text-red-900">{summary.failed}</p>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl flex items-center gap-3">
              <Copy className="w-6 h-6 text-amber-600" />
              <div>
                <p className="text-xs font-semibold text-amber-800 uppercase">Duplicates</p>
                <p className="text-2xl font-bold text-amber-900">{summary.duplicates}</p>
              </div>
            </div>
          </div>

          {/* Failed Rows Table */}
          {summary.failedRows.length > 0 && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-5 py-3.5 border-b border-slate-200 bg-red-50/50">
                <h2 className="text-sm font-bold text-red-900">
                  Failed Rows ({summary.failedRows.length})
                </h2>
              </div>
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs text-slate-500 uppercase border-b">
                  <tr>
                    <th className="py-2.5 px-5">CSV Row #</th>
                    <th className="py-2.5 px-5">Order ID</th>
                    <th className="py-2.5 px-5">Failure Reason</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {summary.failedRows.map((item, idx) => (
                    <tr key={idx}>
                      <td className="py-3 px-5 font-mono text-xs text-slate-600">Row {item.row}</td>
                      <td className="py-3 px-5 font-medium text-slate-900">{item.orderId || '—'}</td>
                      <td className="py-3 px-5 text-red-600">{item.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";

type VerificationData = {
  storeName: string;
  orderNumber: string;
  customerName: string;
  address: string;
  city: string;
  items: { id: string; name: string; quantity: number; price: number }[];
  total: number;
  currency: string;
  paymentMethod: string;
  status: "VALID" | "CONFIRMED" | "EXPIRED" | "CANCELLED";
};

type PageState = "LOADING" | "VALID" | "CONFIRMED" | "EXPIRED" | "CANCELLED" | "NETWORK_ERROR";

function BuyerVerificationContent() {
  const params = useParams();
  const token = params?.token as string;
  const [pageState, setPageState] = useState<PageState>("LOADING");
  const [order, setOrder] = useState<VerificationData | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [editingAddress, setEditingAddress] = useState(false);
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");

  useEffect(() => {
    if (!token) return;

    const loadOrder = async () => {
      try {
        const res = await fetch(`/api/verify/${token}`);
        if (res.status === 410) {
          setPageState("EXPIRED");
          return;
        }
        if (!res.ok) {
          setPageState("NETWORK_ERROR");
          return;
        }

        const data: VerificationData = await res.json();
        setOrder(data);
        setAddress(data.address);
        setCity(data.city);
        setPageState(data.status);
      } catch {
        setPageState("NETWORK_ERROR");
      }
    };

    loadOrder();
  }, [token]);

  const act = async (
    action: "CONFIRM" | "CANCEL" | "UPDATE_ADDRESS"
  ) => {
    if (!order || submitting) return;
    setSubmitting(true);
    setError("");

    try {
      const payload =
        action === "UPDATE_ADDRESS"
          ? { action, address: address.trim(), city: city.trim() }
          : { action };
      const res = await fetch(`/api/verify/${token}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Request failed");

      if (action === "CONFIRM") {
        setPageState("CONFIRMED");
        setMessage("Thank you, your order is confirmed.");
      } else if (action === "CANCEL") {
        setPageState("CANCELLED");
        setMessage("Your order has been cancelled.");
      } else {
        setOrder({ ...order, address: address.trim(), city: city.trim() });
        setEditingAddress(false);
        setMessage("Delivery address updated.");
      }
    } catch {
      setError("Connection issue. Please check your internet and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (pageState === "LOADING") {
    return <main className="min-h-screen bg-slate-50 p-6">Loading order...</main>;
  }

  if (pageState === "NETWORK_ERROR") {
    return (
      <main className="grid min-h-screen place-items-center bg-slate-50 p-6">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="rounded-lg bg-slate-900 px-5 py-3 text-white"
        >
          Unable to load order. Retry
        </button>
      </main>
    );
  }

  if (pageState === "EXPIRED") {
    return (
      <main className="grid min-h-screen place-items-center bg-slate-50 p-6">
        <div className="rounded-xl border bg-white p-6 text-center">
          <h1 className="text-lg font-bold">Verification link expired</h1>
          <p className="mt-2 text-sm text-slate-600">Please contact the store for assistance.</p>
        </div>
      </main>
    );
  }

  if (!order) return null;

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 text-slate-900">
      <div className="mx-auto max-w-md overflow-hidden rounded-xl border bg-white shadow-sm">
        <header className="bg-slate-900 px-5 py-4 text-white">
          <p className="text-xs uppercase tracking-wider text-slate-300">Order Verification</p>
          <h1 className="text-xl font-bold">{order.storeName}</h1>
          <p className="text-sm text-slate-300">Order #{order.orderNumber}</p>
        </header>

        <div className="p-5">
          {message && (
            <p role="status" className="mb-4 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">
              {message}
            </p>
          )}
          {error && (
            <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-800">
              {error}
            </p>
          )}

          <h2 className="mb-2 text-xs font-semibold uppercase text-slate-500">Items Ordered</h2>
          <ul className="mb-5 divide-y border-y">
            {order.items.map((item) => (
              <li key={item.id} className="flex justify-between py-3 text-sm">
                <span>{item.name} × {item.quantity}</span>
                <strong>{order.currency} {item.price * item.quantity}</strong>
              </li>
            ))}
          </ul>

          <div className="mb-5 rounded-lg bg-slate-50 p-4">
            <div className="flex justify-between font-bold">
              <span>Total Amount</span>
              <span>{order.currency} {order.total}</span>
            </div>
            <p className="mt-2 text-sm text-slate-600">Payment: {order.paymentMethod}</p>
          </div>

          <h2 className="mb-2 text-xs font-semibold uppercase text-slate-500">Delivery Address</h2>
          {editingAddress ? (
            <div className="space-y-3">
              <input
                aria-label="Street or landmark"
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                className="w-full rounded-md border px-3 py-2"
              />
              <input
                aria-label="City"
                value={city}
                onChange={(event) => setCity(event.target.value)}
                className="w-full rounded-md border px-3 py-2"
              />
              <div className="flex gap-2">
                <button type="button" onClick={() => act("UPDATE_ADDRESS")} className="flex-1 rounded-lg bg-slate-900 px-3 py-2 text-white">
                  Save
                </button>
                <button type="button" onClick={() => setEditingAddress(false)} className="rounded-lg border px-3 py-2">
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="text-sm">
              <p className="font-medium">{order.customerName}</p>
              <p>{order.address}</p>
              <p>{order.city}</p>
            </div>
          )}

          {pageState === "VALID" && !editingAddress && (
            <div className="mt-5 space-y-3">
              <button type="button" disabled={submitting} onClick={() => act("CONFIRM")} className="w-full rounded-lg bg-emerald-600 px-4 py-3 font-bold text-white">
                Confirm my order
              </button>
              <button type="button" disabled={submitting} onClick={() => act("CANCEL")} className="w-full rounded-lg border border-red-200 bg-red-50 px-4 py-3 font-semibold text-red-700">
                Cancel order
              </button>
              <button type="button" onClick={() => setEditingAddress(true)} className="w-full rounded-lg border px-4 py-3 font-semibold">
                Update address
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default function BuyerVerificationPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-slate-50 p-6">Loading order...</main>}>
      <BuyerVerificationContent />
    </Suspense>
  );
}

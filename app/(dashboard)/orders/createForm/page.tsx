'use client';

import { Suspense } from 'react';
import { useState, useEffect, useMemo } from 'react';
import { useForm, useFieldArray, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Plus, Trash2, AlertCircle, ArrowLeft } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ORDERS } from '../data';

const orderSchema = z.object({
  customerName: z.string().min(2, 'Customer name must be at least 2 characters'),
  phone: z.string().regex(/^\d{10}$/, 'Phone number must be 10 digits'),
  address: z.string().min(5, 'Full delivery address is required'),
  city: z.string().min(2, 'City is required'),
  currency: z.enum(['NPR']),
  amount: z.number().min(1, 'Total amount must be greater than 0'),
  verification: z.enum(['confirmed', 'unconfirmed', 'cancelled']),
  dispatch: z.enum(['Pending', 'Shipped', 'Delivered', 'Returned']),
  items: z
    .array(
      z.object({
        name: z.string().min(1, 'Item name is required'),
        qty: z.number().min(1, 'Min qty is 1'),
        price: z.number().min(0, 'Price cannot be negative'),
      })
    )
    .min(1, 'At least one item is required'),
});

export type OrderFormValues = z.infer<typeof orderSchema>;

const EMPTY_ORDER: OrderFormValues = {
  customerName: '',
  phone: '',
  address: '',
  city: '',
  currency: 'NPR',
  amount: 0,
  verification: 'unconfirmed',
  dispatch: 'Pending',
  items: [{ name: '', qty: 1, price: 0 }],
};

function OrderFormContent({
  initialData,
  orderId,
}: {
  initialData?: OrderFormValues;
  orderId?: string;
}) {
  const searchParams = useSearchParams();
  const urlOrderId = searchParams.get('orderId') ?? undefined;
  const effectiveOrderId = orderId ?? urlOrderId;
  const selectedOrder = effectiveOrderId
    ? ORDERS.find((order) => order.id === effectiveOrderId)
    : undefined;
  const editInitialData = useMemo<OrderFormValues | undefined>(
    () =>
      selectedOrder
        ? {
            customerName: selectedOrder.buyer,
            phone: selectedOrder.phone,
            address: selectedOrder.address,
            city: selectedOrder.city,
            currency: 'NPR',
            amount: selectedOrder.amount,
            verification: selectedOrder.verification,
            dispatch: selectedOrder.dispatch,
            items: selectedOrder.items,
          }
        : undefined,
    [selectedOrder]
  );
  const formDefaults = useMemo(
    () => initialData || editInitialData || EMPTY_ORDER,
    [initialData, editInitialData]
  );
  const [backendError, setBackendError] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    setError,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<OrderFormValues>({
    resolver: zodResolver(orderSchema),
    defaultValues: formDefaults,
  });

  useEffect(() => {
    reset(formDefaults);
  }, [effectiveOrderId, reset, formDefaults]);

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'items',
  });

  const items = useWatch({
    control,
    name:"items",
  });
  useEffect(()=>{
    const total= (items??[]).reduce((sum,item)=>{
      const qty = Number(item.qty) || 0;
      const price = Number(item.price) || 0;
      return sum+qty *price;
    }, 0);

    setValue("amount", total,{
      shouldDirty: true,
      shouldValidate: true,
    });
  },[items,setValue])

  const onSubmit = async (data: OrderFormValues) => {
    const calculatedAmount = data.items.reduce(
    (sum, item) => sum + item.qty * item.price,
    0,
  );

  data.amount = calculatedAmount;
    setBackendError(null);
    try {
      const endpoint = effectiveOrderId ? `/api/orders/${effectiveOrderId}` : '/api/orders';
      const res = await fetch(endpoint, {
        method: effectiveOrderId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        if (result.message) setBackendError(result.message);

        if (result.fieldErrors) {
          Object.entries(result.fieldErrors).forEach(([field, msg]) => {
            setError(field as keyof OrderFormValues, {
              type: 'server',
              message: String(msg),
            });
          });
        }
        return;
      }

      alert(effectiveOrderId ? 'Order updated!' : 'Order created!');
    } catch {
      setBackendError('Network error: Unable to reach server.');
    }
  };

  return (
    <main
      className="relative min-h-screen overflow-hidden bg-slate-300 px-4 py-10"
      style={{
        backgroundImage:
          'linear-gradient(rgba(148,163,184,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.18) 1px, transparent 1px)',
        backgroundSize: '32px 32px',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_12%,rgba(16,185,129,0.18),transparent_27%),radial-gradient(circle_at_88%_78%,rgba(59,130,246,0.14),transparent_30%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-5rem] top-20 h-72 w-72 rounded-full border border-slate-400/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-6rem] top-1/3 h-96 w-96 rounded-full border border-white/70"
      />

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="relative z-10 mx-auto max-w-3xl space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_24px_70px_-24px_rgba(15,23,42,0.55)] [&_label]:text-slate-700 [&_input]:border-slate-300 [&_input]:bg-white [&_input]:text-slate-900 [&_input]:placeholder:text-slate-400 [&_input]:outline-none [&_input]:focus:border-blue-500 [&_input]:focus:ring-2 [&_input]:focus:ring-blue-100 [&_select]:border-slate-300 [&_select]:bg-white [&_select]:text-slate-900 [&_.border-t]:border-slate-200"
      >
      <div className="flex items-center gap-3">
        <Link
          href={effectiveOrderId ? `/orders/${effectiveOrderId}` : "/orders"}
          className="group inline-flex items-center justify-center rounded-full p-2 text-slate-600 transition-colors hover:bg-red-100 hover:text-red-600"
        >
          <ArrowLeft className="h-5 w-5 transition-colors" />
        </Link>
        <h1 className="text-xl font-bold text-slate-900">
          {effectiveOrderId ? `Edit Order ${effectiveOrderId}` : 'Create New COD Order'}
        </h1>
      </div>

      {/* Backend Error Banner */}
      {backendError && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{backendError}</span>
        </div>
      )}

      {/* Customer Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Customer Name
          </label>
          <input
            {...register('customerName')}
            className="w-full px-3 py-2 text-sm border rounded-lg"
          />
          {errors.customerName && (
            <p className="text-xs text-red-600 mt-1">
              {errors.customerName.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Phone Number
          </label>
          <input
            {...register('phone')}
            placeholder="98XXXXXXXX"
            className="w-full px-3 py-2 text-sm border rounded-lg"
          />
          {errors.phone && (
            <p className="text-xs text-red-600 mt-1">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Address / Landmark
          </label>
          <input
            {...register('address')}
            className="w-full px-3 py-2 text-sm border rounded-lg"
          />
          {errors.address && (
            <p className="text-xs text-red-600 mt-1">
              {errors.address.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            City
          </label>
          <input
            {...register('city')}
            className="w-full px-3 py-2 text-sm border rounded-lg"
          />
          {errors.city && (
            <p className="text-xs text-red-600 mt-1">{errors.city.message}</p>
          )}
        </div>
      </div>

      {/* Verification & Status */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Verification
          </label>
          <select
            {...register('verification')}
            className="w-full px-3 py-2 text-sm border rounded-lg bg-white"
          >
            <option value="confirmed">Confirmed</option>
            <option value="unconfirmed">Unconfirmed</option>
            <option value="cancelled">Cancelled</option>
          </select>
          {errors.verification && (
            <p className="text-xs text-red-600 mt-1">
              {errors.verification.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Status
          </label>
          <select
            {...register('dispatch')}
            className="w-full px-3 py-2 text-sm border rounded-lg bg-white"
          >
            <option value="Pending">Pending</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
            <option value="Returned">Returned</option>
          </select>
          {errors.dispatch && (
            <p className="text-xs text-red-600 mt-1">
              {errors.dispatch.message}
            </p>
          )}
        </div>
      </div>

      {/* Dynamic Items Rows */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold text-slate-700 uppercase">
            Order Items
          </label>
          <button
            type="button"
            onClick={() => append({ name: '', qty: 1, price: 0 })}
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800"
          >
            <Plus className="w-3.5 h-3.5" /> Add Item
          </button>
        </div>

        {fields.map((field, index) => (
          <div key={field.id} className="grid grid-cols-12 gap-2 items-start">
            <div className="col-span-6">
              <label className="text-xs font-semibold text-slate-700 uppercase">Product name</label>
              <input
                {...register(`items.${index}.name`)}
                placeholder="Product name"
                className="w-full px-3 py-2 text-sm border rounded-lg"
              />
              {errors.items?.[index]?.name && (
                <p className="text-xs text-red-600 mt-1">
                  {errors.items[index]?.name?.message}
                </p>
              )}
            </div>
            <div className="col-span-2">
              <label className="text-xs font-semibold text-slate-700 uppercase">Quantity</label>
              <input
                type="number"
                {...register(`items.${index}.qty`, { valueAsNumber: true })}
                placeholder="Qty"
                className="w-full px-3 py-2 text-sm border rounded-lg"
              />
              {errors.items?.[index]?.qty && (
                <p className="text-xs text-red-600 mt-1">
                  {errors.items[index]?.qty?.message}
                </p>
              )}
            </div>
            <div className="col-span-3">
              <label className="text-xs font-semibold text-slate-700 uppercase">Price</label>
              <input
                type="number"
                {...register(`items.${index}.price`, { valueAsNumber: true })}
                placeholder="Price"
                className="w-full px-3 py-2 text-sm border rounded-lg"
              />
              {errors.items?.[index]?.price && (
                <p className="text-xs text-red-600 mt-1">
                  {errors.items[index]?.price?.message}
                </p>
              )}
            </div>
            <div className="col-span-1 pt-2 text-right">
              {fields.length > 1 && (
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="text-red-500 hover:text-red-700"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
        {errors.items?.root && (
          <p className="text-xs text-red-600">{errors.items.root.message}</p>
        )}
      </div>

      {/* Amount & Currency */}
      <div className="grid grid-cols-2 gap-4 pt-2 border-t">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Currency
          </label>
          <select
            {...register('currency')}
            className="w-full px-3 py-2 text-sm border rounded-lg bg-white"
          >
            <option value="NPR">NPR (Rs.)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Total COD Amount
          </label>
          <input
            type="number"
            readOnly
            {...register('amount', { valueAsNumber: true })}
            className="w-full px-3 py-2 text-sm border rounded-lg"
          />
          {/* {errors.amount && (
            <p className="text-xs text-red-600 mt-1">{errors.amount.message}</p>
          )} */}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-emerald-500 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-950/30 hover:bg-emerald-400 disabled:opacity-50"
      >
        {isSubmitting ? 'Saving...' : effectiveOrderId ? 'Update Order' : 'Save Order'}
      </button>
      </form>
    </main>
  );
}

export default function OrderForm(props: {
  initialData?: OrderFormValues;
  orderId?: string;
}) {
  return (
    <Suspense fallback={<div className="p-6">Loading order form...</div>}>
      <OrderFormContent {...props} />
    </Suspense>
  );
}

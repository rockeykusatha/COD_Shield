export type VerificationStatus = 'confirmed' | 'unconfirmed' | 'cancelled';
export type DispatchStatus = 'Pending' | 'Shipped' | 'Delivered' | 'Returned';

export interface Order {
  id: string;
  buyer: string;
  phone: string;
  amount: number;
  currency: string;
  verification: VerificationStatus;
  dispatch: DispatchStatus;
  created: string;
  address: string;
  city: string;
  risk: 'Low' | 'Medium' | 'High';
  score: number;
  items: { name: string; qty: number; price: number }[];
  events: { time: string; title: string; desc: string }[];


  //store info
  verificationToken?:string;
  verificationStatus?: 'VALID'|'EXPIRED'|'CONFIRMED'|'CANCELLED';
  storeName?:string;
}

export const ORDERS: Order[] = [
    
  {
    id: 'ORD-9840',
    buyer: 'Priya Patel',
    phone: '9841000001',
    amount: 14500,
    currency: 'Rs.',
    verification: 'cancelled',
    dispatch: 'Returned',
    created: '2026-12-20 10:15',
    address: 'Baneshwor-10',
    city: 'Kathmandu',
    risk: 'High',
    score: 95,
    items: [{ name: 'Order Item', qty: 1, price: 14500 }],
    events: [
      { time: 'Dec 20, 2026 • 10:15 AM', title: 'Order Created', desc: 'COD order placed via Storefront Checkout' },
      { time: 'Dec 20, 2026 • 10:16 AM', title: 'Order Cancelled', desc: 'The order was cancelled.' },
    ],
  },
  {
    id: 'ORD-9839',
    buyer: 'Bikash Shrestha',
    phone: '9841000002',
    amount: 8200,
    currency: 'Rs.',
    verification: 'confirmed',
    dispatch: 'Shipped',
    created: '2026-12-20 09:40',
    address: 'Suryabinayak-6, Near Bus Stop',
    city: 'Bhaktapur',
    risk: 'Medium',
    score: 75,
    items: [
      { name: 'Wireless Noise-Cancelling Headphones', qty: 1, price: 6500 },
      { name: 'Braided USB-C Fast Cable', qty: 2, price: 850 },
    ],
    events: [
      { time: 'Dec 20, 2026 • 11:30 AM', title: 'Dispatched via Courier', desc: 'Handed over to Nepal Can Move (Tracking #NCM-4412)' },
      { time: 'Dec 20, 2026 • 09:45 AM', title: 'Order Confirmed by Buyer', desc: 'Customer replied "YES" via automated WhatsApp verification' },
      { time: 'Dec 20, 2026 • 09:41 AM', title: 'AI Risk Score Passed (18/100)', desc: 'Low RTO probability; clean delivery history across network' },
      { time: 'Dec 20, 2026 • 09:40 AM', title: 'Order Created', desc: 'COD order placed via Storefront Checkout' },
    ],
  },
  {
    id: 'ORD-9838',
    buyer: 'Nisha Karki',
    phone: '9841000003',
    amount: 18900,
    currency: 'Rs.',
    verification: 'unconfirmed',
    dispatch: 'Pending',
    created: '2026-12-19 18:22',
    address: 'Lakeside-5',
    city: 'Pokhara',
    risk: 'High',
    score: 95,
    items: [{ name: 'Order Item', qty: 1, price: 18900 }],
    events: [
      { time: 'Dec 19, 2026 • 18:22 PM', title: 'Order Created', desc: 'COD order placed via Storefront Checkout' },
    ],
  },
  {
    id: 'ORD-9837',
    buyer: 'Ramesh Adhikari',
    phone: '9841000004',
    amount: 4200,
    currency: 'Rs.',
    verification: 'confirmed',
    dispatch: 'Delivered',
    created: '2026-12-19 16:05',
    address: 'Tinkune-2',
    city: 'Kathmandu',
    risk: 'High',
    score: 95,
    items: [{ name: 'Order Item', qty: 1, price: 4200 }],
    events: [
      { time: 'Dec 19, 2026 • 16:05 PM', title: 'Order Created', desc: 'COD order placed via Storefront Checkout' },
      { time: 'Dec 20, 2026 • 01:30 PM', title: 'Delivered', desc: 'The order was delivered.' },
    ],
  },
  {
    id: 'ORD-9836',
    buyer: 'Sita Gurung',
    phone: '9841000005',
    amount: 9600,
    currency: 'Rs.',
    verification: 'unconfirmed',
    dispatch: 'Pending',
    created: '2026-12-19 14:10',
    address: 'New Road-4',
    city: 'Pokhara',
    risk: 'High',
    score: 95,
    items: [{ name: 'Order Item', qty: 1, price: 9600 }],
    events: [{ time: 'Dec 19, 2026 • 14:10 PM', title: 'Order Created', desc: 'COD order placed via Storefront Checkout' }],
  },
  {
    id: 'ORD-9835',
    buyer: 'Aarav Thapa',
    phone: '9841000006',
    amount: 12100,
    currency: 'Rs.',
    verification: 'confirmed',
    dispatch: 'Shipped',
    created: '2026-12-18 11:50',
    address: 'Dhulikhel-3',
    city: 'Kavrepalanchok',
    risk: 'High',
    score: 95,
    items: [{ name: 'Order Item', qty: 1, price: 12100 }],
    events: [
      { time: 'Dec 18, 2026 • 11:50 AM', title: 'Order Created', desc: 'COD order placed via Storefront Checkout' },
      { time: 'Dec 18, 2026 • 02:00 PM', title: 'Dispatched', desc: 'The order was handed to the courier.' },
    ],
  },
];

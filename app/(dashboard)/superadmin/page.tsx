"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Bell,
  ChevronDown,
  Banknote,
  Megaphone,
  Search,
  BarChart3,
  Users,
  type LucideIcon,
} from "lucide-react";


type Tone = "up" | "down" | "warn" | "muted";
type Metric = { label: string; value: string; note: string; tone: Tone; icon: LucideIcon };



const  metrics: Metric[] = [
  { label: "Active users", value: "1,247", note: "+12.4%", tone: "up", icon: Users },
  { label: "Trial users", value: "89", note: "12 this week", tone: "muted", icon: Users },
  { label: "MRR", value: "Rs 62,350", note: "+12.4% MoM", tone: "up", icon: Megaphone },
  { label: "ARPU", value: "Rs 49.96", note: "-2.30% MoM", tone: "down", icon: Banknote },
  { label: "Churn rate", value: "2.1%", note: "-0.3% MoM", tone: "up", icon: BarChart3 },
  { label: "Failed payments", value: "7", note: "3 retrying", tone: "warn", icon: Users },
  { label: "Canceled", value: "34", note: "This month", tone: "down", icon: Megaphone },
  { label: "YoY growth", value: "68.2%", note: "vs last year", tone: "muted", icon: Banknote },
];

const toneClass: Record<Tone, string> = {
  up: "text-green-700 dark:text-green-400",
  down: "text-red-600 dark:text-red-400",
  warn: "text-amber-600 dark:text-amber-400",
  muted: "text-slate-400",
};

const revenue = [
  17, 21, 5, 33, 78, 42, 96, 66, 92, 95, 97, 97,
].map((value, i) => ({
  month: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i],
  value,
}));

const plans = [
  { name: "Solo", value: 27300, color: "#15803d" },
  { name: "Team", value: 35050, color: "#2563eb" },
];

const growth = [
  { month: "Jan", users: 62 },
  { month: "Feb", users: 70 },
  { month: "Mar", users: 74 },
  { month: "Apr", users: 80 },
  { month: "May", users: 91 },
  { month: "Jun", users: 89 },
];

const card =
  "rounded-md border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Sidebar */}
      
      {/* Main */}
      <main className="min-w-0 flex-1 px-5 pb-7 pt-4">
        <header className="mb-5 flex items-center justify-between gap-3">
          <label className="relative w-full max-w-[330px]">
            <span className="sr-only">Search users and invoices</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              placeholder="Search users, invoices..."
              className="w-full rounded-md border border-slate-200 bg-white py-2 pl-8 pr-3 text-xs outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-800 dark:bg-slate-900"
            />
          </label>
          <div className="flex items-center gap-3">
            <button aria-label="Notifications" className="relative text-slate-500">
              <Bell className="h-4 w-4" />
              <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-amber-400" />
            </button>
            <button className="flex items-center gap-2 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold dark:border-slate-800 dark:bg-slate-900">
              <span className="grid h-[22px] w-[22px] place-items-center rounded-full bg-blue-600 text-[8px] text-white">
                AU
              </span>
              <span className="hidden sm:inline">Super Admin</span>
              <ChevronDown className="h-3 w-3 text-slate-400" />
            </button>
          </div>
        </header>

        <h1 className="mb-1 text-[23px] font-semibold">Overview</h1>
        <p className="mb-5 text-xs text-slate-400">Your command center — key metrics at a glance.</p>

        {/* Metric cards */}
        <section aria-label="Key metrics" className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map(({ label, value, note, tone, icon: Icon }) => (
            <div key={label} className={card}>
              <div className="flex items-start justify-between text-[10px] uppercase tracking-wide text-slate-400">
                <span>{label}</span>
                <Icon className="h-3.5 w-3.5 text-blue-600" aria-hidden />
              </div>
              <div className="mb-1 mt-2 text-[21px]">{value}</div>
              <div className={`text-[10px] ${toneClass[tone]}`}>{note}</div>
            </div>
          ))}
        </section>

        {/* Line + donut */}
        <section className="mb-4 grid gap-4 lg:grid-cols-[1.9fr_1fr]">
          <div className={card}>
            <h2 className="mb-3 text-sm font-semibold">Revenue over time</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenue} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                  <CartesianGrid stroke="#94a3b8" strokeOpacity={0.25} vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#8a94a6" }} tickLine={false} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: "#8a94a6" }} tickLine={false} />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#8fa8d6" strokeWidth={1.8} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className={card}>
            <h2 className="mb-3 text-sm font-semibold">MRR by plan</h2>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={plans} dataKey="value" nameKey="name" innerRadius="58%" outerRadius="85%" stroke="none">
                    {plans.map((p) => (
                      <Cell key={p.name} fill={p.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => `Rs ${Number(v).toLocaleString()}`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="mt-2 flex justify-center gap-5 text-[11px]">
              {plans.map((p) => (
                <li key={p.name} className="flex items-center gap-1.5">
                  <span className="h-[7px] w-[7px] rounded-full" style={{ background: p.color }} />
                  {p.name} <b>Rs {p.value.toLocaleString()}</b>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Bar chart */}
        <section className={card}>
          <h2 className="mb-3 text-sm font-semibold">User growth</h2>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={growth} margin={{ top: 8, right: 8, left: -16, bottom: 0 }} barCategoryGap="4%">
                <CartesianGrid stroke="#94a3b8" strokeOpacity={0.3} strokeDasharray="3 3" />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#8a94a6" }} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: "#8a94a6" }} tickLine={false} />
                <Tooltip cursor={{ fill: "rgba(148,163,184,.15)" }} />
                <Bar dataKey="users" fill="#2563eb" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </main>
    </div>
  );
}
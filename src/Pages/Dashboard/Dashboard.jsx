import { useEffect, useState } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts';

import dashboardAPI from '../Dashboard/DashboardAPI';

const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const CLOSED_SERVICE_STATUSES = ['completed'];


function Dashboard() {
  const [billings, setBillings] = useState([]);
  const [apartments, setApartments] = useState([]);
  const [services, setServices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  async function fetchDashboardData() {
    try {
      setIsLoading(true);
      setError(null);

      const [billingData, apartmentData, serviceData] = await Promise.all([
        dashboardAPI.getAllBillings(),
        dashboardAPI.getAllApartments(),
        dashboardAPI.getAllServices(),
      ]);

      setBillings(billingData);
      setApartments(apartmentData);
      setServices(serviceData);
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
      setError('Xogta dashboard-ka lama soo gelin karin. Fadlan isku day mar kale.');
    } finally {
      setIsLoading(false);
    }
  }

  if (isLoading) {
    return <div className="p-8 text-center text-slate-500">Loading dashboard...</div>;
  }

  if (error) {
    return <div className="p-8 text-center text-rose-600">{error}</div>;
  }

  // ---------- Billing-based stats ----------
  const isPaid = (b) => b.status?.toLowerCase() === 'paid';
  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();

  const revenueForMonth = (month, year) =>
    billings
      .filter((b) => {
        const d = new Date(b.dueDate);
        return isPaid(b) && d.getMonth() === month && d.getFullYear() === year;
      })
      .reduce((sum, b) => sum + b.amount, 0);

  const totalRevenue = revenueForMonth(currentMonth, currentYear);

  const lastMonthDate = new Date(currentYear, currentMonth - 1, 1);
  const lastMonthRevenue = revenueForMonth(lastMonthDate.getMonth(), lastMonthDate.getFullYear());

  const revenueTrend =
    lastMonthRevenue > 0
      ? Math.round(((totalRevenue - lastMonthRevenue) / lastMonthRevenue) * 100)
      : null;

  const pendingPayments = billings
    .filter((b) => !isPaid(b))
    .reduce((sum, b) => sum + b.amount, 0);

  const financialOverview = Array.from({ length: 6 }).map((_, index) => {
    const targetDate = new Date(currentYear, currentMonth - (5 - index), 1);
    return {
      month: MONTH_LABELS[targetDate.getMonth()],
      revenue: revenueForMonth(targetDate.getMonth(), targetDate.getFullYear()),
    };
  });

  // ---------- Apartment-based stats ----------
  const totalUnits = apartments.length;
  const occupiedUnits = apartments.filter((a) => a.status?.toLowerCase() === 'occupied').length;
  const vacantUnits = apartments.filter((a) => a.status?.toLowerCase() === 'vacant').length;

  const occupancyRate = totalUnits > 0 ? Math.round((occupiedUnits / totalUnits) * 100) : 0;
  const vacantRate = totalUnits > 0 ? Math.round((vacantUnits / totalUnits) * 100) : 0;

  const occupancyData = [
    { name: 'Occupied', value: occupiedUnits || 0.0001, color: '#10b981' },
    { name: 'Vacant', value: vacantUnits, color: '#94a3b8' },
  ];

  // ---------- Service request stats ----------
  const pendingServiceRequests = services.filter((s) => s.status?.toLowerCase() === 'pending');
  const inProgressServiceRequests = services.filter((s) => s.status?.toLowerCase() === 'in-progress');
  const activeServiceRequests = [...pendingServiceRequests, ...inProgressServiceRequests];

  // ---------- Recent activity (approximate — no createdAt on backend yet) ----------
  const recentActivity = [
    ...services
      .slice(-3)
      .reverse()
      .map((s) => ({
        id: `service-${s.id}`,
        text: `Service request: ${s.issueTitile}`,
        status: s.status,
      })),
    ...billings
      .slice(-3)
      .reverse()
      .map((b) => ({
        id: `billing-${b.billingId}`,
        text: `Invoice: ${b.description}`,
        status: b.status,
      })),
  ].slice(0, 5);

  return (
    <div className="p-5 md:p-8">
      <div className="mb-6 flex items-center gap-2 text-sm text-slate-400">
        <span>App</span>
        <span>›</span>
        <span className="font-medium text-slate-700">Dashboard</span>
      </div>

      <div className="grid gap-5 md:grid-cols-4">
        <StatCard
          icon="$"
          iconBg="bg-emerald-500"
          title="Total Revenue"
          value={`$${totalRevenue.toLocaleString()}`}
          subtitle="Current month earnings"
          trend={revenueTrend}
        />
        <StatCard
          icon="🏠"
          iconBg="bg-blue-500"
          title="Occupancy Rate"
          value={`${occupancyRate}%`}
          subtitle={`${occupiedUnits} Units occupied`}
        />
        <StatCard
          icon="🔧"
          iconBg="bg-amber-500"
          title="Service Requests"
          value={activeServiceRequests.length}
          subtitle="Requires attention"
        />
        <StatCard
          icon="⚡"
          iconBg="bg-rose-500"
          title="Pending Payments"
          value={`$${pendingPayments.toLocaleString()}`}
          subtitle="Overdue invoices"
        />
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">Financial Overview</h2>
            <span className="text-sm text-slate-400">Last 6 Months</span>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={financialOverview}>
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" axisLine={false} tickLine={false} stroke="#94a3b8" />
              <YAxis axisLine={false} tickLine={false} stroke="#94a3b8" />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#10b981"
                strokeWidth={3}
                fill="url(#revenueGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-slate-900">Occupancy Status</h2>
          <div className="relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={occupancyData}
                  dataKey="value"
                  innerRadius={70}
                  outerRadius={95}
                  startAngle={90}
                  endAngle={-270}
                >
                  {occupancyData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute flex flex-col items-center">
              <span className="text-3xl font-extrabold text-slate-900">{occupancyRate}%</span>
              <span className="text-sm text-slate-400">Occupied</span>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <LegendRow color="bg-emerald-500" label="Occupied" value={`${occupancyRate}%`} />
            <LegendRow color="bg-slate-400" label="Vacant" value={`${vacantRate}%`} />
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-bold text-slate-900">Recent Activity</h2>
        {recentActivity.length === 0 ? (
          <p className="text-sm text-slate-400">No recent activity.</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {recentActivity.map((item) => (
              <li key={item.id} className="flex items-center justify-between py-3">
                <span className="text-sm text-slate-700">{item.text}</span>
                <span className="text-xs font-medium text-slate-400">{item.status}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function StatCard({ icon, iconBg, title, value, subtitle, trend }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl text-lg text-white ${iconBg}`}>
          {icon}
        </div>
        {trend !== null && trend !== undefined && (
          <span
            className={`rounded-full px-2 py-1 text-xs font-semibold ${
              trend >= 0 ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'
            }`}
          >
            {trend >= 0 ? '↗' : '↘'} {Math.abs(trend)}%
          </span>
        )}
      </div>
      <div className="mt-4 text-2xl font-extrabold text-slate-900">{value}</div>
      <div className="mt-1 text-sm font-medium text-slate-600">{title}</div>
      <div className="text-xs text-slate-400">{subtitle}</div>
    </div>
  );
}

function LegendRow({ color, label, value }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <div className="flex items-center gap-2">
        <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
        <span className="text-slate-600">{label}</span>
      </div>
      <span className="font-semibold text-slate-900">{value}</span>
    </div>
  );
}

export default Dashboard;
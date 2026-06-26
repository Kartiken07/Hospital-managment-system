import { useState, useEffect } from 'react';
import { DollarSign, CreditCard, AlertCircle, TrendingUp, Clock, CheckCircle } from 'lucide-react';
import { AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Card, CardHeader, CardContent } from '../../components/ui/Card';
import { StatsCard } from '../../components/dashboard/StatsCard';
import { Button } from '../../components/ui/Button';

const recentInvoices = [
  { id: 'INV-024', patient: 'John Smith', amount: 621.30, status: 'paid', method: 'Insurance', date: '2024-06-25' },
  { id: 'INV-023', patient: 'Emily Davis', amount: 1471.50, status: 'partial', method: 'Card', date: '2024-06-24', paid: 700 },
  { id: 'INV-022', patient: 'Robert Johnson', amount: 659.45, status: 'pending', method: 'UPI', date: '2024-06-23' },
  { id: 'INV-021', patient: 'Maria Garcia', amount: 279.59, status: 'paid', method: 'Cash', date: '2024-06-25' },
  { id: 'INV-020', patient: 'David Wilson', amount: 890.00, status: 'pending', method: 'Insurance', date: '2024-06-22' },
];

const overduePayments = [
  { patient: 'Michael Brown', amount: 450.00, daysOverdue: 15, phone: '+1 555-0601' },
  { patient: 'Sarah Lee', amount: 320.00, daysOverdue: 7, phone: '+1 555-0602' },
];

const statusColors: Record<string, string> = {
  paid: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
  partial: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
  pending: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400',
  overdue: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
};

const API_BASE = 'http://localhost:8080/api';

export function BillingDashboard() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    fetch(`${API_BASE}/dashboard/billing`)
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch((err) => console.error('Failed to fetch billing stats:', err));
  }, []);

  if (!stats) {
    return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div></div>;
  }

  const totalRevenue = stats?.today_revenue || 0;
  const pendingAmount = stats?.pending_amount || 0;

  const weeklyRevenue = stats?.weekly_revenue || [];
  const paymentStatusData = stats?.payment_status || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Financial Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Manage invoices, payments, and billing</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Revenue Today" value={`$${totalRevenue.toLocaleString()}`} icon={DollarSign} change="+12% from yesterday" changeType="positive" iconColor="bg-green-500" />
        <StatsCard title="Pending Amount" value={`$${pendingAmount.toLocaleString()}`} icon={Clock} change="4 invoices" changeType="negative" iconColor="bg-orange-500" />
        <StatsCard title="Overdue" value={`$${stats?.overdue_amount || 770}`} icon={AlertCircle} change="2 patients" changeType="negative" iconColor="bg-red-500" />
        <StatsCard title="Transactions" value={stats?.transactions || 12} icon={CreditCard} change="Today" changeType="neutral" iconColor="bg-blue-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
  <Card>
    <CardHeader><h3 className="font-semibold text-gray-900 dark:text-gray-100">Weekly Revenue</h3></CardHeader>
    <CardContent>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={weeklyRevenue}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="day" stroke="#9ca3af" fontSize={12} />
          <YAxis stroke="#9ca3af" fontSize={12} />
          <Tooltip />
          <Area type="monotone" dataKey="revenue" stroke="#22c55e" fill="#22c55e" fillOpacity={0.1} />
        </AreaChart>
      </ResponsiveContainer>
    </CardContent>
  </Card>
  <Card>
    <CardHeader><h3 className="font-semibold text-gray-900 dark:text-gray-100">Payment Status</h3></CardHeader>
    <CardContent>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie data={paymentStatusData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
            {paymentStatusData.map((entry, index) => (<Cell key={index} fill={entry.color} />))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </CardContent>
  </Card>
</div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">Recent Invoices</h3>
                <a href="/billing" className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">View All</a>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentInvoices.map((invoice) => (
                  <div key={invoice.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                        <DollarSign size={18} className="text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{invoice.patient}</p>
                          <span className="text-xs text-gray-400 dark:text-gray-500">{invoice.id}</span>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{invoice.method} • {invoice.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">${invoice.amount.toLocaleString()}</p>
                        {invoice.status === 'partial' && invoice.paid && (
                          <p className="text-xs text-yellow-600 dark:text-yellow-400">Paid: ${invoice.paid}</p>
                        )}
                      </div>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColors[invoice.status]}`}>
                        {invoice.status}
                      </span>
                      <Button size="sm" variant="ghost">
                        {invoice.status === 'paid' ? 'Receipt' : 'Collect'}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-red-200 dark:border-red-900/30 bg-red-50 dark:bg-red-900/10">
            <CardHeader>
              <div className="flex items-center gap-2">
                <AlertCircle size={18} className="text-red-600 dark:text-red-400" />
                <h3 className="font-semibold text-red-900 dark:text-red-300">Overdue Payments</h3>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {overduePayments.map((payment, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-900 rounded-lg transition-colors">
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{payment.patient}</p>
                      <p className="text-xs text-red-600 dark:text-red-400">{payment.daysOverdue} days overdue</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-gray-900 dark:text-gray-100">${payment.amount}</p>
                      <Button size="sm" variant="danger" className="mt-1">Call</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Quick Actions</h3>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <a href="/billing" className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                  <CreditCard size={18} className="text-blue-600 dark:text-blue-400" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">Create Invoice</span>
                </a>
                <a href="/billing" className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                  <CheckCircle size={18} className="text-green-600 dark:text-green-400" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">Record Payment</span>
                </a>
                <a href="/billing" className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                  <TrendingUp size={18} className="text-purple-600 dark:text-purple-400" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">Revenue Report</span>
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

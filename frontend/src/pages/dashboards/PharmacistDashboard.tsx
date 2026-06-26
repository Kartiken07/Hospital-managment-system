import { useState, useEffect } from 'react';
import { Pill, AlertTriangle, CheckCircle, Package, TrendingDown } from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Card, CardHeader, CardContent } from '../../components/ui/Card';
import { StatsCard } from '../../components/dashboard/StatsCard';
import { Button } from '../../components/ui/Button';

const pendingPrescriptions = [
  { id: '1', patient: 'John Smith', doctor: 'Dr. Wilson', medications: ['Lisinopril 10mg', 'Aspirin 81mg'], time: '09:30 AM', status: 'dispensing' },
  { id: '2', patient: 'Emily Davis', doctor: 'Dr. Chen', medications: ['Sumatriptan 50mg'], time: '10:00 AM', status: 'ready' },
  { id: '3', patient: 'Robert Johnson', doctor: 'Dr. Park', medications: ['Ibuprofen 400mg', 'Cyclobenzaprine 5mg'], time: '10:15 AM', status: 'pending' },
  { id: '4', patient: 'Maria Garcia', doctor: 'Dr. Brown', medications: ['Metformin 500mg'], time: '10:30 AM', status: 'pending' },
];

const lowStock = [
  { name: 'Amoxicillin 500mg', current: 15, minimum: 50, expiry: '2024-12-15' },
  { name: 'Metformin 500mg', current: 20, minimum: 40, expiry: '2025-03-20' },
  { name: 'Lisinopril 10mg', current: 25, minimum: 50, expiry: '2025-06-10' },
];

const dispensedToday = [
  { patient: 'David Wilson', medication: 'Paracetamol 500mg', time: '08:45 AM' },
  { patient: 'Sarah Lee', medication: 'Cetirizine 10mg', time: '09:00 AM' },
  { patient: 'Michael Brown', medication: 'Omeprazole 20mg', time: '09:15 AM' },
];

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
  dispensing: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
  ready: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
};

const API_BASE = 'http://localhost:8080/api';

export function PharmacistDashboard() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    fetch(`${API_BASE}/dashboard/pharmacist`)
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch((err) => console.error('Failed to fetch pharmacist stats:', err));
  }, []);

  if (!stats) {
    return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div></div>;
  }

  const dispensedByType = stats?.dispensed_by_type || [];
  const prescriptionStatusData = stats?.prescription_status || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Pharmacy Overview</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Manage prescriptions and medication inventory</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Pending Prescriptions" value={stats?.pending_prescriptions || 6} icon={Pill} change="2 ready for pickup" changeType="neutral" iconColor="bg-orange-500" />
        <StatsCard title="Dispensed Today" value={stats?.total_dispensed || 18} icon={CheckCircle} change="+4 from yesterday" changeType="positive" iconColor="bg-green-500" />
        <StatsCard title="Low Stock Items" value="3" icon={TrendingDown} change="Reorder needed" changeType="negative" iconColor="bg-red-500" />
        <StatsCard title="Expiring Soon" value="2" icon={AlertTriangle} change="Within 30 days" changeType="negative" iconColor="bg-orange-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
  <Card>
    <CardHeader><h3 className="font-semibold text-gray-900 dark:text-gray-100">Dispensed by Category (This Week)</h3></CardHeader>
    <CardContent>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={dispensedByType}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="type" stroke="#9ca3af" fontSize={12} />
          <YAxis stroke="#9ca3af" fontSize={12} />
          <Tooltip />
          <Bar dataKey="count" fill="#22c55e" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </CardContent>
  </Card>
  <Card>
    <CardHeader><h3 className="font-semibold text-gray-900 dark:text-gray-100">Prescription Queue Status</h3></CardHeader>
    <CardContent>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie data={prescriptionStatusData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
            {prescriptionStatusData.map((entry, index) => (<Cell key={index} fill={entry.color} />))}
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
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">Prescription Queue</h3>
                <div className="flex gap-2">
                  <Button size="sm" variant="ghost">All</Button>
                  <Button size="sm" variant="ghost">Pending</Button>
                  <Button size="sm" variant="ghost">Ready</Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {pendingPrescriptions.map((rx) => (
                  <div key={rx.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                        <Pill size={18} className="text-green-600 dark:text-green-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{rx.patient}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{rx.doctor}</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {rx.medications.map((med, i) => (
                            <span key={i} className="px-2 py-0.5 bg-white dark:bg-gray-700 rounded text-xs text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-600">{med}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColors[rx.status]}`}>
                          {rx.status}
                        </span>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{rx.time}</p>
                      </div>
                      <Button size="sm">
                        {rx.status === 'pending' ? 'Dispense' : rx.status === 'dispensing' ? 'Complete' : 'Notify'}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">Low Stock Alert</h3>
                <Package size={16} className="text-gray-400 dark:text-gray-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {lowStock.map((item, index) => (
                  <div key={index} className="p-3 bg-red-50 dark:bg-red-900/10 rounded-lg border border-red-100 dark:border-red-900/30 transition-colors">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{item.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Exp: {item.expiry}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-red-600 dark:text-red-400">{item.current} left</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Min: {item.minimum}</p>
                      </div>
                    </div>
                  </div>
                ))}
                <Button variant="danger" size="sm" className="w-full">Reorder All</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Dispensed Today</h3>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {dispensedToday.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg transition-colors">
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{item.medication}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{item.patient}</p>
                    </div>
                    <span className="text-xs text-gray-500 dark:text-gray-400">{item.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

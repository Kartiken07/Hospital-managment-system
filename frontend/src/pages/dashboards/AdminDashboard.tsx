import { useState, useEffect } from 'react';
import { Users, Stethoscope, Calendar, CreditCard, AlertTriangle, TrendingUp, Activity, Clock } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { StatsCard } from '../../components/dashboard/StatsCard';
import { Card, CardHeader, CardContent } from '../../components/ui/Card';

const API_BASE = 'http://localhost:8080/api';

const recentAppointments = [
  { id: '1', patient: 'John Smith', doctor: 'Dr. Sarah Wilson', time: '10:00 AM', status: 'scheduled', department: 'Cardiology' },
  { id: '2', patient: 'Emily Davis', doctor: 'Dr. Michael Chen', time: '11:30 AM', status: 'completed', department: 'Neurology' },
  { id: '3', patient: 'Robert Johnson', doctor: 'Dr. Lisa Park', time: '02:00 PM', status: 'scheduled', department: 'Orthopedics' },
  { id: '4', patient: 'Maria Garcia', doctor: 'Dr. James Brown', time: '03:30 PM', status: 'cancelled', department: 'Pediatrics' },
];

const emergencyAlerts = [
  { id: '1', patient: 'Critical Case #1234', severity: 'critical', time: '5 min ago', status: 'In Treatment' },
  { id: '2', patient: 'Trauma Alert #1233', severity: 'high', time: '15 min ago', status: 'En Route' },
];

const statusColors: Record<string, string> = {
  scheduled: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
  completed: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
  cancelled: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
  critical: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
  high: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400',
};

export function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    fetch(`${API_BASE}/dashboard/admin`)
      .then((res) => res.json())
      .then(setStats)
      .catch(console.error);
  }, []);

  if (!stats) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Operations Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Welcome back. Here's the hospital overview.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Total Patients" value={stats?.total_patients?.toLocaleString() || '0'} icon={Users} change="+12% from last month" changeType="positive" iconColor="bg-blue-500" />
        <StatsCard title="Active Doctors" value={String(stats?.active_doctors ?? 0)} icon={Stethoscope} change="3 on leave today" changeType="neutral" iconColor="bg-green-500" />
        <StatsCard title="Today's Appointments" value={String(stats?.today_appointments ?? 0)} icon={Calendar} change="8 pending confirmations" changeType="neutral" iconColor="bg-purple-500" />
        <StatsCard title="Revenue This Month" value={`$${stats?.total_revenue?.toLocaleString() || '0'}`} icon={CreditCard} change="+8.2% from last month" changeType="positive" iconColor="bg-orange-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <StatsCard title="Emergency Cases" value={String(stats?.emergency_count ?? 0)} icon={AlertTriangle} change="1 critical" changeType="negative" iconColor="bg-red-500" />
        <StatsCard title="Occupancy Rate" value={`${stats?.occupancy_rate ?? 0}%`} icon={Activity} change={`${stats?.occupied_beds ?? 0}/${stats?.total_beds ?? 0} beds occupied`} changeType="neutral" iconColor="bg-teal-500" />
        <StatsCard title="Avg. Wait Time" value="12 min" icon={Clock} change="-3 min improvement" changeType="positive" iconColor="bg-indigo-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><h3 className="font-semibold text-gray-900 dark:text-gray-100">Revenue Trend</h3></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={stats?.revenue_by_month || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                <YAxis stroke="#9ca3af" fontSize={12} />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="revenue" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.1} />
                <Area type="monotone" dataKey="expenses" stroke="#f97316" fill="#f97316" fillOpacity={0.1} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><h3 className="font-semibold text-gray-900 dark:text-gray-100">Appointments by Department</h3></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={stats?.department_data || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
                <YAxis stroke="#9ca3af" fontSize={12} />
                <Tooltip />
                <Bar dataKey="appointments" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Recent Appointments</h3>
              <a href="/appointments" className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">View All</a>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentAppointments.map((apt) => (
                <div key={apt.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-blue-700 dark:text-blue-400">
                        {apt.patient.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{apt.patient}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{apt.doctor} • {apt.department}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${statusColors[apt.status]}`}>
                      {apt.status}
                    </span>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{apt.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Emergency Alerts</h3>
              <a href="/emergency" className="text-sm text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300">View All</a>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {emergencyAlerts.map((alert) => (
                <div key={alert.id} className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/10 rounded-lg border border-red-100 dark:border-red-900/30">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
                      <AlertTriangle size={18} className="text-red-600 dark:text-red-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{alert.patient}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{alert.time}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${statusColors[alert.severity]}`}>
                      {alert.severity}
                    </span>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{alert.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">Department Performance</h3>
            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <TrendingUp size={16} />
              <span>Last 30 days</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {(stats?.department_data || []).map((dept: any) => (
              <div key={dept.name} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg transition-colors">
                <p className="font-medium text-gray-900 dark:text-gray-100">{dept.name}</p>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-1">{dept.appointments}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">appointments</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><h3 className="font-semibold text-gray-900 dark:text-gray-100">Appointment Status Distribution</h3></CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={stats?.appointment_status || []} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {(stats?.appointment_status || []).map((entry: any, index: number) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { Calendar, Users, Clock, CheckCircle, AlertCircle, Search, Plus } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Card, CardHeader, CardContent } from '../../components/ui/Card';
import { StatsCard } from '../../components/dashboard/StatsCard';
import { Button } from '../../components/ui/Button';

const todaySchedule = [
  { id: '1', time: '09:00', patient: 'John Smith', doctor: 'Dr. Wilson', type: 'Follow-up', status: 'checked_in', department: 'Cardiology' },
  { id: '2', time: '09:30', patient: 'Emily Davis', doctor: 'Dr. Chen', type: 'Consultation', status: 'checked_in', department: 'Neurology' },
  { id: '3', time: '10:00', patient: 'Robert Johnson', doctor: 'Dr. Park', type: 'New Patient', status: 'waiting', department: 'Orthopedics' },
  { id: '4', time: '10:30', patient: 'Maria Garcia', doctor: 'Dr. Brown', type: 'Follow-up', status: 'scheduled', department: 'Pediatrics' },
  { id: '5', time: '11:00', patient: 'David Wilson', doctor: 'Dr. Sharma', type: 'Consultation', status: 'scheduled', department: 'Dermatology' },
  { id: '6', time: '14:00', patient: 'Sarah Lee', doctor: 'Dr. Wilson', type: 'Annual Physical', status: 'scheduled', department: 'Cardiology' },
];

const checkIns = [
  { patient: 'John Smith', time: '08:55', type: 'Insurance verified', status: 'complete' },
  { patient: 'Emily Davis', time: '09:20', type: 'Co-payment collected', status: 'complete' },
];

const walkIns = [
  { name: 'Michael Brown', reason: 'Sore throat', severity: 'low', waitTime: '15 min' },
  { name: 'Lisa Anderson', reason: 'Headache', severity: 'medium', waitTime: '25 min' },
];

const statusColors: Record<string, string> = {
  checked_in: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
  waiting: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
  scheduled: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
  completed: 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400',
};

const severityColors: Record<string, string> = {
  low: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
  medium: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
  high: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
};

const API_BASE = 'http://localhost:8080/api';

export function ReceptionistDashboard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    fetch(`${API_BASE}/dashboard/receptionist`)
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch((err) => console.error('Failed to fetch receptionist stats:', err));
  }, []);

  if (!stats) {
    return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div></div>;
  }

  const hourlyCheckIns = stats?.hourly_checkins || [];
  const appointmentTypeData = stats?.appointment_types || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Front Desk Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage appointments and patient check-ins</p>
        </div>
        <Button>
          <Plus size={18} className="mr-2" /> New Appointment
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Today's Appointments" value={stats?.today_appointments || 24} icon={Calendar} change="6 checked in" changeType="positive" iconColor="bg-blue-500" />
        <StatsCard title="Checked In" value={stats?.checked_in || 8} icon={CheckCircle} change="3 in progress" changeType="positive" iconColor="bg-green-500" />
        <StatsCard title="Waiting" value={stats?.waiting || 4} icon={Clock} change="Avg wait: 12 min" changeType="neutral" iconColor="bg-orange-500" />
        <StatsCard title="Walk-ins" value={2} icon={Users} change="1 urgent" changeType="neutral" iconColor="bg-purple-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
  <Card>
    <CardHeader><h3 className="font-semibold text-gray-900 dark:text-gray-100">Hourly Check-ins</h3></CardHeader>
    <CardContent>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={hourlyCheckIns}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="hour" stroke="#9ca3af" fontSize={12} />
          <YAxis stroke="#9ca3af" fontSize={12} />
          <Tooltip />
          <Bar dataKey="checkIns" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </CardContent>
  </Card>
  <Card>
    <CardHeader><h3 className="font-semibold text-gray-900 dark:text-gray-100">Appointment Types</h3></CardHeader>
    <CardContent>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie data={appointmentTypeData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
            {appointmentTypeData.map((entry, index) => (<Cell key={index} fill={entry.color} />))}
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
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">Today's Schedule</h3>
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 pr-4 py-1.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm w-48 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {todaySchedule.map((apt) => (
                  <div key={apt.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="text-center min-w-[60px]">
                        <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{apt.time}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{apt.department}</p>
                      </div>
                      <div className="w-px h-10 bg-gray-300 dark:bg-gray-600" />
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{apt.patient}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{apt.doctor} • {apt.type}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColors[apt.status]}`}>
                        {apt.status.replace('_', ' ')}
                      </span>
                      {apt.status === 'waiting' && (
                        <Button size="sm">Check In</Button>
                      )}
                      {apt.status === 'checked_in' && (
                        <Button size="sm" variant="secondary">Bill</Button>
                      )}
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
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Recent Check-ins</h3>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {checkIns.map((checkin, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/10 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{checkin.patient}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{checkin.type}</p>
                    </div>
                    <span className="text-xs text-gray-500 dark:text-gray-400">{checkin.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">Walk-in Queue</h3>
                <Button size="sm" variant="ghost">
                  <Plus size={14} /> Add
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {walkIns.length === 0 ? (
                  <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">No walk-ins waiting</p>
                ) : (
                  walkIns.map((walkin, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg transition-colors">
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{walkin.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{walkin.reason}</p>
                      </div>
                      <div className="text-right">
                        <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${severityColors[walkin.severity]}`}>
                          {walkin.severity}
                        </span>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{walkin.waitTime}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Quick Actions</h3>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2">
                <a href="/patients" className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-sm text-gray-700 dark:text-gray-300 transition-colors">
                  <Users size={16} className="text-blue-600 dark:text-blue-400" /> Register Patient
                </a>
                <a href="/appointments" className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-sm text-gray-700 dark:text-gray-300 transition-colors">
                  <Calendar size={16} className="text-purple-600 dark:text-purple-400" /> Book Appt
                </a>
                <a href="/billing" className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-sm text-gray-700 dark:text-gray-300 transition-colors">
                  <AlertCircle size={16} className="text-orange-600 dark:text-orange-400" /> Payments
                </a>
                <a href="/emergency" className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-sm text-gray-700 dark:text-gray-300 transition-colors">
                  <AlertCircle size={16} className="text-red-600 dark:text-red-400" /> Emergency
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

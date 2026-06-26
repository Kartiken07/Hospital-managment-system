import { useState, useEffect } from 'react';
import { Users, Calendar, Pill, Clock, FileText, AlertTriangle, ChevronRight, Activity } from 'lucide-react';
import { Card, CardHeader, CardContent } from '../../components/ui/Card';
import { StatsCard } from '../../components/dashboard/StatsCard';
import { Button } from '../../components/ui/Button';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const todayPatients = [
  { id: '1', name: 'John Smith', time: '09:00', reason: 'Follow-up - Hypertension', status: 'completed', vitals: 'BP: 138/88' },
  { id: '2', name: 'Emily Davis', time: '09:30', reason: 'Migraine evaluation', status: 'completed', vitals: 'BP: 120/78' },
  { id: '3', name: 'Robert Johnson', time: '10:00', reason: 'Back pain consultation', status: 'in_progress', vitals: 'BP: 130/85' },
  { id: '4', name: 'Maria Garcia', time: '10:30', reason: 'Diabetes management', status: 'waiting', vitals: '--' },
  { id: '5', name: 'David Wilson', time: '11:00', reason: 'Post-surgery checkup', status: 'waiting', vitals: '--' },
  { id: '6', name: 'Sarah Lee', time: '14:00', reason: 'Annual physical', status: 'scheduled', vitals: '--' },
];

const pendingPrescriptions = [
  { patient: 'John Smith', medication: 'Lisinopril 10mg', date: '2024-06-25' },
  { patient: 'Emily Davis', medication: 'Sumatriptan 50mg', date: '2024-06-24' },
  { patient: 'Robert Johnson', medication: 'Ibuprofen 400mg', date: '2024-06-23' },
];

const statusColors: Record<string, string> = {
  completed: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
  in_progress: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
  waiting: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
  scheduled: 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400',
};

export function DoctorDashboard() {
  const API_BASE = 'http://localhost:8080/api';
  const [stats, setStats] = useState<any>(null);
  const [patients, setPatients] = useState<any[]>([]);

  useEffect(() => {
    fetch(`${API_BASE}/dashboard/doctor`)
      .then((res) => res.json())
      .then((data) => {
        setStats(data);
        setPatients(data.recent_patients || []);
      })
      .catch((err) => console.error('Failed to fetch doctor dashboard:', err));
  }, []);

  if (!stats) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Clinical Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Your patients and appointments for today</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Today's Patients" value={String(stats?.total_patients || 0)} icon={Users} change="4 completed" changeType="positive" iconColor="bg-blue-500" />
        <StatsCard title="Appointments" value={String(stats?.today_appointments || 0)} icon={Calendar} change="2 pending" changeType="neutral" iconColor="bg-purple-500" />
        <StatsCard title="Pending Prescriptions" value={String(stats?.pending_prescriptions || 0)} icon={Pill} change="Review needed" changeType="neutral" iconColor="bg-orange-500" />
        <StatsCard title="Total Doctors" value={String(stats?.total_doctors || 0)} icon={AlertTriangle} change="Dr. Wilson on-call" changeType="neutral" iconColor="bg-red-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
  <Card>
    <CardHeader>
      <h3 className="font-semibold text-gray-900 dark:text-gray-100">Weekly Patient Load</h3>
    </CardHeader>
    <CardContent>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={stats?.weekly_patient_data || []}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="day" stroke="#9ca3af" fontSize={12} />
          <YAxis stroke="#9ca3af" fontSize={12} />
          <Tooltip />
          <Bar dataKey="patients" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </CardContent>
  </Card>

  <Card>
    <CardHeader>
      <h3 className="font-semibold text-gray-900 dark:text-gray-100">Today's Patient Status</h3>
    </CardHeader>
    <CardContent>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie data={stats?.patient_status || []} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
            {(stats?.patient_status || []).map((entry: any, index: number) => (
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">Patient Queue</h3>
                <span className="text-sm text-gray-500 dark:text-gray-400">{patients.filter(p => p.status === 'waiting').length} waiting</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {patients.map((patient) => (
                  <div key={patient.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        patient.status === 'completed' ? 'bg-green-100 dark:bg-green-900/30' :
                        patient.status === 'in_progress' ? 'bg-blue-100 dark:bg-blue-900/30' : 'bg-gray-200 dark:bg-gray-700'
                      }`}>
                        <span className={`text-sm font-medium ${
                          patient.status === 'completed' ? 'text-green-700 dark:text-green-400' :
                          patient.status === 'in_progress' ? 'text-blue-700 dark:text-blue-400' : 'text-gray-600 dark:text-gray-400'
                        }`}>
                          {patient.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{patient.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{patient.reason}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="flex items-center gap-1">
                          <Clock size={12} className="text-gray-400 dark:text-gray-500" />
                          <span className="text-sm text-gray-700 dark:text-gray-300">{patient.time}</span>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{patient.vitals}</p>
                      </div>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColors[patient.status]}`}>
                        {patient.status.replace('_', ' ')}
                      </span>
                      {patient.status === 'waiting' && (
                        <Button size="sm">Start</Button>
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
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">Pending Prescriptions</h3>
                <a href="/prescriptions" className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">View All</a>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {pendingPrescriptions.map((rx, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{rx.patient}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{rx.medication}</p>
                    </div>
                    <ChevronRight size={16} className="text-gray-400 dark:text-gray-500" />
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
                <a href="/records" className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                  <FileText size={18} className="text-blue-600 dark:text-blue-400" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">New Medical Record</span>
                </a>
                <a href="/prescriptions" className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                  <Pill size={18} className="text-green-600 dark:text-green-400" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">Write Prescription</span>
                </a>
                <a href="/appointments" className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                  <Calendar size={18} className="text-purple-600 dark:text-purple-400" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">View Schedule</span>
                </a>
                <a href="/ai-assistant" className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                  <Activity size={18} className="text-orange-600 dark:text-orange-400" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">AI Assistant</span>
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

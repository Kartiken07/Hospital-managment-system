import { useState, useEffect } from 'react';
import { Users, ClipboardCheck, AlertTriangle, Clock, Activity, Bell } from 'lucide-react';
import { Card, CardHeader, CardContent } from '../../components/ui/Card';
import { StatsCard } from '../../components/dashboard/StatsCard';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const patientVitals = [
  { id: '1', name: 'John Smith', room: '302', bp: '138/88', hr: 78, temp: 98.6, o2: 97, lastUpdated: '10 min ago', status: 'stable' },
  { id: '2', name: 'Robert Johnson', room: '305', bp: '142/92', hr: 82, temp: 99.1, o2: 96, lastUpdated: '5 min ago', status: 'monitoring' },
  { id: '3', name: 'David Wilson', room: '308', bp: '118/75', hr: 72, temp: 98.4, o2: 99, lastUpdated: '15 min ago', status: 'stable' },
  { id: '4', name: 'Maria Garcia', room: '312', bp: '155/98', hr: 92, temp: 100.2, o2: 94, lastUpdated: '2 min ago', status: 'critical' },
];

const pendingTasks = [
  { id: '1', task: 'Administer medication - Room 302', priority: 'high', time: '10:30 AM' },
  { id: '2', task: 'Vitals check - Room 305', priority: 'medium', time: '11:00 AM' },
  { id: '3', task: 'Update patient notes - Room 308', priority: 'low', time: '11:30 AM' },
  { id: '4', task: 'Assist doctor - Room 312', priority: 'high', time: '12:00 PM' },
];

const patientUpdates = [
  { patient: 'Maria Garcia', update: 'Temperature rising - 100.2°F', time: '2 min ago', type: 'alert' },
  { patient: 'John Smith', update: 'Medication administered successfully', time: '15 min ago', type: 'completed' },
  { patient: 'Robert Johnson', update: 'Patient reported dizziness', time: '30 min ago', type: 'warning' },
];

const statusColors: Record<string, string> = {
  stable: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
  monitoring: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
  critical: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
};

const priorityColors: Record<string, string> = {
  high: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
  medium: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
  low: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
};

const updateTypeColors: Record<string, string> = {
  alert: 'border-l-red-500 bg-red-50 dark:bg-red-900/10',
  warning: 'border-l-yellow-500 bg-yellow-50 dark:bg-yellow-900/10',
  completed: 'border-l-green-500 bg-green-50 dark:bg-green-900/10',
};

const API_BASE = 'http://localhost:8080/api';

export function NurseDashboard() {
  const [patients] = useState(patientVitals);
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    fetch(`${API_BASE}/dashboard/nurse`)
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch(() => setStats(null));
  }, []);

  if (!stats) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Patient Care Overview</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Monitor patient vitals and manage care tasks</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Assigned Patients" value={String(stats.total_patients ?? 8)} icon={Users} change={`${stats.critical_patients ?? 2} critical`} changeType="negative" iconColor="bg-blue-500" />
        <StatsCard title="Tasks Pending" value={String(stats.pending_tasks ?? 12)} icon={ClipboardCheck} change="4 urgent" changeType="negative" iconColor="bg-orange-500" />
        <StatsCard title="Vitals Due" value={String(stats.today_records ?? 5)} icon={Activity} change="Next in 15 min" changeType="neutral" iconColor="bg-purple-500" />
        <StatsCard title="Alerts" value={String(stats.critical_patients ?? 2)} icon={Bell} change="1 critical" changeType="negative" iconColor="bg-red-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">Patient Vitals Trend (Room 312 - Critical)</h3>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={stats.vitals_trend || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="time" stroke="#9ca3af" fontSize={12} />
                <YAxis stroke="#9ca3af" fontSize={12} />
                <Tooltip />
                <Line type="monotone" dataKey="bp" stroke="#ef4444" strokeWidth={2} dot={false} name="BP (systolic)" />
                <Line type="monotone" dataKey="hr" stroke="#3b82f6" strokeWidth={2} dot={false} name="Heart Rate" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">Task Completion Progress</h3>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={stats.task_completion || []} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" stroke="#9ca3af" fontSize={12} />
                <YAxis type="category" dataKey="task" stroke="#9ca3af" fontSize={12} width={90} />
                <Tooltip />
                <Bar dataKey="completed" fill="#22c55e" radius={[0, 6, 6, 0]} name="Completed" />
                <Bar dataKey="total" fill="#e5e7eb" radius={[0, 6, 6, 0]} name="Total" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">Patient Vitals Monitor</h3>
                <span className="text-sm text-gray-500 dark:text-gray-400">Auto-refresh: 30s</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {patients.map((patient) => (
                  <div key={patient.id} className={`p-4 rounded-lg border-l-4 ${
                    patient.status === 'critical' ? 'border-l-red-500 bg-red-50 dark:bg-red-900/10' :
                    patient.status === 'monitoring' ? 'border-l-yellow-500 bg-yellow-50 dark:bg-yellow-900/10' :
                    'border-l-green-500 bg-gray-50 dark:bg-gray-800'
                  } transition-colors`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-blue-700 dark:text-blue-400">
                            {patient.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{patient.name}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">Room {patient.room}</p>
                        </div>
                      </div>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColors[patient.status]}`}>
                        {patient.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-5 gap-4 mt-3">
                      <div className="text-center">
                        <p className="text-xs text-gray-500 dark:text-gray-400">BP</p>
                        <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{patient.bp}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-gray-500 dark:text-gray-400">HR</p>
                        <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{patient.hr}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-gray-500 dark:text-gray-400">Temp</p>
                        <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{patient.temp}°</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-gray-500 dark:text-gray-400">O2</p>
                        <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{patient.o2}%</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-gray-500 dark:text-gray-400">Updated</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">{patient.lastUpdated}</p>
                      </div>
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
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Tasks</h3>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {pendingTasks.map((task) => (
                  <div key={task.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg transition-colors">
                    <div className="flex items-center gap-3">
                      <input type="checkbox" className="rounded border-gray-300 dark:border-gray-600 dark:bg-gray-700" />
                      <div>
                        <p className="text-sm text-gray-900 dark:text-gray-100">{task.task}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{task.time}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${priorityColors[task.priority]}`}>
                      {task.priority}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Recent Updates</h3>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {patientUpdates.map((update, index) => (
                  <div key={index} className={`p-3 rounded-lg border-l-4 ${updateTypeColors[update.type]}`}>
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{update.patient}</p>
                      <span className="text-xs text-gray-500 dark:text-gray-400">{update.time}</span>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{update.update}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-blue-50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-900/30">
            <CardContent>
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle size={16} className="text-blue-600 dark:text-blue-400" />
                <span className="text-sm font-medium text-blue-800 dark:text-blue-300">Shift Info</span>
              </div>
              <p className="text-sm text-blue-700 dark:text-blue-300">Current Shift: Morning (7AM - 3PM)</p>
              <p className="text-sm text-blue-700 dark:text-blue-300">Break: 11:00 AM - 11:30 AM</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

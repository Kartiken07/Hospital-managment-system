import { useState, useEffect } from 'react';
import { FlaskConical, Clock, CheckCircle, AlertTriangle, FileText, TrendingUp } from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Card, CardHeader, CardContent } from '../../components/ui/Card';
import { StatsCard } from '../../components/dashboard/StatsCard';
import { Button } from '../../components/ui/Button';

const pendingTests = [
  { id: '1', patient: 'John Smith', test: 'Complete Blood Count (CBC)', priority: 'routine', requestedBy: 'Dr. Wilson', time: '09:30 AM', status: 'in_progress' },
  { id: '2', patient: 'Emily Davis', test: 'Lipid Panel', priority: 'routine', requestedBy: 'Dr. Chen', time: '10:00 AM', status: 'pending' },
  { id: '3', patient: 'Robert Johnson', test: 'Urine Culture', priority: 'urgent', requestedBy: 'Dr. Park', time: '10:15 AM', status: 'pending' },
  { id: '4', patient: 'Maria Garcia', test: 'Blood Glucose', priority: 'stat', requestedBy: 'Dr. Brown', time: '10:30 AM', status: 'pending' },
];

const completedToday = [
  { patient: 'David Wilson', test: 'Thyroid Panel', time: '08:45 AM', result: 'Normal' },
  { patient: 'Sarah Lee', test: 'Hemoglobin A1C', time: '09:00 AM', result: 'Elevated' },
  { patient: 'Michael Brown', test: 'Urinalysis', time: '09:15 AM', result: 'Normal' },
];

const inventoryAlerts = [
  { item: 'CBC Reagent Kit', current: 12, minimum: 20, status: 'low' },
  { item: 'Urine Test Strips', current: 45, minimum: 50, status: 'low' },
  { item: 'Blood Collection Tubes', current: 150, minimum: 100, status: 'ok' },
];

const priorityColors: Record<string, string> = {
  routine: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
  urgent: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400',
  stat: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
};

const resultColors: Record<string, string> = {
  Normal: 'text-green-600 dark:text-green-400',
  Elevated: 'text-orange-600 dark:text-orange-400',
  Abnormal: 'text-red-600 dark:text-red-400',
};

const API_BASE = 'http://localhost:8080/api';

export function LabTechDashboard() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    fetch(`${API_BASE}/dashboard/lab`)
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch((err) => console.error('Failed to fetch lab stats:', err));
  }, []);

  if (!stats) {
    return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div></div>;
  }

  const weeklyTests = stats?.weekly_tests || [];
  const testResultData = stats?.result_distribution || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Lab Operations</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Manage tests, results, and lab inventory</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Pending Tests" value={stats?.pending_tests || 8} icon={FlaskConical} change="2 urgent" changeType="negative" iconColor="bg-orange-500" />
        <StatsCard title="Completed Today" value={stats?.completed_today || 15} icon={CheckCircle} change="+3 from yesterday" changeType="positive" iconColor="bg-green-500" />
        <StatsCard title="Avg. Turnaround" value="45 min" icon={Clock} change="-5 min improvement" changeType="positive" iconColor="bg-blue-500" />
        <StatsCard title="Inventory Alerts" value="2" icon={AlertTriangle} change="Restock needed" changeType="negative" iconColor="bg-red-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
  <Card>
    <CardHeader><h3 className="font-semibold text-gray-900 dark:text-gray-100">Weekly Test Volume</h3></CardHeader>
    <CardContent>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={weeklyTests}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="day" stroke="#9ca3af" fontSize={12} />
          <YAxis stroke="#9ca3af" fontSize={12} />
          <Tooltip />
          <Bar dataKey="tests" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </CardContent>
  </Card>
  <Card>
    <CardHeader><h3 className="font-semibold text-gray-900 dark:text-gray-100">Result Distribution</h3></CardHeader>
    <CardContent>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie data={testResultData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
            {testResultData.map((entry, index) => (<Cell key={index} fill={entry.color} />))}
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
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">Pending Tests</h3>
                <div className="flex gap-2">
                  <Button size="sm" variant="ghost">All</Button>
                  <Button size="sm" variant="ghost">Urgent</Button>
                  <Button size="sm" variant="ghost">Stat</Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {pendingTests.map((test) => (
                  <div key={test.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                        <FlaskConical size={18} className="text-purple-600 dark:text-purple-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{test.test}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{test.patient} • Requested by {test.requestedBy}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${priorityColors[test.priority]}`}>
                          {test.priority}
                        </span>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{test.time}</p>
                      </div>
                      <Button size="sm">
                        {test.status === 'pending' ? 'Start' : 'Results'}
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
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Completed Today</h3>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {completedToday.map((result, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg transition-colors">
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{result.test}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{result.patient}</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-medium ${resultColors[result.result] || 'text-gray-700 dark:text-gray-300'}`}>
                        {result.result}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{result.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">Inventory Alerts</h3>
                <a href="#" className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">View All</a>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {inventoryAlerts.map((item, index) => (
                  <div key={index} className={`flex items-center justify-between p-3 rounded-lg transition-colors ${
                    item.status === 'low' ? 'bg-red-50 dark:bg-red-900/10' : 'bg-gray-50 dark:bg-gray-800'
                  }`}>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{item.item}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Min: {item.minimum}</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-bold ${item.current < item.minimum ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
                        {item.current}
                      </p>
                      {item.current < item.minimum && (
                        <Button size="sm" variant="danger" className="mt-1">Order</Button>
                      )}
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
                <a href="#" className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                  <FileText size={18} className="text-blue-600 dark:text-blue-400" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">New Test Order</span>
                </a>
                <a href="#" className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                  <TrendingUp size={18} className="text-green-600 dark:text-green-400" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">View Reports</span>
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

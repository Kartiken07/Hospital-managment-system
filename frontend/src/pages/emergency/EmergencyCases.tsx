import { useState } from 'react';
import { Plus, Search, AlertTriangle, Phone, Clock } from 'lucide-react';
import { Card, CardHeader, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Table, TableRow, TableCell } from '../../components/ui/Table';
import { Modal } from '../../components/ui/Modal';
import { EmergencyCase } from '../../types';

const mockEmergencies: EmergencyCase[] = [
  {
    id: 'EM-001', patientName: 'Unknown Male', phone: 'N/A', description: 'Chest pain, difficulty breathing. Found collapsed in lobby.',
    severity: 'critical', status: 'in_treatment', reportedAt: '2024-06-25 09:15', assignedDoctor: '1', assignedDoctorName: 'Dr. Sarah Wilson',
    notes: 'ECG shows ST elevation. Activating cardiac protocol.'
  },
  {
    id: 'EM-002', patientId: '2', patientName: 'Emily Davis', phone: '+1 555-0201', description: 'Severe allergic reaction. Swelling of face and throat.',
    severity: 'high', status: 'stabilized', reportedAt: '2024-06-25 10:30', assignedDoctor: '4', assignedDoctorName: 'Dr. James Brown',
    notes: 'Administered epinephrine. Patient responding to treatment.'
  },
  {
    id: 'EM-003', patientName: 'Child, approx 5 years', phone: 'N/A', description: 'Fall from playground equipment. Possible arm fracture.',
    severity: 'medium', status: 'arrived', reportedAt: '2024-06-25 11:45', notes: 'Parents en route. Child conscious and alert.'
  },
  {
    id: 'EM-004', patientId: '5', patientName: 'David Wilson', phone: '+1 555-0501', description: 'Car accident victim. Multiple contusions, possible concussion.',
    severity: 'high', status: 'en_route', reportedAt: '2024-06-25 12:00',
    notes: 'EMS ETA 5 minutes. Trauma team on standby.'
  },
];

const severityColors: Record<string, string> = {
  low: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
  medium: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400',
  high: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
  critical: 'bg-red-600 dark:bg-red-500 text-white',
};

const statusColors: Record<string, string> = {
  reported: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
  en_route: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400',
  arrived: 'bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400',
  in_treatment: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400',
  stabilized: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
  referred: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400',
};

export function EmergencyCases() {
  const [emergencies] = useState<EmergencyCase[]>(mockEmergencies);
  const [searchTerm, setSearchTerm] = useState('');
  const [showReportModal, setShowReportModal] = useState(false);

  const filtered = emergencies.filter(e =>
    e.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const criticalCount = emergencies.filter(e => e.severity === 'critical').length;
  const inTreatment = emergencies.filter(e => e.status === 'in_treatment').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Emergency Cases</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage emergency cases and incidents</p>
        </div>
        <Button variant="danger" onClick={() => setShowReportModal(true)}>
          <AlertTriangle size={18} className="mr-2" /> Report Emergency
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4 border-l-4 border-red-500">
          <div className="flex items-center gap-3">
            <AlertTriangle size={24} className="text-red-600 dark:text-red-400" />
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Critical Cases</p>
              <p className="text-2xl font-bold text-red-600 dark:text-red-400">{criticalCount}</p>
            </div>
          </div>
        </Card>
        <Card className="p-4 border-l-4 border-orange-500">
          <div className="flex items-center gap-3">
            <Clock size={24} className="text-orange-600 dark:text-orange-400" />
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">In Treatment</p>
              <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">{inTreatment}</p>
            </div>
          </div>
        </Card>
        <Card className="p-4 border-l-4 border-blue-500">
          <div className="flex items-center gap-3">
            <Phone size={24} className="text-blue-600 dark:text-blue-400" />
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Active</p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{emergencies.length}</p>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
              <input
                type="text"
                placeholder="Search emergencies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table headers={['Case', 'Description', 'Severity', 'Status', 'Doctor', 'Time', 'Actions']}>
            {filtered.map((emergency) => (
              <TableRow key={emergency.id}>
                <TableCell>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-gray-100">{emergency.id}</p>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{emergency.patientName}</p>
                    {emergency.phone !== 'N/A' && (
                      <p className="text-xs text-gray-500 dark:text-gray-400">{emergency.phone}</p>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <p className="text-sm text-gray-700 dark:text-gray-300 max-w-[250px] truncate">{emergency.description}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 truncate max-w-[250px]">{emergency.notes}</p>
                </TableCell>
                <TableCell>
                  <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${severityColors[emergency.severity]}`}>
                    {emergency.severity}
                  </span>
                </TableCell>
                <TableCell>
                  <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${statusColors[emergency.status]}`}>
                    {emergency.status.replace('_', ' ')}
                  </span>
                </TableCell>
                <TableCell>
                  {emergency.assignedDoctorName || (
                    <span className="text-gray-400 dark:text-gray-500 italic">Unassigned</span>
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Clock size={12} className="text-gray-400 dark:text-gray-500" />
                    <span className="text-xs text-gray-500 dark:text-gray-400">{emergency.reportedAt.split(' ')[1]}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Button variant="secondary" size="sm">Update</Button>
                </TableCell>
              </TableRow>
            ))}
          </Table>
        </CardContent>
      </Card>

      <Modal isOpen={showReportModal} onClose={() => setShowReportModal(false)} title="Report Emergency" size="lg">
        <form className="space-y-4">
          <div className="p-4 bg-red-50 dark:bg-red-900/10 rounded-lg border border-red-200 dark:border-red-900/30 transition-colors">
            <div className="flex items-center gap-2 text-red-700 dark:text-red-400">
              <AlertTriangle size={18} />
              <span className="font-medium">Emergency Reporting</span>
            </div>
            <p className="text-sm text-red-600 dark:text-red-400 mt-1">Fill in the details below to report a new emergency case.</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Patient Name</label>
              <input type="text" className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone</label>
              <input type="tel" className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
            <textarea rows={3} className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Severity</label>
              <select className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Assign Doctor</label>
              <select className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors">
                <option>Select Doctor</option>
                <option>Dr. Sarah Wilson</option>
                <option>Dr. Michael Chen</option>
                <option>Dr. Lisa Park</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Initial Notes</label>
            <textarea rows={2} className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={() => setShowReportModal(false)}>Cancel</Button>
            <Button variant="danger" onClick={() => setShowReportModal(false)}>Report Emergency</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

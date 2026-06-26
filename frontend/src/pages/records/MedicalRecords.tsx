import { useState } from 'react';
import { Plus, Search, Eye, Filter, FileText } from 'lucide-react';
import { Card, CardHeader, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Table, TableRow, TableCell } from '../../components/ui/Table';
import { Modal } from '../../components/ui/Modal';
import { MedicalRecord } from '../../types';

const mockRecords: MedicalRecord[] = [
  {
    id: '1', patientId: '1', patientName: 'John Smith', doctorId: '1', doctorName: 'Dr. Sarah Wilson',
    date: '2024-06-25', diagnosis: 'Hypertension Stage 2', symptoms: 'High blood pressure, occasional headaches',
    treatment: 'Started on Lisinopril 10mg daily. Lifestyle modifications recommended.',
    notes: 'Follow up in 2 weeks for BP check', attachments: [], vitals: {
      bloodPressure: '145/95', heartRate: 82, temperature: 98.6, weight: 185, height: 70, oxygenSaturation: 98
    }
  },
  {
    id: '2', patientId: '2', patientName: 'Emily Davis', doctorId: '2', doctorName: 'Dr. Michael Chen',
    date: '2024-06-24', diagnosis: 'Migraine with Aura', symptoms: 'Severe headache, visual disturbances, nausea',
    treatment: 'Prescribed Sumatriptan 50mg. Recommended trigger avoidance.',
    notes: 'Keep migraine diary', attachments: ['mri_report.pdf'], vitals: {
      bloodPressure: '120/80', heartRate: 75, temperature: 98.4, weight: 135, height: 65, oxygenSaturation: 99
    }
  },
  {
    id: '3', patientId: '3', patientName: 'Robert Johnson', doctorId: '3', doctorName: 'Dr. Lisa Park',
    date: '2024-06-23', diagnosis: 'Lumbar Muscle Strain', symptoms: 'Lower back pain, limited mobility',
    treatment: 'Physical therapy, NSAIDs, muscle relaxants',
    notes: 'Avoid heavy lifting for 4 weeks', attachments: ['xray_lumbar.jpg'], vitals: {
      bloodPressure: '130/85', heartRate: 70, temperature: 98.7, weight: 210, height: 72, oxygenSaturation: 97
    }
  },
];

export function MedicalRecords() {
  const [records] = useState<MedicalRecord[]>(mockRecords);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const filtered = records.filter(r =>
    r.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.diagnosis.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Medical Records</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">View and manage patient medical records</p>
        </div>
        <Button onClick={() => setShowAddModal(true)}>
          <Plus size={18} className="mr-2" /> New Record
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
              <input
                type="text"
                placeholder="Search records..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              />
            </div>
            <Button variant="secondary" size="sm">
              <Filter size={16} className="mr-2" /> Filter
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table headers={['Patient', 'Doctor', 'Diagnosis', 'Date', 'Vitals', 'Actions']}>
            {filtered.map((record) => (
              <TableRow key={record.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-indigo-700 dark:text-indigo-400">
                        {record.patientName.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-gray-100">{record.patientName}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">ID: REC-{record.id}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{record.doctorName}</TableCell>
                <TableCell>
                  <p className="font-medium text-gray-900 dark:text-gray-100">{record.diagnosis}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-[200px]">{record.symptoms}</p>
                </TableCell>
                <TableCell>{record.date}</TableCell>
                <TableCell>
                  <div className="text-xs space-y-0.5 text-gray-700 dark:text-gray-300">
                    <p>BP: {record.vitals.bloodPressure}</p>
                    <p>HR: {record.vitals.heartRate} bpm</p>
                    <p>Temp: {record.vitals.temperature}°F</p>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"><Eye size={16} className="text-gray-500 dark:text-gray-400" /></button>
                    {record.attachments.length > 0 && (
                      <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"><FileText size={16} className="text-gray-500 dark:text-gray-400" /></button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </Table>
        </CardContent>
      </Card>

      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="New Medical Record" size="lg">
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Patient</label>
              <select className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors">
                <option>Select Patient</option>
                <option>John Smith</option>
                <option>Emily Davis</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Doctor</label>
              <select className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors">
                <option>Select Doctor</option>
                <option>Dr. Sarah Wilson</option>
                <option>Dr. Michael Chen</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Diagnosis</label>
            <input type="text" className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Symptoms</label>
            <textarea rows={2} className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Vitals</label>
            <div className="grid grid-cols-3 gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg transition-colors">
              <div>
                <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">Blood Pressure</label>
                <input type="text" placeholder="120/80" className="w-full px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
              </div>
              <div>
                <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">Heart Rate</label>
                <input type="number" placeholder="72" className="w-full px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
              </div>
              <div>
                <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">Temperature (°F)</label>
                <input type="number" placeholder="98.6" className="w-full px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
              </div>
              <div>
                <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">Weight (lbs)</label>
                <input type="number" placeholder="150" className="w-full px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
              </div>
              <div>
                <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">Height (in)</label>
                <input type="number" placeholder="68" className="w-full px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
              </div>
              <div>
                <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">O2 Saturation (%)</label>
                <input type="number" placeholder="98" className="w-full px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Treatment</label>
            <textarea rows={3} className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Notes</label>
            <textarea rows={2} className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button onClick={() => setShowAddModal(false)}>Save Record</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

import { useState } from 'react';
import { Plus, Search, Eye, Printer, Filter } from 'lucide-react';
import { Card, CardHeader, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Table, TableRow, TableCell } from '../../components/ui/Table';
import { Modal } from '../../components/ui/Modal';
import { Prescription } from '../../types';

const mockPrescriptions: Prescription[] = [
  {
    id: '1', patientId: '1', patientName: 'John Smith', doctorId: '1', doctorName: 'Dr. Sarah Wilson',
    date: '2024-06-25',
    medications: [
      { name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily', duration: '30 days' },
      { name: 'Aspirin', dosage: '81mg', frequency: 'Once daily', duration: '90 days' },
    ],
    diagnosis: 'Hypertension', notes: 'Monitor blood pressure weekly', status: 'active'
  },
  {
    id: '2', patientId: '2', patientName: 'Emily Davis', doctorId: '2', doctorName: 'Dr. Michael Chen',
    date: '2024-06-24',
    medications: [
      { name: 'Sumatriptan', dosage: '50mg', frequency: 'As needed', duration: '30 days', instructions: 'Take at onset of migraine' },
    ],
    diagnosis: 'Migraine', notes: 'Follow up in 2 weeks', status: 'active'
  },
  {
    id: '3', patientId: '3', patientName: 'Robert Johnson', doctorId: '3', doctorName: 'Dr. Lisa Park',
    date: '2024-06-23',
    medications: [
      { name: 'Ibuprofen', dosage: '400mg', frequency: 'Three times daily', duration: '14 days' },
      { name: 'Cyclobenzaprine', dosage: '5mg', frequency: 'At bedtime', duration: '7 days' },
    ],
    diagnosis: 'Muscle Strain', notes: 'Rest and apply ice', status: 'completed'
  },
];

const statusColors: Record<string, string> = {
  active: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
  completed: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400',
  cancelled: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
};

export function PrescriptionsList() {
  const [prescriptions] = useState<Prescription[]>(mockPrescriptions);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const filtered = prescriptions.filter(p =>
    p.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.diagnosis.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Prescriptions</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage patient prescriptions and medications</p>
        </div>
        <Button onClick={() => setShowAddModal(true)}>
          <Plus size={18} className="mr-2" /> New Prescription
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
              <input
                type="text"
                placeholder="Search prescriptions..."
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
          <Table headers={['Patient', 'Doctor', 'Diagnosis', 'Medications', 'Date', 'Status', 'Actions']}>
            {filtered.map((rx) => (
              <TableRow key={rx.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-green-700 dark:text-green-400">
                        {rx.patientName.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-gray-100">{rx.patientName}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">ID: RX-{rx.id}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{rx.doctorName}</TableCell>
                <TableCell>{rx.diagnosis}</TableCell>
                <TableCell>
                  <div className="space-y-1">
                    {rx.medications.slice(0, 2).map((med, i) => (
                      <p key={i} className="text-sm text-gray-700 dark:text-gray-300">
                        {med.name} {med.dosage}
                      </p>
                    ))}
                    {rx.medications.length > 2 && (
                      <p className="text-xs text-gray-500 dark:text-gray-400">+{rx.medications.length - 2} more</p>
                    )}
                  </div>
                </TableCell>
                <TableCell>{rx.date}</TableCell>
                <TableCell>
                  <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${statusColors[rx.status]}`}>
                    {rx.status}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"><Eye size={16} className="text-gray-500 dark:text-gray-400" /></button>
                    <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"><Printer size={16} className="text-gray-500 dark:text-gray-400" /></button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </Table>
        </CardContent>
      </Card>

      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="New Prescription" size="lg">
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
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Diagnosis</label>
              <input type="text" className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Medications</label>
            <div className="space-y-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg transition-colors">
              <div className="grid grid-cols-4 gap-3">
                <input type="text" placeholder="Medicine name" className="px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
                <input type="text" placeholder="Dosage" className="px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
                <input type="text" placeholder="Frequency" className="px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
                <input type="text" placeholder="Duration" className="px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
              </div>
              <button type="button" className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">+ Add another medication</button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Notes</label>
            <textarea rows={3} className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button onClick={() => setShowAddModal(false)}>Save Prescription</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

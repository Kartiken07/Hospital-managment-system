import { useState } from 'react';
import { Plus, Search, Calendar as CalendarIcon, Clock, Filter } from 'lucide-react';
import { Card, CardHeader, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Table, TableRow, TableCell } from '../../components/ui/Table';
import { Modal } from '../../components/ui/Modal';
import { Appointment } from '../../types';

const mockAppointments: Appointment[] = [
  { id: '1', patientId: '1', patientName: 'John Smith', doctorId: '1', doctorName: 'Dr. Sarah Wilson', date: '2024-06-25', time: '10:00', department: 'Cardiology', type: 'consultation', status: 'scheduled', notes: 'Regular checkup' },
  { id: '2', patientId: '2', patientName: 'Emily Davis', doctorId: '2', doctorName: 'Dr. Michael Chen', date: '2024-06-25', time: '11:30', department: 'Neurology', type: 'follow_up', status: 'completed' },
  { id: '3', patientId: '3', patientName: 'Robert Johnson', doctorId: '3', doctorName: 'Dr. Lisa Park', date: '2024-06-25', time: '14:00', department: 'Orthopedics', type: 'consultation', status: 'scheduled' },
  { id: '4', patientId: '4', patientName: 'Maria Garcia', doctorId: '4', doctorName: 'Dr. James Brown', date: '2024-06-25', time: '15:30', department: 'Pediatrics', type: 'emergency', status: 'cancelled' },
  { id: '5', patientId: '5', patientName: 'David Wilson', doctorId: '5', doctorName: 'Dr. Priya Sharma', date: '2024-06-26', time: '09:00', department: 'Dermatology', type: 'consultation', status: 'scheduled' },
];

const statusColors: Record<string, string> = {
  scheduled: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
  completed: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
  cancelled: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
  no_show: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400',
};

const typeColors: Record<string, string> = {
  consultation: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400',
  follow_up: 'bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400',
  emergency: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
  lab_test: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400',
};

export function AppointmentsList() {
  const [appointments] = useState<Appointment[]>(mockAppointments);
  const [searchTerm, setSearchTerm] = useState('');
  const [showBookModal, setShowBookModal] = useState(false);

  const filtered = appointments.filter(a =>
    a.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.doctorName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Appointments</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Schedule and manage patient appointments</p>
        </div>
        <Button onClick={() => setShowBookModal(true)}>
          <Plus size={18} className="mr-2" /> Book Appointment
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">Today's Total</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{appointments.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">Scheduled</p>
          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{appointments.filter(a => a.status === 'scheduled').length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">Completed</p>
          <p className="text-2xl font-bold text-green-600 dark:text-green-400">{appointments.filter(a => a.status === 'completed').length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">Cancelled</p>
          <p className="text-2xl font-bold text-red-600 dark:text-red-400">{appointments.filter(a => a.status === 'cancelled').length}</p>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
              <input
                type="text"
                placeholder="Search appointments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              />
            </div>
            <Button variant="secondary" size="sm">
              <CalendarIcon size={16} className="mr-2" /> Today
            </Button>
            <Button variant="secondary" size="sm">
              <Filter size={16} className="mr-2" /> Filter
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table headers={['Patient', 'Doctor', 'Date & Time', 'Type', 'Department', 'Status']}>
            {filtered.map((apt) => (
              <TableRow key={apt.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-blue-700 dark:text-blue-400">
                        {apt.patientName.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-gray-100">{apt.patientName}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">ID: {apt.patientId}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{apt.doctorName}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <CalendarIcon size={14} className="text-gray-400 dark:text-gray-500" />
                    <span>{apt.date}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <Clock size={14} className="text-gray-400 dark:text-gray-500" />
                    <span className="text-sm text-gray-500 dark:text-gray-400">{apt.time}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${typeColors[apt.type]}`}>
                    {apt.type.replace('_', ' ')}
                  </span>
                </TableCell>
                <TableCell>{apt.department}</TableCell>
                <TableCell>
                  <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${statusColors[apt.status]}`}>
                    {apt.status}
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </Table>
        </CardContent>
      </Card>

      <Modal isOpen={showBookModal} onClose={() => setShowBookModal(false)} title="Book Appointment" size="lg">
        <form className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Patient</label>
            <select className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors">
              <option>Select Patient</option>
              <option>John Smith</option>
              <option>Emily Davis</option>
              <option>Robert Johnson</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Doctor</label>
            <select className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors">
              <option>Select Doctor</option>
              <option>Dr. Sarah Wilson</option>
              <option>Dr. Michael Chen</option>
              <option>Dr. Lisa Park</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Date</label>
            <input type="date" className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Time</label>
            <select className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors">
              <option>09:00</option><option>10:00</option><option>11:00</option>
              <option>14:00</option><option>15:00</option><option>16:00</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Type</label>
            <select className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors">
              <option value="consultation">Consultation</option>
              <option value="follow_up">Follow Up</option>
              <option value="emergency">Emergency</option>
              <option value="lab_test">Lab Test</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Department</label>
            <select className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors">
              <option>Cardiology</option><option>Neurology</option><option>Orthopedics</option>
              <option>Pediatrics</option><option>Dermatology</option>
            </select>
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Notes</label>
            <textarea rows={2} className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
          </div>
          <div className="col-span-2 flex justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={() => setShowBookModal(false)}>Cancel</Button>
            <Button onClick={() => setShowBookModal(false)}>Book Appointment</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

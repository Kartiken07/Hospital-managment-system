import { useState } from 'react';
import { Plus, Search, Filter, Eye, Edit, Star } from 'lucide-react';
import { Card, CardHeader, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Table, TableRow, TableCell } from '../../components/ui/Table';
import { Modal } from '../../components/ui/Modal';
import { Doctor } from '../../types';

const mockDoctors: Doctor[] = [
  { id: '1', firstName: 'Sarah', lastName: 'Wilson', email: 'sarah.wilson@medicare.com', phone: '+1 555-1001', specialization: 'Cardiologist', department: 'Cardiology', qualification: 'MD, FACC', experience: 12, consultationFee: 250, availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], availableSlots: ['09:00', '10:00', '11:00', '14:00', '15:00'], rating: 4.9, status: 'available' },
  { id: '2', firstName: 'Michael', lastName: 'Chen', email: 'michael.chen@medicare.com', phone: '+1 555-1002', specialization: 'Neurologist', department: 'Neurology', qualification: 'MD, PhD', experience: 15, consultationFee: 300, availableDays: ['Mon', 'Wed', 'Fri'], availableSlots: ['10:00', '11:00', '14:00'], rating: 4.8, status: 'busy' },
  { id: '3', firstName: 'Lisa', lastName: 'Park', email: 'lisa.park@medicare.com', phone: '+1 555-1003', specialization: 'Orthopedic Surgeon', department: 'Orthopedics', qualification: 'MD, FAAOS', experience: 10, consultationFee: 275, availableDays: ['Tue', 'Thu', 'Sat'], availableSlots: ['09:00', '10:00', '11:00'], rating: 4.7, status: 'available' },
  { id: '4', firstName: 'James', lastName: 'Brown', email: 'james.brown@medicare.com', phone: '+1 555-1004', specialization: 'Pediatrician', department: 'Pediatrics', qualification: 'MD, FAAP', experience: 8, consultationFee: 200, availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], availableSlots: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'], rating: 4.9, status: 'on_leave' },
  { id: '5', firstName: 'Priya', lastName: 'Sharma', email: 'priya.sharma@medicare.com', phone: '+1 555-1005', specialization: 'Dermatologist', department: 'Dermatology', qualification: 'MD', experience: 6, consultationFee: 225, availableDays: ['Mon', 'Wed', 'Fri'], availableSlots: ['10:00', '11:00', '15:00', '16:00'], rating: 4.6, status: 'available' },
];

const statusColors: Record<string, string> = {
  available: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
  busy: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
  on_leave: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400',
};

export function DoctorsList() {
  const [doctors] = useState<Doctor[]>(mockDoctors);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const filtered = doctors.filter(d =>
    `${d.firstName} ${d.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.specialization.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Doctors</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage doctor profiles and schedules</p>
        </div>
        <Button onClick={() => setShowAddModal(true)}>
          <Plus size={18} className="mr-2" /> Add Doctor
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">Total Doctors</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{doctors.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">Available Now</p>
          <p className="text-2xl font-bold text-green-600 dark:text-green-400">{doctors.filter(d => d.status === 'available').length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">On Leave</p>
          <p className="text-2xl font-bold text-gray-500 dark:text-gray-400">{doctors.filter(d => d.status === 'on_leave').length}</p>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
              <input
                type="text"
                placeholder="Search doctors..."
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
          <Table headers={['Doctor', 'Specialization', 'Department', 'Experience', 'Rating', 'Status', 'Actions']}>
            {filtered.map((doctor) => (
              <TableRow key={doctor.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-purple-700 dark:text-purple-400">
                        {doctor.firstName[0]}{doctor.lastName[0]}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-gray-100">Dr. {doctor.firstName} {doctor.lastName}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{doctor.qualification}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{doctor.specialization}</TableCell>
                <TableCell>{doctor.department}</TableCell>
                <TableCell>{doctor.experience} yrs</TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Star size={14} className="text-yellow-500 fill-yellow-500" />
                    <span className="text-sm">{doctor.rating}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${statusColors[doctor.status]}`}>
                    {doctor.status.replace('_', ' ')}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"><Eye size={16} className="text-gray-500 dark:text-gray-400" /></button>
                    <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"><Edit size={16} className="text-gray-500 dark:text-gray-400" /></button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </Table>
        </CardContent>
      </Card>

      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add New Doctor" size="lg">
        <form className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">First Name</label>
            <input type="text" className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Last Name</label>
            <input type="text" className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
            <input type="email" className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone</label>
            <input type="tel" className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Specialization</label>
            <input type="text" className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Department</label>
            <select className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors">
              <option>Cardiology</option><option>Neurology</option><option>Orthopedics</option>
              <option>Pediatrics</option><option>Dermatology</option><option>Oncology</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Qualification</label>
            <input type="text" className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Experience (years)</label>
            <input type="number" className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Consultation Fee ($)</label>
            <input type="number" className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
          </div>
          <div className="col-span-2 flex justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button onClick={() => setShowAddModal(false)}>Save Doctor</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

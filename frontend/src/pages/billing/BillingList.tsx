import { useState } from 'react';
import { Plus, Search, Eye, Filter, DollarSign, TrendingUp } from 'lucide-react';
import { Card, CardHeader, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Table, TableRow, TableCell } from '../../components/ui/Table';
import { Modal } from '../../components/ui/Modal';
import { Bill } from '../../types';

const mockBills: Bill[] = [
  {
    id: 'INV-001', patientId: '1', patientName: 'John Smith',
    items: [
      { description: 'Consultation Fee', amount: 250, category: 'consultation' },
      { description: 'Blood Test', amount: 120, category: 'lab' },
      { description: 'ECG', amount: 200, category: 'procedure' },
    ],
    totalAmount: 570, discount: 0, tax: 51.30, finalAmount: 621.30,
    paymentMethod: 'insurance', paymentStatus: 'paid', dueDate: '2024-07-25', createdAt: '2024-06-25'
  },
  {
    id: 'INV-002', patientId: '2', patientName: 'Emily Davis',
    items: [
      { description: 'Consultation Fee', amount: 300, category: 'consultation' },
      { description: 'MRI Scan', amount: 1200, category: 'procedure' },
    ],
    totalAmount: 1500, discount: 150, tax: 121.50, finalAmount: 1471.50,
    paymentMethod: 'card', paymentStatus: 'partial', dueDate: '2024-07-24', createdAt: '2024-06-24'
  },
  {
    id: 'INV-003', patientId: '3', patientName: 'Robert Johnson',
    items: [
      { description: 'Consultation Fee', amount: 275, category: 'consultation' },
      { description: 'X-Ray', amount: 180, category: 'lab' },
      { description: 'Physiotherapy Session', amount: 150, category: 'procedure' },
    ],
    totalAmount: 605, discount: 0, tax: 54.45, finalAmount: 659.45,
    paymentMethod: 'upi', paymentStatus: 'pending', dueDate: '2024-07-23', createdAt: '2024-06-23'
  },
  {
    id: 'INV-004', patientId: '4', patientName: 'Maria Garcia',
    items: [
      { description: 'Consultation Fee', amount: 200, category: 'consultation' },
      { description: 'Medicines', amount: 85, category: 'pharmacy' },
    ],
    totalAmount: 285, discount: 28.50, tax: 23.09, finalAmount: 279.59,
    paymentMethod: 'cash', paymentStatus: 'paid', dueDate: '2024-07-25', createdAt: '2024-06-25'
  },
];

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
  paid: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
  partial: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400',
  cancelled: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
};

const methodLabels: Record<string, string> = {
  cash: 'Cash',
  card: 'Card',
  insurance: 'Insurance',
  upi: 'UPI',
};

export function BillingList() {
  const [bills] = useState<Bill[]>(mockBills);
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const filtered = bills.filter(b =>
    b.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalRevenue = bills.reduce((sum, b) => sum + b.finalAmount, 0);
  const pendingAmount = bills.filter(b => b.paymentStatus === 'pending').reduce((sum, b) => sum + b.finalAmount, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Billing</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage invoices and payments</p>
        </div>
        <Button onClick={() => setShowCreateModal(true)}>
          <Plus size={18} className="mr-2" /> Create Invoice
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-50 dark:bg-green-900/10 rounded-lg transition-colors">
              <DollarSign size={20} className="text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">${totalRevenue.toLocaleString()}</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-yellow-50 dark:bg-yellow-900/10 rounded-lg transition-colors">
              <DollarSign size={20} className="text-yellow-600 dark:text-yellow-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Pending Amount</p>
              <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">${pendingAmount.toLocaleString()}</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-50 dark:bg-blue-900/10 rounded-lg transition-colors">
              <TrendingUp size={20} className="text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">This Month</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">${totalRevenue.toLocaleString()}</p>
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
                placeholder="Search invoices..."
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
          <Table headers={['Invoice', 'Patient', 'Amount', 'Payment', 'Status', 'Due Date', 'Actions']}>
            {filtered.map((bill) => (
              <TableRow key={bill.id}>
                <TableCell>
                  <p className="font-medium text-gray-900 dark:text-gray-100">{bill.id}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{bill.createdAt}</p>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-purple-700 dark:text-purple-400">
                        {bill.patientName.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <p className="font-medium text-gray-900 dark:text-gray-100">{bill.patientName}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <p className="font-semibold text-gray-900 dark:text-gray-100">${bill.finalAmount.toLocaleString()}</p>
                  {bill.discount > 0 && (
                    <p className="text-xs text-green-600 dark:text-green-400">-${bill.discount} discount</p>
                  )}
                </TableCell>
                <TableCell>{methodLabels[bill.paymentMethod]}</TableCell>
                <TableCell>
                  <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${statusColors[bill.paymentStatus]}`}>
                    {bill.paymentStatus}
                  </span>
                </TableCell>
                <TableCell>{bill.dueDate}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"><Eye size={16} className="text-gray-500 dark:text-gray-400" /></button>
                    <Button variant="ghost" size="sm">Pay</Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </Table>
        </CardContent>
      </Card>

      <Modal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} title="Create Invoice" size="lg">
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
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
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Payment Method</label>
              <select className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors">
                <option value="cash">Cash</option>
                <option value="card">Card</option>
                <option value="insurance">Insurance</option>
                <option value="upi">UPI</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Bill Items</label>
            <div className="space-y-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg transition-colors">
              <div className="grid grid-cols-3 gap-3">
                <input type="text" placeholder="Description" className="px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
                <select className="px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors">
                  <option>Consultation</option><option>Lab</option><option>Pharmacy</option>
                  <option>Room</option><option>Procedure</option><option>Other</option>
                </select>
                <input type="number" placeholder="Amount" className="px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
              </div>
              <button type="button" className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">+ Add another item</button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Discount ($)</label>
              <input type="number" className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Due Date</label>
              <input type="date" className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={() => setShowCreateModal(false)}>Cancel</Button>
            <Button onClick={() => setShowCreateModal(false)}>Create Invoice</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import DashboardLayout from '@/components/DashboardLayout';
import ProtectedRoute from '@/components/ProtectedRoute';
import { mockFees } from '@/lib/mock-data';
import { Plus, DollarSign, Eye } from 'lucide-react';

export default function AdminFees() {
  const [open, setOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState('');
  const [feeCategory, setFeeCategory] = useState('');
  const [amount, setAmount] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Fee structure set successfully for ' + selectedClass + '! (Mock)');
    setOpen(false);
    setSelectedClass('');
    setFeeCategory('');
    setAmount('');
  };

  const classFeeStructure = [
    { class: 'Class 9', tuition: 25000, transport: 8000, activity: 3000, library: 2000, lab: 5000 },
    { class: 'Class 10', tuition: 25000, transport: 8000, activity: 3000, library: 2000, lab: 5000 },
    { class: 'Class 11', tuition: 30000, transport: 8000, activity: 4000, library: 2500, lab: 6000 },
    { class: 'Class 12', tuition: 30000, transport: 8000, activity: 4000, library: 2500, lab: 6000 },
  ];

  return (
    <ProtectedRoute allowedRoles={['ADMIN']}>
      <DashboardLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Fee Management</h1>
              <p className="text-muted-foreground">Set and manage fee structures</p>
            </div>
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Set Fee Structure
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Set Fee Structure</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label htmlFor="class">Select Class</Label>
                    <Select value={selectedClass} onValueChange={setSelectedClass}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose a class" />
                      </SelectTrigger>
                      <SelectContent>
                        {['9', '10', '11', '12'].map((cls) => (
                          <SelectItem key={cls} value={cls}>
                            Class {cls} (All sections)
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category">Fee Category</Label>
                    <Select value={feeCategory} onValueChange={setFeeCategory}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tuition">Tuition Fee</SelectItem>
                        <SelectItem value="transport">Transport Fee</SelectItem>
                        <SelectItem value="activity">Activity Fee</SelectItem>
                        <SelectItem value="library">Library Fee</SelectItem>
                        <SelectItem value="lab">Lab Fee</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="amount">Amount (₹)</Label>
                    <Input
                      id="amount"
                      type="number"
                      placeholder="Enter amount"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      required
                    />
                  </div>

                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-md text-sm text-blue-800">
                    This fee will be automatically applied to all sections of the selected class.
                  </div>

                  <div className="flex gap-2 justify-end">
                    <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit">Set Fee</Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {/* Fee Structure Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Current Fee Structure</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4">Class</th>
                      <th className="text-right py-3 px-4">Tuition</th>
                      <th className="text-right py-3 px-4">Transport</th>
                      <th className="text-right py-3 px-4">Activity</th>
                      <th className="text-right py-3 px-4">Library</th>
                      <th className="text-right py-3 px-4">Lab</th>
                      <th className="text-right py-3 px-4">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {classFeeStructure.map((fee, index) => {
                      const total = fee.tuition + fee.transport + fee.activity + fee.library + fee.lab;
                      return (
                        <tr key={index} className="border-b hover:bg-muted/50">
                          <td className="py-3 px-4 font-medium">{fee.class}</td>
                          <td className="py-3 px-4 text-right">₹{fee.tuition.toLocaleString()}</td>
                          <td className="py-3 px-4 text-right">₹{fee.transport.toLocaleString()}</td>
                          <td className="py-3 px-4 text-right">₹{fee.activity.toLocaleString()}</td>
                          <td className="py-3 px-4 text-right">₹{fee.library.toLocaleString()}</td>
                          <td className="py-3 px-4 text-right">₹{fee.lab.toLocaleString()}</td>
                          <td className="py-3 px-4 text-right font-bold">₹{total.toLocaleString()}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Revenue Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Total Collected</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">₹17.2L</div>
                <p className="text-xs text-muted-foreground mt-1">This year</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Pending</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">₹2.8L</div>
                <p className="text-xs text-muted-foreground mt-1">Outstanding</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">This Month</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹1.5L</div>
                <p className="text-xs text-muted-foreground mt-1">June 2025</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Collection Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">86%</div>
                <p className="text-xs text-muted-foreground mt-1">Overall</p>
              </CardContent>
            </Card>
          </div>

          {/* Recent Transactions */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4">Receipt No</th>
                      <th className="text-left py-3 px-4">Date</th>
                      <th className="text-left py-3 px-4">Student</th>
                      <th className="text-left py-3 px-4">Class</th>
                      <th className="text-left py-3 px-4">Category</th>
                      <th className="text-right py-3 px-4">Amount</th>
                      <th className="text-center py-3 px-4">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockFees.transactions.map((txn) => (
                      <tr key={txn.id} className="border-b hover:bg-muted/50">
                        <td className="py-3 px-4 font-mono text-sm">{txn.receiptNo}</td>
                        <td className="py-3 px-4">{txn.date}</td>
                        <td className="py-3 px-4">Rahul Kumar</td>
                        <td className="py-3 px-4">10-A</td>
                        <td className="py-3 px-4">{txn.category}</td>
                        <td className="py-3 px-4 text-right font-semibold">₹{txn.amount.toLocaleString()}</td>
                        <td className="py-3 px-4 text-center">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
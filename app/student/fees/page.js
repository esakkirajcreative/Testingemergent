'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import DashboardLayout from '@/components/DashboardLayout';
import ProtectedRoute from '@/components/ProtectedRoute';
import { mockFees } from '@/lib/mock-data';
import { CreditCard, Download, CheckCircle, Clock } from 'lucide-react';

export default function StudentFees() {
  const [open, setOpen] = useState(false);
  const [selectedFee, setSelectedFee] = useState(null);

  const totalFees = mockFees.structure.reduce((sum, f) => sum + f.amount, 0);
  const paidFees = mockFees.structure.filter(f => f.paid).reduce((sum, f) => sum + f.amount, 0);
  const pendingFees = totalFees - paidFees;

  const handlePayment = (fee) => {
    setSelectedFee(fee);
    setOpen(true);
  };

  const processPayment = () => {
    alert('Payment processed successfully! (Mock)');
    setOpen(false);
    setSelectedFee(null);
  };

  return (
    <ProtectedRoute allowedRoles={['STUDENT']}>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold">Fees Management</h1>
            <p className="text-muted-foreground">View and pay your fees online</p>
          </div>

          {/* Fee Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Total Fees</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">₹{totalFees.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">For academic year</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Paid</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600">₹{paidFees.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">{mockFees.transactions.length} transactions</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Pending</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-red-600">₹{pendingFees.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">Due immediately</p>
              </CardContent>
            </Card>
          </div>

          {/* Fee Structure */}
          <Card>
            <CardHeader>
              <CardTitle>Fee Structure</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockFees.structure.map((fee, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {fee.paid ? (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      ) : (
                        <Clock className="h-5 w-5 text-yellow-600" />
                      )}
                      <div>
                        <p className="font-medium">{fee.category}</p>
                        <p className="text-sm text-muted-foreground">
                          {fee.paid ? 'Paid' : 'Pending'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="text-lg font-bold">₹{fee.amount.toLocaleString()}</p>
                      {!fee.paid && (
                        <Button onClick={() => handlePayment(fee)}>
                          <CreditCard className="h-4 w-4 mr-2" />
                          Pay Now
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Transaction History */}
          <Card>
            <CardHeader>
              <CardTitle>Transaction History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4">Receipt No</th>
                      <th className="text-left py-3 px-4">Date</th>
                      <th className="text-left py-3 px-4">Category</th>
                      <th className="text-left py-3 px-4">Method</th>
                      <th className="text-right py-3 px-4">Amount</th>
                      <th className="text-center py-3 px-4">Status</th>
                      <th className="text-center py-3 px-4">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockFees.transactions.map((txn) => (
                      <tr key={txn.id} className="border-b hover:bg-muted/50">
                        <td className="py-3 px-4 font-mono text-sm">{txn.receiptNo}</td>
                        <td className="py-3 px-4">{txn.date}</td>
                        <td className="py-3 px-4">{txn.category}</td>
                        <td className="py-3 px-4">{txn.method}</td>
                        <td className="py-3 px-4 text-right font-semibold">₹{txn.amount.toLocaleString()}</td>
                        <td className="py-3 px-4 text-center">
                          <span className="px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                            {txn.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <Button variant="ghost" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Payment Dialog */}
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Make Payment</DialogTitle>
              </DialogHeader>
              {selectedFee && (
                <div className="space-y-4 mt-4">
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Fee Category</p>
                    <p className="text-lg font-semibold">{selectedFee.category}</p>
                    <p className="text-2xl font-bold mt-2">₹{selectedFee.amount.toLocaleString()}</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <Input id="cardNumber" placeholder="1234 5678 9012 3456" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="expiry">Expiry Date</Label>
                      <Input id="expiry" placeholder="MM/YY" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cvv">CVV</Label>
                      <Input id="cvv" placeholder="123" type="password" maxLength="3" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="name">Cardholder Name</Label>
                    <Input id="name" placeholder="Name on card" />
                  </div>

                  <div className="flex gap-2 justify-end mt-6">
                    <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={processPayment}>
                      Pay ₹{selectedFee.amount.toLocaleString()}
                    </Button>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import DashboardLayout from '@/components/DashboardLayout';
import ProtectedRoute from '@/components/ProtectedRoute';
import { Plus, Clock, CheckCircle, XCircle } from 'lucide-react';

export default function StaffLeave() {
  const [open, setOpen] = useState(false);
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [reason, setReason] = useState('');

  const mockStaffLeaves = [
    {
      id: '1',
      fromDate: '2025-06-20',
      toDate: '2025-06-22',
      reason: 'Personal work',
      status: 'pending',
      appliedDate: '2025-06-15'
    },
    {
      id: '2',
      fromDate: '2025-05-10',
      toDate: '2025-05-12',
      reason: 'Medical',
      status: 'approved',
      appliedDate: '2025-05-05',
      approvedBy: 'Principal',
      approvedDate: '2025-05-06'
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Leave application submitted! Head of Staff will be notified. (Mock)');
    setOpen(false);
    setFromDate('');
    setToDate('');
    setReason('');
  };

  const getStatusBadge = (status) => {
    if (status === 'pending') {
      return (
        <span className="flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
          <Clock className="h-3 w-3" />
          Pending
        </span>
      );
    } else if (status === 'approved') {
      return (
        <span className="flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
          <CheckCircle className="h-3 w-3" />
          Approved
        </span>
      );
    } else {
      return (
        <span className="flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
          <XCircle className="h-3 w-3" />
          Rejected
        </span>
      );
    }
  };

  return (
    <ProtectedRoute allowedRoles={['STAFF']}>
      <DashboardLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">My Leave Applications</h1>
              <p className="text-muted-foreground">Apply for leave and track status</p>
            </div>
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Apply Leave
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Apply for Leave</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label htmlFor="fromDate">From Date</Label>
                    <Input
                      id="fromDate"
                      type="date"
                      value={fromDate}
                      onChange={(e) => setFromDate(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="toDate">To Date</Label>
                    <Input
                      id="toDate"
                      type="date"
                      value={toDate}
                      onChange={(e) => setToDate(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reason">Reason</Label>
                    <Textarea
                      id="reason"
                      placeholder="Enter reason for leave"
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      rows={4}
                      required
                    />
                  </div>
                  <div className="flex gap-2 justify-end">
                    <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit">Submit Application</Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {/* Leave Applications */}
          <Card>
            <CardHeader>
              <CardTitle>My Leave Applications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockStaffLeaves.map((leave) => (
                  <div
                    key={leave.id}
                    className="p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-lg">{leave.reason}</h3>
                        <p className="text-sm text-muted-foreground">Applied on {leave.appliedDate}</p>
                      </div>
                      {getStatusBadge(leave.status)}
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">From:</span>
                        <span className="ml-2 font-medium">{leave.fromDate}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">To:</span>
                        <span className="ml-2 font-medium">{leave.toDate}</span>
                      </div>
                    </div>
                    {leave.status === 'approved' && leave.approvedBy && (
                      <div className="mt-3 pt-3 border-t text-sm">
                        <span className="text-muted-foreground">Approved by:</span>
                        <span className="ml-2 font-medium">{leave.approvedBy}</span>
                        <span className="ml-2 text-muted-foreground">on {leave.approvedDate}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Information */}
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="pt-6">
              <h3 className="font-semibold text-blue-900 mb-2">Leave Application Process</h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Staff leave applications are routed to the Head of Staff for approval</li>
                <li>• You will receive an email notification once your application is processed</li>
                <li>• Apply at least 3 days in advance for planned leaves</li>
                <li>• Emergency leaves will be processed on priority</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
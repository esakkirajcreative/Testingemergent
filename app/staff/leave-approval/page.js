'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import DashboardLayout from '@/components/DashboardLayout';
import ProtectedRoute from '@/components/ProtectedRoute';
import { mockLeaveApplications } from '@/lib/mock-data';
import { CheckCircle, XCircle } from 'lucide-react';

export default function LeaveApproval() {
  const [applications, setApplications] = useState(mockLeaveApplications);
  const [comment, setComment] = useState('');

  const handleApprove = (id) => {
    alert('Leave approved! Email sent to parent. (Mock)');
    setApplications(applications.map(app =>
      app.id === id ? { ...app, status: 'approved' } : app
    ));
  };

  const handleReject = (id) => {
    if (!comment) {
      alert('Please provide a reason for rejection');
      return;
    }
    alert('Leave rejected! Email sent to parent. (Mock)');
    setApplications(applications.map(app =>
      app.id === id ? { ...app, status: 'rejected' } : app
    ));
    setComment('');
  };

  const pendingApplications = applications.filter(a => a.status === 'pending');
  const processedApplications = applications.filter(a => a.status !== 'pending');

  return (
    <ProtectedRoute allowedRoles={['STAFF']}>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold">Leave Approvals</h1>
            <p className="text-muted-foreground">Review and approve student leave applications</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <Card>
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-3xl font-bold text-yellow-600">{pendingApplications.length}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground">Approved</p>
                <p className="text-3xl font-bold text-green-600">
                  {applications.filter(a => a.status === 'approved').length}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground">Rejected</p>
                <p className="text-3xl font-bold text-red-600">
                  {applications.filter(a => a.status === 'rejected').length}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Pending Applications */}
          <Card>
            <CardHeader>
              <CardTitle>Pending Applications</CardTitle>
            </CardHeader>
            <CardContent>
              {pendingApplications.length > 0 ? (
                <div className="space-y-4">
                  {pendingApplications.map((application) => (
                    <div
                      key={application.id}
                      className="p-4 border rounded-lg space-y-4"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-lg">{application.studentName}</h3>
                          <p className="text-sm text-muted-foreground">
                            {application.rollNumber} • {application.class}
                          </p>
                        </div>
                        <span className="px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
                          Pending
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">From:</span>
                          <span className="ml-2 font-medium">{application.fromDate}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">To:</span>
                          <span className="ml-2 font-medium">{application.toDate}</span>
                        </div>
                        <div className="col-span-2">
                          <span className="text-muted-foreground">Reason:</span>
                          <p className="mt-1 font-medium">{application.reason}</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Textarea
                          placeholder="Add comment (optional for approval, required for rejection)"
                          value={comment}
                          onChange={(e) => setComment(e.target.value)}
                          rows={2}
                        />
                      </div>

                      <div className="flex gap-2 justify-end">
                        <Button
                          variant="outline"
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          onClick={() => handleReject(application.id)}
                        >
                          <XCircle className="h-4 w-4 mr-2" />
                          Reject
                        </Button>
                        <Button
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => handleApprove(application.id)}
                        >
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Approve
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  No pending applications
                </div>
              )}
            </CardContent>
          </Card>

          {/* Processed Applications */}
          <Card>
            <CardHeader>
              <CardTitle>Processed Applications</CardTitle>
            </CardHeader>
            <CardContent>
              {processedApplications.length > 0 ? (
                <div className="space-y-3">
                  {processedApplications.map((application) => (
                    <div
                      key={application.id}
                      className="flex items-center justify-between p-3 border rounded-lg"
                    >
                      <div>
                        <p className="font-medium">{application.studentName}</p>
                        <p className="text-sm text-muted-foreground">
                          {application.fromDate} to {application.toDate}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        application.status === 'approved'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {application.status}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  No processed applications
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
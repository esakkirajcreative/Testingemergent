'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import DashboardLayout from '@/components/DashboardLayout';
import ProtectedRoute from '@/components/ProtectedRoute';
import { mockAttendance } from '@/lib/mock-data';
import { Check, X, FileText } from 'lucide-react';

export default function StudentAttendance() {
  const totalDays = mockAttendance.length;
  const presentDays = mockAttendance.filter(a => a.status === 'present').length;
  const absentDays = mockAttendance.filter(a => a.status === 'absent').length;
  const leaveDays = mockAttendance.filter(a => a.status === 'leave').length;
  const attendancePercentage = ((presentDays / totalDays) * 100).toFixed(1);

  const getStatusColor = (status) => {
    if (status === 'present') return 'bg-green-500';
    if (status === 'absent') return 'bg-red-500';
    if (status === 'leave') return 'bg-yellow-500';
    return 'bg-gray-300';
  };

  const getStatusIcon = (status) => {
    if (status === 'present') return <Check className="h-4 w-4 text-white" />;
    if (status === 'absent') return <X className="h-4 w-4 text-white" />;
    if (status === 'leave') return <FileText className="h-4 w-4 text-white" />;
    return null;
  };

  return (
    <ProtectedRoute allowedRoles={['STUDENT']}>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold">Attendance</h1>
            <p className="text-muted-foreground">View your attendance records</p>
          </div>

          {/* Attendance Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Overall</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{attendancePercentage}%</div>
                <p className="text-xs text-muted-foreground mt-1">{totalDays} total days</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Present</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600">{presentDays}</div>
                <p className="text-xs text-muted-foreground mt-1">{((presentDays/totalDays)*100).toFixed(0)}% of days</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Absent</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-red-600">{absentDays}</div>
                <p className="text-xs text-muted-foreground mt-1">{((absentDays/totalDays)*100).toFixed(0)}% of days</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">On Leave</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-yellow-600">{leaveDays}</div>
                <p className="text-xs text-muted-foreground mt-1">{((leaveDays/totalDays)*100).toFixed(0)}% of days</p>
              </CardContent>
            </Card>
          </div>

          {/* Calendar View */}
          <Card>
            <CardHeader>
              <CardTitle>Attendance Calendar - June 2025</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <div key={day} className="text-center text-sm font-medium text-muted-foreground p-2">
                    {day}
                  </div>
                ))}
                {mockAttendance.map((record, index) => {
                  const date = new Date(record.date);
                  const day = date.getDate();
                  return (
                    <div
                      key={index}
                      className={`aspect-square flex flex-col items-center justify-center rounded-lg border-2 ${getStatusColor(record.status)} text-white p-2`}
                    >
                      <div className="text-lg font-bold">{day}</div>
                      <div>{getStatusIcon(record.status)}</div>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-green-500"></div>
                  <span className="text-sm">Present</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-red-500"></div>
                  <span className="text-sm">Absent</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-yellow-500"></div>
                  <span className="text-sm">Leave</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
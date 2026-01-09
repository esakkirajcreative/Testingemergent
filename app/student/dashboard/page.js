'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, BookOpen, FileText, CreditCard, Bus, Home, Award } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import ProtectedRoute from '@/components/ProtectedRoute';
import { getCurrentUser, mockAttendance, mockMarks, mockFees } from '@/lib/mock-data';

export default function StudentDashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
  }, []);

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const totalDays = mockAttendance.length;
  const presentDays = mockAttendance.filter(a => a.status === 'present').length;
  const attendancePercentage = ((presentDays / totalDays) * 100).toFixed(1);

  const totalMarks = mockMarks.reduce((sum, m) => sum + m.total, 0);
  const maxMarks = mockMarks.length * 200;
  const marksPercentage = ((totalMarks / maxMarks) * 100).toFixed(1);

  const totalFees = mockFees.structure.reduce((sum, f) => sum + f.amount, 0);
  const paidFees = mockFees.structure.filter(f => f.paid).reduce((sum, f) => sum + f.amount, 0);
  const pendingFees = totalFees - paidFees;

  return (
    <ProtectedRoute allowedRoles={['STUDENT']}>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold">Welcome, {user.name}!</h1>
            <p className="text-muted-foreground">Class {user.class}-{user.section} • Roll No: {user.rollNumber}</p>
          </div>

          {/* Student Type Info */}
          <Card className={user.type === 'day-scholar' ? 'border-blue-200 bg-blue-50' : 'border-purple-200 bg-purple-50'}>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                {user.type === 'day-scholar' ? (
                  <>
                    <Bus className="h-10 w-10 text-blue-600" />
                    <div>
                      <h3 className="font-semibold text-blue-900">Day Scholar</h3>
                      <p className="text-sm text-blue-700">Bus Route: {user.busRoute} • Bus No: {user.busNumber}</p>
                    </div>
                  </>
                ) : (
                  <>
                    <Home className="h-10 w-10 text-purple-600" />
                    <div>
                      <h3 className="font-semibold text-purple-900">Boarder</h3>
                      <p className="text-sm text-purple-700">Hostel: {user.hostelBlock} • Room: {user.roomNumber}</p>
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Attendance</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{attendancePercentage}%</div>
                <p className="text-xs text-muted-foreground">{presentDays}/{totalDays} days present</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Overall Performance</CardTitle>
                <BookOpen className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{marksPercentage}%</div>
                <p className="text-xs text-muted-foreground">{totalMarks}/{maxMarks} marks</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pending Fees</CardTitle>
                <CreditCard className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹{pendingFees.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">Out of ₹{totalFees.toLocaleString()}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Rank</CardTitle>
                <Award className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">5th</div>
                <p className="text-xs text-muted-foreground">In class</p>
              </CardContent>
            </Card>
          </div>

          {/* Bio Data */}
          <Card>
            <CardHeader>
              <CardTitle>Bio Data</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Blood Group</label>
                  <p className="text-lg font-semibold">{user.bloodGroup}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Parent Name</label>
                  <p className="text-lg font-semibold">{user.parentName}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Parent Phone</label>
                  <p className="text-lg font-semibold">{user.parentPhone}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Parent Email</label>
                  <p className="text-lg font-semibold">{user.parentEmail}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Emergency Contact</label>
                  <p className="text-lg font-semibold">{user.emergencyContact}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Date of Birth</label>
                  <p className="text-lg font-semibold">{user.dateOfBirth}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Marks */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockMarks.slice(0, 3).map((mark) => (
                  <div key={mark.subject} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div>
                      <p className="font-medium">{mark.subject}</p>
                      <p className="text-sm text-muted-foreground">{mark.teacher}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold">{mark.grade}</p>
                      <p className="text-sm text-muted-foreground">{mark.total}/200</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
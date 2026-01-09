'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import DashboardLayout from '@/components/DashboardLayout';
import ProtectedRoute from '@/components/ProtectedRoute';
import { getCurrentUser, mockClasses } from '@/lib/mock-data';
import { Calendar, Save } from 'lucide-react';

export default function StaffAttendance() {
  const [user, setUser] = useState(null);
  const [selectedClass, setSelectedClass] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
  }, []);

  useEffect(() => {
    if (selectedClass) {
      // Mock students for selected class
      const mockStudents = Array.from({ length: 40 }, (_, i) => ({
        id: `${i + 1}`,
        rollNumber: `STU${String(i + 1).padStart(3, '0')}`,
        name: `Student ${i + 1}`,
        present: true
      }));
      setStudents(mockStudents);
    }
  }, [selectedClass]);

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const myClasses = mockClasses.filter(c => 
    user.assignedClasses.includes(`${c.className}-${c.section}`)
  );

  const toggleAttendance = (id) => {
    setStudents(students.map(s => 
      s.id === id ? { ...s, present: !s.present } : s
    ));
  };

  const markAllPresent = () => {
    setStudents(students.map(s => ({ ...s, present: true })));
  };

  const markAllAbsent = () => {
    setStudents(students.map(s => ({ ...s, present: false })));
  };

  const saveAttendance = () => {
    alert('Attendance saved successfully! (Mock)');
  };

  const presentCount = students.filter(s => s.present).length;
  const absentCount = students.length - presentCount;

  return (
    <ProtectedRoute allowedRoles={['STAFF']}>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold">Mark Attendance</h1>
            <p className="text-muted-foreground">Take attendance for your classes</p>
          </div>

          {/* Class Selection */}
          <Card>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Select Class</label>
                  <Select value={selectedClass} onValueChange={setSelectedClass}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a class" />
                    </SelectTrigger>
                    <SelectContent>
                      {myClasses.map((cls) => (
                        <SelectItem key={cls.id} value={`${cls.className}-${cls.section}`}>
                          Class {cls.className}-{cls.section} ({cls.strength} students)
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2 border rounded-md"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Quick Actions</label>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={markAllPresent}>
                      All Present
                    </Button>
                    <Button variant="outline" size="sm" onClick={markAllAbsent}>
                      All Absent
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {selectedClass && students.length > 0 && (
            <>
              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                <Card>
                  <CardContent className="pt-6">
                    <p className="text-sm text-muted-foreground">Total Students</p>
                    <p className="text-3xl font-bold">{students.length}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <p className="text-sm text-muted-foreground">Present</p>
                    <p className="text-3xl font-bold text-green-600">{presentCount}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <p className="text-sm text-muted-foreground">Absent</p>
                    <p className="text-3xl font-bold text-red-600">{absentCount}</p>
                  </CardContent>
                </Card>
              </div>

              {/* Student List */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Students - {selectedClass}</CardTitle>
                  <Button onClick={saveAttendance}>
                    <Save className="h-4 w-4 mr-2" />
                    Save Attendance
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {students.map((student) => (
                      <div
                        key={student.id}
                        className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50"
                      >
                        <div className="flex items-center gap-3">
                          <Checkbox
                            checked={student.present}
                            onCheckedChange={() => toggleAttendance(student.id)}
                          />
                          <div>
                            <p className="font-medium">{student.name}</p>
                            <p className="text-sm text-muted-foreground">{student.rollNumber}</p>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          student.present ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {student.present ? 'Present' : 'Absent'}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {!selectedClass && (
            <Card className="bg-muted/50">
              <CardContent className="pt-6 text-center">
                <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-lg font-medium">Select a class to mark attendance</p>
                <p className="text-sm text-muted-foreground mt-2">Choose a class from the dropdown above</p>
              </CardContent>
            </Card>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
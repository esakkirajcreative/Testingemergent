'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import DashboardLayout from '@/components/DashboardLayout';
import ProtectedRoute from '@/components/ProtectedRoute';
import { getCurrentUser, mockClasses } from '@/lib/mock-data';
import { BookOpen, Save } from 'lucide-react';

export default function StaffMarks() {
  const [user, setUser] = useState(null);
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedTerm, setSelectedTerm] = useState('term1');
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
  }, []);

  useEffect(() => {
    if (selectedClass && selectedSubject) {
      // Mock students for selected class
      const mockStudents = Array.from({ length: 40 }, (_, i) => ({
        id: `${i + 1}`,
        rollNumber: `STU${String(i + 1).padStart(3, '0')}`,
        name: `Student ${i + 1}`,
        marks: 0
      }));
      setStudents(mockStudents);
    }
  }, [selectedClass, selectedSubject]);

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

  const updateMarks = (id, value) => {
    const marks = parseInt(value) || 0;
    if (marks >= 0 && marks <= 100) {
      setStudents(students.map(s => 
        s.id === id ? { ...s, marks } : s
      ));
    }
  };

  const saveMarks = () => {
    alert('Marks saved successfully! (Mock)');
  };

  const averageMarks = students.length > 0 
    ? (students.reduce((sum, s) => sum + s.marks, 0) / students.length).toFixed(2)
    : 0;

  return (
    <ProtectedRoute allowedRoles={['STAFF']}>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold">Enter Marks</h1>
            <p className="text-muted-foreground">Record student marks for your subjects</p>
          </div>

          {/* Selection Controls */}
          <Card>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Select Class</label>
                  <Select value={selectedClass} onValueChange={setSelectedClass}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a class" />
                    </SelectTrigger>
                    <SelectContent>
                      {myClasses.map((cls) => (
                        <SelectItem key={cls.id} value={`${cls.className}-${cls.section}`}>
                          Class {cls.className}-{cls.section}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Select Subject</label>
                  <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a subject" />
                    </SelectTrigger>
                    <SelectContent>
                      {user.subjects.map((subject) => (
                        <SelectItem key={subject} value={subject}>
                          {subject}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Select Term</label>
                  <Select value={selectedTerm} onValueChange={setSelectedTerm}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="term1">Term 1</SelectItem>
                      <SelectItem value="term2">Term 2</SelectItem>
                      <SelectItem value="final">Final Exam</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Actions</label>
                  <Button className="w-full" onClick={saveMarks}>
                    <Save className="h-4 w-4 mr-2" />
                    Save Marks
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {selectedClass && selectedSubject && students.length > 0 && (
            <>
              {/* Stats */}
              <div className="grid grid-cols-4 gap-4">
                <Card>
                  <CardContent className="pt-6">
                    <p className="text-sm text-muted-foreground">Total Students</p>
                    <p className="text-3xl font-bold">{students.length}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <p className="text-sm text-muted-foreground">Average Marks</p>
                    <p className="text-3xl font-bold">{averageMarks}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <p className="text-sm text-muted-foreground">Subject</p>
                    <p className="text-lg font-bold">{selectedSubject}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <p className="text-sm text-muted-foreground">Term</p>
                    <p className="text-lg font-bold capitalize">{selectedTerm}</p>
                  </CardContent>
                </Card>
              </div>

              {/* Marks Entry */}
              <Card>
                <CardHeader>
                  <CardTitle>Students - {selectedClass}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {students.map((student) => (
                      <div
                        key={student.id}
                        className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50"
                      >
                        <div className="flex-1">
                          <p className="font-medium">{student.name}</p>
                          <p className="text-sm text-muted-foreground">{student.rollNumber}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Input
                            type="number"
                            min="0"
                            max="100"
                            value={student.marks}
                            onChange={(e) => updateMarks(student.id, e.target.value)}
                            className="w-24 text-center"
                            placeholder="0"
                          />
                          <span className="text-muted-foreground">/ 100</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {(!selectedClass || !selectedSubject) && (
            <Card className="bg-muted/50">
              <CardContent className="pt-6 text-center">
                <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-lg font-medium">Select class and subject to enter marks</p>
                <p className="text-sm text-muted-foreground mt-2">Choose from the dropdowns above</p>
              </CardContent>
            </Card>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
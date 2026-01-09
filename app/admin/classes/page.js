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
import { mockClasses, mockUsers } from '@/lib/mock-data';
import { Plus, Edit, Trash2 } from 'lucide-react';

export default function AdminClasses() {
  const [open, setOpen] = useState(false);
  const [className, setClassName] = useState('');
  const [section, setSection] = useState('');
  const [classTeacher, setClassTeacher] = useState('');
  const [strength, setStrength] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Class created successfully! (Mock)');
    setOpen(false);
    setClassName('');
    setSection('');
    setClassTeacher('');
    setStrength('');
  };

  return (
    <ProtectedRoute allowedRoles={['ADMIN']}>
      <DashboardLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Class Management</h1>
              <p className="text-muted-foreground">Create and manage classes</p>
            </div>
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Class
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create New Class</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label htmlFor="className">Class</Label>
                    <Select value={className} onValueChange={setClassName}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select class" />
                      </SelectTrigger>
                      <SelectContent>
                        {['9', '10', '11', '12'].map((cls) => (
                          <SelectItem key={cls} value={cls}>
                            Class {cls}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="section">Section</Label>
                    <Select value={section} onValueChange={setSection}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select section" />
                      </SelectTrigger>
                      <SelectContent>
                        {['A', 'B', 'C', 'D'].map((sec) => (
                          <SelectItem key={sec} value={sec}>
                            Section {sec}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="classTeacher">Class Teacher</Label>
                    <Select value={classTeacher} onValueChange={setClassTeacher}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select class teacher" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockUsers.staff.map((staff) => (
                          <SelectItem key={staff.id} value={staff.name}>
                            {staff.name} ({staff.designation})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="strength">Maximum Strength</Label>
                    <Input
                      id="strength"
                      type="number"
                      placeholder="Enter maximum students"
                      value={strength}
                      onChange={(e) => setStrength(e.target.value)}
                      required
                    />
                  </div>

                  <div className="flex gap-2 justify-end">
                    <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit">Create Class</Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {/* Classes by Grade */}
          {['9', '10', '11', '12'].map((grade) => {
            const gradeClasses = mockClasses.filter(c => c.className === grade);
            if (gradeClasses.length === 0) return null;

            return (
              <Card key={grade}>
                <CardHeader>
                  <CardTitle>Class {grade}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4">Section</th>
                          <th className="text-left py-3 px-4">Class Teacher</th>
                          <th className="text-center py-3 px-4">Strength</th>
                          <th className="text-center py-3 px-4">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {gradeClasses.map((cls) => (
                          <tr key={cls.id} className="border-b hover:bg-muted/50">
                            <td className="py-3 px-4 font-medium">{cls.section}</td>
                            <td className="py-3 px-4">{cls.classTeacher}</td>
                            <td className="py-3 px-4 text-center">{cls.strength}</td>
                            <td className="py-3 px-4">
                              <div className="flex items-center justify-center gap-2">
                                <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
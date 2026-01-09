'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import DashboardLayout from '@/components/DashboardLayout';
import ProtectedRoute from '@/components/ProtectedRoute';
import { mockAcademicYears } from '@/lib/mock-data';
import { Save, Calendar, Settings as SettingsIcon } from 'lucide-react';

export default function AdminSettings() {
  const [schoolName, setSchoolName] = useState('Stanes School');
  const [academicYear, setAcademicYear] = useState('2024-2025');
  const [email, setEmail] = useState('admin@stanesschool.com');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [address, setAddress] = useState('123 School Road, City, State - 600001');

  const handleSave = () => {
    alert('Settings saved successfully! (Mock)');
  };

  return (
    <ProtectedRoute allowedRoles={['ADMIN']}>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold">Settings</h1>
            <p className="text-muted-foreground">Manage school settings and academic year</p>
          </div>

          {/* Academic Year */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Academic Year Management
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="academicYear">Current Academic Year</Label>
                  <Select value={academicYear} onValueChange={setAcademicYear}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {mockAcademicYears.map((year) => (
                        <SelectItem key={year.id} value={year.year}>
                          {year.year} {year.status === 'active' && '(Active)'}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-md">
                  <h4 className="font-semibold text-blue-900 mb-2">Academic Year Features</h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Switch between academic years to view historical data</li>
                    <li>• Past year data is read-only and archived</li>
                    <li>• All reports can be generated for any academic year</li>
                    <li>• Fee structure is maintained separately for each year</li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h4 className="font-medium">Academic Years History</h4>
                  <div className="space-y-2">
                    {mockAcademicYears.map((year) => (
                      <div
                        key={year.id}
                        className="flex items-center justify-between p-3 border rounded-lg"
                      >
                        <span className="font-medium">{year.year}</span>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          year.status === 'active'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {year.status === 'active' ? 'Active' : 'Completed'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* School Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <SettingsIcon className="h-5 w-5" />
                School Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="schoolName">School Name</Label>
                  <Input
                    id="schoolName"
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">School Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">School Phone</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">School Address</Label>
                  <Input
                    id="address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>

                <Button onClick={handleSave}>
                  <Save className="h-4 w-4 mr-2" />
                  Save Settings
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* System Information */}
          <Card>
            <CardHeader>
              <CardTitle>System Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Version</p>
                  <p className="font-medium">v1.0.0</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Last Backup</p>
                  <p className="font-medium">June 10, 2025</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Database</p>
                  <p className="font-medium">PostgreSQL (Neon)</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Storage</p>
                  <p className="font-medium">Supabase Storage</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Danger Zone */}
          <Card className="border-red-200">
            <CardHeader>
              <CardTitle className="text-red-600">Danger Zone</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border border-red-200 rounded-lg">
                  <div>
                    <p className="font-medium">Reset Password Logs</p>
                    <p className="text-sm text-muted-foreground">Clear all password reset history</p>
                  </div>
                  <Button variant="outline" className="text-red-600 border-red-200 hover:bg-red-50">
                    Reset Logs
                  </Button>
                </div>

                <div className="flex items-center justify-between p-3 border border-red-200 rounded-lg">
                  <div>
                    <p className="font-medium">Archive Academic Year</p>
                    <p className="text-sm text-muted-foreground">Archive current year and start new session</p>
                  </div>
                  <Button variant="outline" className="text-red-600 border-red-200 hover:bg-red-50">
                    Archive Year
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
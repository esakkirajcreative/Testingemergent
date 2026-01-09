'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import DashboardLayout from '@/components/DashboardLayout';
import ProtectedRoute from '@/components/ProtectedRoute';
import { Download, FileText, BarChart3 } from 'lucide-react';

export default function AdminReports() {
  const [reportType, setReportType] = useState('');
  const [academicYear, setAcademicYear] = useState('2024-2025');
  const [selectedClass, setSelectedClass] = useState('');

  const handleGenerateReport = () => {
    if (!reportType) {
      alert('Please select a report type');
      return;
    }
    alert(`Generating ${reportType} report... (Mock)`);
  };

  const reportTypes = [
    { value: 'attendance', label: 'Attendance Report', description: 'Class-wise attendance statistics' },
    { value: 'academic', label: 'Academic Performance', description: 'Subject-wise marks and grades' },
    { value: 'fees', label: 'Fee Collection Report', description: 'Payment status and collection data' },
    { value: 'student', label: 'Student Directory', description: 'Complete student information' },
    { value: 'staff', label: 'Staff Directory', description: 'Staff details and assignments' },
  ];

  return (
    <ProtectedRoute allowedRoles={['ADMIN']}>
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold">Reports & Analytics</h1>
            <p className="text-muted-foreground">Generate school-wide reports</p>
          </div>

          {/* Report Generation */}
          <Card>
            <CardHeader>
              <CardTitle>Generate Report</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Report Type</label>
                  <Select value={reportType} onValueChange={setReportType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select report type" />
                    </SelectTrigger>
                    <SelectContent>
                      {reportTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Academic Year</label>
                  <Select value={academicYear} onValueChange={setAcademicYear}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2024-2025">2024-2025 (Current)</SelectItem>
                      <SelectItem value="2023-2024">2023-2024</SelectItem>
                      <SelectItem value="2022-2023">2022-2023</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Class (Optional)</label>
                  <Select value={selectedClass} onValueChange={setSelectedClass}>
                    <SelectTrigger>
                      <SelectValue placeholder="All classes" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Classes</SelectItem>
                      <SelectItem value="9">Class 9</SelectItem>
                      <SelectItem value="10">Class 10</SelectItem>
                      <SelectItem value="11">Class 11</SelectItem>
                      <SelectItem value="12">Class 12</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">&nbsp;</label>
                  <Button className="w-full" onClick={handleGenerateReport}>
                    <Download className="h-4 w-4 mr-2" />
                    Generate PDF
                  </Button>
                </div>
              </div>

              {reportType && (
                <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-md">
                  <p className="text-sm text-blue-800">
                    <strong>Selected:</strong> {reportTypes.find(r => r.value === reportType)?.label}
                    <br />
                    {reportTypes.find(r => r.value === reportType)?.description}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Average Attendance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">92.5%</div>
                <p className="text-xs text-muted-foreground mt-1">School-wide (This month)</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Pass Percentage</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">95.8%</div>
                <p className="text-xs text-muted-foreground mt-1">Last academic year</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Fee Collection</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">86%</div>
                <p className="text-xs text-muted-foreground mt-1">Current year</p>
              </CardContent>
            </Card>
          </div>

          {/* Available Reports */}
          <Card>
            <CardHeader>
              <CardTitle>Available Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {reportTypes.map((report) => (
                  <div
                    key={report.value}
                    className="p-4 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                    onClick={() => setReportType(report.value)}
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <FileText className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">{report.label}</h3>
                        <p className="text-sm text-muted-foreground">{report.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Class-wise Performance */}
          <Card>
            <CardHeader>
              <CardTitle>Class-wise Performance Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4">Class</th>
                      <th className="text-center py-3 px-4">Students</th>
                      <th className="text-center py-3 px-4">Avg Attendance</th>
                      <th className="text-center py-3 px-4">Avg Marks</th>
                      <th className="text-center py-3 px-4">Fee Collection</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { class: '9', students: 78, attendance: 91, marks: 75, fees: 85 },
                      { class: '10', students: 82, attendance: 93, marks: 78, fees: 88 },
                      { class: '11', students: 71, attendance: 92, marks: 76, fees: 84 },
                      { class: '12', students: 62, attendance: 94, marks: 80, fees: 90 },
                    ].map((data) => (
                      <tr key={data.class} className="border-b hover:bg-muted/50">
                        <td className="py-3 px-4 font-medium">Class {data.class}</td>
                        <td className="py-3 px-4 text-center">{data.students}</td>
                        <td className="py-3 px-4 text-center">{data.attendance}%</td>
                        <td className="py-3 px-4 text-center">{data.marks}%</td>
                        <td className="py-3 px-4 text-center">{data.fees}%</td>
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
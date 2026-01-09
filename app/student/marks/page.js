'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import DashboardLayout from '@/components/DashboardLayout';
import ProtectedRoute from '@/components/ProtectedRoute';
import { mockMarks } from '@/lib/mock-data';
import { Download } from 'lucide-react';

export default function StudentMarks() {
  const totalMarks = mockMarks.reduce((sum, m) => sum + m.total, 0);
  const maxMarks = mockMarks.length * 200;
  const percentage = ((totalMarks / maxMarks) * 100).toFixed(2);

  return (
    <ProtectedRoute allowedRoles={['STUDENT']}>
      <DashboardLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Marks & Report Cards</h1>
              <p className="text-muted-foreground">View your academic performance</p>
            </div>
            <Button>
              <Download className="h-4 w-4 mr-2" />
              Download Report Card
            </Button>
          </div>

          {/* Overall Performance */}
          <Card>
            <CardHeader>
              <CardTitle>Overall Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground mb-2">Total Marks</p>
                  <p className="text-4xl font-bold">{totalMarks}/{maxMarks}</p>
                </div>
                <div className="text-center p-6 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground mb-2">Percentage</p>
                  <p className="text-4xl font-bold">{percentage}%</p>
                </div>
                <div className="text-center p-6 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground mb-2">Grade</p>
                  <p className="text-4xl font-bold">A</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Subject-wise Marks */}
          <Card>
            <CardHeader>
              <CardTitle>Subject-wise Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4">Subject</th>
                      <th className="text-left py-3 px-4">Teacher</th>
                      <th className="text-center py-3 px-4">Term 1</th>
                      <th className="text-center py-3 px-4">Term 2</th>
                      <th className="text-center py-3 px-4">Total</th>
                      <th className="text-center py-3 px-4">Grade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockMarks.map((mark, index) => (
                      <tr key={index} className="border-b hover:bg-muted/50">
                        <td className="py-3 px-4 font-medium">{mark.subject}</td>
                        <td className="py-3 px-4 text-muted-foreground">{mark.teacher}</td>
                        <td className="py-3 px-4 text-center">{mark.term1}/100</td>
                        <td className="py-3 px-4 text-center">{mark.term2}/100</td>
                        <td className="py-3 px-4 text-center font-semibold">{mark.total}/200</td>
                        <td className="py-3 px-4 text-center">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            mark.grade.startsWith('A') ? 'bg-green-100 text-green-800' :
                            mark.grade.startsWith('B') ? 'bg-blue-100 text-blue-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {mark.grade}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Performance Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Term-wise Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockMarks.map((mark, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{mark.subject}</span>
                      <span className="text-muted-foreground">{mark.total}/200</span>
                    </div>
                    <div className="flex gap-2">
                      <div className="flex-1 bg-muted rounded-full overflow-hidden h-6">
                        <div
                          className="bg-blue-500 h-full flex items-center justify-center text-xs text-white font-medium"
                          style={{ width: `${(mark.term1/100)*100}%` }}
                        >
                          T1: {mark.term1}
                        </div>
                      </div>
                      <div className="flex-1 bg-muted rounded-full overflow-hidden h-6">
                        <div
                          className="bg-green-500 h-full flex items-center justify-center text-xs text-white font-medium"
                          style={{ width: `${(mark.term2/100)*100}%` }}
                        >
                          T2: {mark.term2}
                        </div>
                      </div>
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
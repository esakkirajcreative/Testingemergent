'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { authenticateUser, setCurrentUser } from '@/lib/mock-data';
import { setAuthToken } from '@/lib/auth';

export default function LoginPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('student');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const role = activeTab.toUpperCase();
    const result = authenticateUser(username, password, role);

    if (result.success) {
      // Mock JWT token
      const mockToken = btoa(JSON.stringify({ userId: result.user.id, role: result.user.role }));
      setAuthToken(mockToken);
      setCurrentUser(result.user);

      // Redirect based on role
      if (role === 'STUDENT') {
        router.push('/student/dashboard');
      } else if (role === 'STAFF') {
        router.push('/staff/dashboard');
      } else if (role === 'ADMIN') {
        router.push('/admin/dashboard');
      }
    } else {
      setError(result.error || 'Invalid credentials');
      setLoading(false);
    }
  };

  const getPlaceholders = () => {
    if (activeTab === 'student') {
      return {
        username: 'Roll Number (e.g., STU001)',
        password: 'Date of Birth (YYYY-MM-DD)',
        hint: 'Use: STU001 / 2010-05-15'
      };
    } else if (activeTab === 'staff') {
      return {
        username: 'Staff ID (e.g., STAFF001)',
        password: 'Staff ID (Default)',
        hint: 'Use: STAFF001 / STAFF001'
      };
    } else {
      return {
        username: 'Admin ID (e.g., ADMIN001)',
        password: 'Admin ID (Default)',
        hint: 'Use: ADMIN001 / ADMIN001'
      };
    }
  };

  const placeholders = getPlaceholders();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-4">
            <GraduationCap className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">Stanes School</h1>
          <p className="text-muted-foreground mt-2">School Information System</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Sign In</CardTitle>
            <CardDescription>Choose your role and enter your credentials</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="student">Student</TabsTrigger>
                <TabsTrigger value="staff">Staff</TabsTrigger>
                <TabsTrigger value="admin">Admin</TabsTrigger>
              </TabsList>

              <TabsContent value={activeTab} className="mt-6">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="username">Username</Label>
                    <Input
                      id="username"
                      placeholder={placeholders.username}
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder={placeholders.password}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>

                  {error && (
                    <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
                      {error}
                    </div>
                  )}

                  <div className="p-3 text-xs text-blue-600 bg-blue-50 border border-blue-200 rounded-md">
                    <strong>Demo Credentials:</strong> {placeholders.hint}
                  </div>

                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? 'Signing in...' : 'Sign In'}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <p className="text-center text-sm text-muted-foreground mt-6">
          {activeTab === 'student' && 'Students cannot change password. Contact your Class Teacher for password reset.'}
          {activeTab === 'staff' && 'Staff can change password after login.'}
          {activeTab === 'admin' && 'Admin can change password after login.'}
        </p>
      </div>
    </div>
  );
}
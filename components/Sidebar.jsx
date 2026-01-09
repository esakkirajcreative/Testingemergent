'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  Calendar, 
  BookOpen, 
  FileText, 
  CreditCard,
  Users,
  Settings,
  LogOut,
  GraduationCap,
  ClipboardList,
  DollarSign,
  BarChart
} from 'lucide-react';
import { getCurrentUser, logout } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';

const studentMenuItems = [
  { href: '/student/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/student/attendance', label: 'Attendance', icon: Calendar },
  { href: '/student/marks', label: 'Marks', icon: BookOpen },
  { href: '/student/leave', label: 'Leave', icon: FileText },
  { href: '/student/fees', label: 'Fees', icon: CreditCard },
];

const staffMenuItems = [
  { href: '/staff/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/staff/attendance', label: 'Attendance', icon: Calendar },
  { href: '/staff/marks', label: 'Marks Entry', icon: BookOpen },
  { href: '/staff/leave-approval', label: 'Leave Approval', icon: ClipboardList },
  { href: '/staff/my-leave', label: 'My Leave', icon: FileText },
];

const adminMenuItems = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/classes', label: 'Classes', icon: GraduationCap },
  { href: '/admin/staff', label: 'Staff', icon: Users },
  { href: '/admin/fees', label: 'Fee Management', icon: DollarSign },
  { href: '/admin/reports', label: 'Reports', icon: BarChart },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const user = getCurrentUser();

  if (!user) return null;

  let menuItems = [];
  if (user.role === 'STUDENT') menuItems = studentMenuItems;
  else if (user.role === 'STAFF') menuItems = staffMenuItems;
  else if (user.role === 'ADMIN') menuItems = adminMenuItems;

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <div className="flex flex-col h-full bg-card border-r border-border">
      <div className="p-6 border-b border-border">
        <h1 className="text-2xl font-bold text-primary">Stanes School</h1>
        <p className="text-sm text-muted-foreground mt-1">{user.role}</p>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3 px-4 py-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-sm font-medium text-primary">
              {user.name?.charAt(0) || 'U'}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{user.name}</p>
            <p className="text-xs text-muted-foreground truncate">
              {user.rollNumber || user.staffId}
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          className="w-full justify-start gap-3"
          onClick={handleLogout}
        >
          <LogOut className="h-5 w-5" />
          <span>Logout</span>
        </Button>
      </div>
    </div>
  );
}
// Mock data for the School Information System

export const mockUsers = {
  students: [
    {
      id: '1',
      rollNumber: 'STU001',
      name: 'Rahul Kumar',
      dateOfBirth: '2010-05-15',
      class: '10',
      section: 'A',
      type: 'day-scholar',
      bloodGroup: 'O+',
      parentName: 'Mr. Kumar',
      parentPhone: '+91 9876543210',
      parentEmail: 'kumar@email.com',
      emergencyContact: '+91 9876543211',
      busRoute: 'Route 5',
      busNumber: 'TN-01-1234',
      profileImage: '/api/placeholder/100/100'
    },
    {
      id: '2',
      rollNumber: 'STU002',
      name: 'Priya Sharma',
      dateOfBirth: '2010-08-22',
      class: '10',
      section: 'B',
      type: 'boarder',
      bloodGroup: 'A+',
      parentName: 'Mrs. Sharma',
      parentPhone: '+91 9876543220',
      parentEmail: 'sharma@email.com',
      emergencyContact: '+91 9876543221',
      hostelBlock: 'Block A',
      roomNumber: '205',
      profileImage: '/api/placeholder/100/100'
    }
  ],
  staff: [
    {
      id: '1',
      staffId: 'STAFF001',
      name: 'Mrs. Lakshmi',
      role: 'STAFF',
      designation: 'Class Teacher',
      isClassTeacher: true,
      assignedClasses: ['10-A'],
      subjects: ['Mathematics', 'Physics'],
      email: 'lakshmi@school.com',
      phone: '+91 9876543230',
      profileImage: '/api/placeholder/100/100'
    },
    {
      id: '2',
      staffId: 'STAFF002',
      name: 'Mr. Ravi',
      role: 'STAFF',
      designation: 'Subject Teacher',
      isClassTeacher: false,
      assignedClasses: ['10-A', '10-B', '9-A'],
      subjects: ['English', 'History'],
      email: 'ravi@school.com',
      phone: '+91 9876543240',
      profileImage: '/api/placeholder/100/100'
    }
  ],
  admin: [
    {
      id: '1',
      staffId: 'ADMIN001',
      name: 'Dr. Principal',
      role: 'ADMIN',
      designation: 'Principal',
      email: 'principal@school.com',
      phone: '+91 9876543250',
      profileImage: '/api/placeholder/100/100'
    }
  ]
};

export const mockAttendance = [
  { date: '2025-06-01', status: 'present' },
  { date: '2025-06-02', status: 'present' },
  { date: '2025-06-03', status: 'absent' },
  { date: '2025-06-04', status: 'present' },
  { date: '2025-06-05', status: 'present' },
  { date: '2025-06-06', status: 'present' },
  { date: '2025-06-07', status: 'present' },
  { date: '2025-06-08', status: 'present' },
  { date: '2025-06-09', status: 'leave' },
  { date: '2025-06-10', status: 'present' }
];

export const mockMarks = [
  {
    subject: 'Mathematics',
    term1: 85,
    term2: 88,
    total: 173,
    grade: 'A',
    teacher: 'Mrs. Lakshmi'
  },
  {
    subject: 'Physics',
    term1: 78,
    term2: 82,
    total: 160,
    grade: 'B+',
    teacher: 'Mrs. Lakshmi'
  },
  {
    subject: 'Chemistry',
    term1: 90,
    term2: 92,
    total: 182,
    grade: 'A+',
    teacher: 'Mr. Kumar'
  },
  {
    subject: 'English',
    term1: 75,
    term2: 80,
    total: 155,
    grade: 'B+',
    teacher: 'Mr. Ravi'
  },
  {
    subject: 'Computer Science',
    term1: 95,
    term2: 93,
    total: 188,
    grade: 'A+',
    teacher: 'Mrs. Priya'
  }
];

export const mockLeaveApplications = [
  {
    id: '1',
    studentName: 'Rahul Kumar',
    rollNumber: 'STU001',
    class: '10-A',
    fromDate: '2025-06-15',
    toDate: '2025-06-17',
    reason: 'Family function',
    status: 'pending',
    appliedDate: '2025-06-10'
  },
  {
    id: '2',
    studentName: 'Priya Sharma',
    rollNumber: 'STU002',
    class: '10-B',
    fromDate: '2025-06-12',
    toDate: '2025-06-12',
    reason: 'Medical appointment',
    status: 'approved',
    approvedBy: 'Mrs. Lakshmi',
    appliedDate: '2025-06-08',
    approvedDate: '2025-06-09'
  }
];

export const mockFees = {
  structure: [
    { category: 'Tuition Fee', amount: 25000, paid: true },
    { category: 'Transport Fee', amount: 8000, paid: true },
    { category: 'Activity Fee', amount: 3000, paid: false },
    { category: 'Library Fee', amount: 2000, paid: false },
    { category: 'Lab Fee', amount: 5000, paid: true }
  ],
  transactions: [
    {
      id: 'TXN001',
      date: '2025-04-15',
      amount: 25000,
      category: 'Tuition Fee',
      method: 'Online',
      status: 'success',
      receiptNo: 'REC-2025-001'
    },
    {
      id: 'TXN002',
      date: '2025-04-20',
      amount: 8000,
      category: 'Transport Fee',
      method: 'Online',
      status: 'success',
      receiptNo: 'REC-2025-002'
    },
    {
      id: 'TXN003',
      date: '2025-05-10',
      amount: 5000,
      category: 'Lab Fee',
      method: 'Card',
      status: 'success',
      receiptNo: 'REC-2025-003'
    }
  ]
};

export const mockClasses = [
  { id: '1', className: '9', section: 'A', classTeacher: 'Mrs. Lakshmi', strength: 40 },
  { id: '2', className: '9', section: 'B', classTeacher: 'Mr. Ravi', strength: 38 },
  { id: '3', className: '10', section: 'A', classTeacher: 'Mrs. Priya', strength: 42 },
  { id: '4', className: '10', section: 'B', classTeacher: 'Mr. Kumar', strength: 40 },
  { id: '5', className: '11', section: 'A', classTeacher: 'Mrs. Sharma', strength: 35 },
  { id: '6', className: '11', section: 'B', classTeacher: 'Mr. Singh', strength: 36 },
  { id: '7', className: '12', section: 'A', classTeacher: 'Mrs. Reddy', strength: 30 },
  { id: '8', className: '12', section: 'B', classTeacher: 'Mr. Patel', strength: 32 }
];

export const mockAcademicYears = [
  { id: '1', year: '2024-2025', status: 'active' },
  { id: '2', year: '2023-2024', status: 'completed' },
  { id: '3', year: '2022-2023', status: 'completed' }
];

export function authenticateUser(username, password, role) {
  if (role === 'STUDENT') {
    const student = mockUsers.students.find(s => s.rollNumber === username);
    if (student && password === student.dateOfBirth) {
      return { success: true, user: { ...student, role: 'STUDENT' } };
    }
  } else if (role === 'STAFF') {
    const staff = mockUsers.staff.find(s => s.staffId === username);
    if (staff && password === staff.staffId) {
      return { success: true, user: staff };
    }
  } else if (role === 'ADMIN') {
    const admin = mockUsers.admin.find(a => a.staffId === username);
    if (admin && password === admin.staffId) {
      return { success: true, user: admin };
    }
  }
  return { success: false, error: 'Invalid credentials' };
}

export function getCurrentUser() {
  if (typeof window === 'undefined') return null;
  const userStr = localStorage.getItem('currentUser');
  return userStr ? JSON.parse(userStr) : null;
}

export function setCurrentUser(user) {
  if (typeof window === 'undefined') return;
  localStorage.setItem('currentUser', JSON.stringify(user));
}

export function logout() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('currentUser');
}
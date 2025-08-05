// HR Management constants and mock data

export const HR_METRICS = {
  TOTAL_EMPLOYEES: 1247,
  OPEN_POSITIONS: 23,
  APPLICATIONS: 1429,
  ATTENDANCE_RATE: 94.2,
} as const

export const EMPLOYEE_GROWTH_DATA = [
  { name: 'Jan', employees: 1180 },
  { name: 'Feb', employees: 1195 },
  { name: 'Mar', employees: 1210 },
  { name: 'Apr', employees: 1205 },
  { name: 'May', employees: 1220 },
  { name: 'Jun', employees: 1235 },
  { name: 'Jul', employees: 1228 },
  { name: 'Aug', employees: 1242 },
  { name: 'Sep', employees: 1238 },
  { name: 'Oct', employees: 1245 },
  { name: 'Nov', employees: 1250 },
  { name: 'Dec', employees: 1247 },
] as const

export const RECENT_HIRES_DATA = [
  {
    name: 'Sarah Martinez',
    role: 'Software Engineer',
    department: 'Engineering',
    timeAgo: '2 days ago',
  },
  {
    name: 'James Chen',
    role: 'UX Designer',
    department: 'Product Design',
    timeAgo: '5 days ago',
  },
  {
    name: 'Emily Parker',
    role: 'Marketing Manager',
    department: 'Marketing',
    timeAgo: '1 week ago',
  },
  {
    name: 'Michael Johnson',
    role: 'Data Analyst',
    department: 'Analytics',
    timeAgo: '1 week ago',
  },
  {
    name: 'Lisa Thompson',
    role: 'HR Specialist',
    department: 'Human Resources',
    timeAgo: '2 weeks ago',
  },
] as const

export const DEPARTMENTS = [
  'Engineering',
  'Product Design',
  'Marketing',
  'Analytics',
  'Human Resources',
  'Sales',
  'Customer Support',
  'Finance',
  'Operations',
] as const

export const EMPLOYMENT_TYPES = [
  'Full-time',
  'Part-time',
  'Contract',
  'Intern',
] as const

export const JOB_LEVELS = [
  'Junior',
  'Mid-level',
  'Senior',
  'Lead',
  'Manager',
  'Director',
  'VP',
  'C-level',
] as const 
export type UserRole = "owner" | "receptionist" | "trainer" | "member";

export type MembershipStatus = "active" | "expiring" | "expired" | "frozen";
export type PaymentStatus = "paid" | "due" | "overdue" | "partial";
export type PaymentMethod = "upi" | "cash" | "card" | "online";
export type AttendanceStatus = "checked-in" | "checked-out" | "absent";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar?: string;
  gymId: string;
}

export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  gender: "male" | "female" | "other";
  dateOfBirth: string;
  joinDate: string;
  membershipPlan: string;
  membershipStatus: MembershipStatus;
  membershipExpiry: string;
  trainerId?: string;
  trainerName?: string;
  isPTClient: boolean;
  attendancePercentage: number;
  totalVisits: number;
  lastVisit: string;
  pendingDues: number;
  emergencyContact: string;
  address: string;
  bloodGroup: string;
  weight?: number;
  height?: number;
  goal: string;
}

export interface Trainer {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  specialization: string;
  assignedMembers: number;
  maxCapacity: number;
  rating: number;
  joinDate: string;
  salary: number;
  ptRate: number;
  status: "active" | "on-leave" | "inactive";
  certifications: string[];
  schedule: TrainerSchedule[];
}

export interface TrainerSchedule {
  day: string;
  startTime: string;
  endTime: string;
  isOff: boolean;
}

export interface Payment {
  id: string;
  memberId: string;
  memberName: string;
  amount: number;
  status: PaymentStatus;
  method: PaymentMethod;
  date: string;
  dueDate: string;
  plan: string;
  invoiceNo: string;
  description: string;
  receivedBy?: string;
  upiRef?: string;
}

export interface AttendanceRecord {
  id: string;
  memberId: string;
  memberName: string;
  memberAvatar?: string;
  checkInTime: string;
  checkOutTime?: string;
  date: string;
  status: AttendanceStatus;
}

export interface MembershipPlan {
  id: string;
  name: string;
  duration: number; // months
  price: number;
  features: string[];
  isPopular: boolean;
  ptSessions?: number;
  category: "basic" | "standard" | "premium" | "pt";
}

export interface Notification {
  id: string;
  type: "expiry" | "payment" | "attendance" | "system" | "trainer";
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  actionUrl?: string;
  memberId?: string;
  memberName?: string;
  priority: "low" | "medium" | "high";
}

export interface WorkoutPlan {
  id: string;
  name: string;
  day: string;
  exercises: Exercise[];
  assignedBy: string;
  createdAt: string;
}

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  weight?: string;
  restTime?: string;
  notes?: string;
}

export interface DietPlan {
  id: string;
  name: string;
  meals: Meal[];
  assignedBy: string;
  targetCalories: number;
  targetProtein: number;
  createdAt: string;
}

export interface Meal {
  name: string;
  time: string;
  items: string[];
  calories: number;
  protein: number;
}

export interface BodyMeasurement {
  date: string;
  weight: number;
  chest?: number;
  waist?: number;
  hips?: number;
  biceps?: number;
  thighs?: number;
  bodyFat?: number;
}

export interface GymSettings {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  logo?: string;
  ownerName: string;
  gstNumber?: string;
  upiId?: string;
  openTime: string;
  closeTime: string;
  timezone: string;
}

// Navigation items per role
export interface NavItem {
  label: string;
  href: string;
  icon: string;
  badge?: number;
  roles: UserRole[];
}

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: "basic-1",
    name: "Basic Monthly",
    duration: 1,
    price: 800,
    features: ["Gym access", "Locker", "Water"],
    isPopular: false,
    category: "basic",
  },
  {
    id: "standard-3",
    name: "Standard Quarterly",
    duration: 3,
    price: 2100,
    features: ["Gym access", "Locker", "Water", "Group classes"],
    isPopular: true,
    category: "standard",
  },
  {
    id: "premium-6",
    name: "Premium Half-Yearly",
    duration: 6,
    price: 3600,
    features: ["Gym access", "Locker", "Water", "Group classes", "Diet chart", "InBody scan"],
    isPopular: false,
    category: "premium",
  },
  {
    id: "premium-12",
    name: "Premium Annual",
    duration: 12,
    price: 6000,
    features: ["Gym access", "Locker", "Water", "Group classes", "Diet chart", "InBody scan", "Free merchandise"],
    isPopular: false,
    category: "premium",
  },
  {
    id: "pt-12",
    name: "PT Monthly (12 sessions)",
    duration: 1,
    price: 3000,
    features: ["Personal trainer", "Custom workout", "Diet plan", "All premium features"],
    isPopular: false,
    ptSessions: 12,
    category: "pt",
  },
  {
    id: "pt-24",
    name: "PT Monthly (24 sessions)",
    duration: 1,
    price: 5000,
    features: ["Personal trainer", "Custom workout", "Diet plan", "All premium features", "Supplement guidance"],
    isPopular: false,
    ptSessions: 24,
    category: "pt",
  },
];

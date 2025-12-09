
export enum ChatSender {
  USER = 'user',
  BOT = 'bot',
  SYSTEM = 'system'
}

export interface Message {
  id: string;
  sender: ChatSender;
  text: string;
  timestamp: Date;
  isMedia?: boolean;
  status?: 'sent' | 'delivered' | 'read';
}

export interface GuestProfile {
  id: number;
  name: string;
  roomNumber: string;
  checkIn: string;
  checkOut: string;
  phone: string;
  status: 'Checked In' | 'Checked Out' | 'Upcoming';
  sentiment?: 'Positive' | 'Neutral' | 'Negative';
  lastRating?: number;
  tags: string[];
  loyaltyScore: number; // 0-100
  predictedNextVisit?: string;
}

export interface DepartmentStat {
  name: string;
  complaints: number;
  compliments: number;
  resolutionTime: number; // in minutes
}

export interface Campaign {
  id: string;
  name: string;
  status: 'Active' | 'Draft' | 'Sent' | 'Scheduled';
  audienceSize: number;
  content: string;
  sentDate?: string;
  readRate?: number;
  clickRate?: number;
  revenue?: number;
}

export enum SimulationStage {
  IDLE = 'IDLE',
  CHECK_IN = 'CHECK_IN',
  PULSE_CHECK = 'PULSE_CHECK',
  POST_STAY = 'POST_STAY', // Added for the new workflow
  SERVICE_RECOVERY = 'SERVICE_RECOVERY',
  BOOKING = 'BOOKING'
}

export type ReviewPlatform = 'google' | 'tripadvisor';

export interface ReviewConfig {
  platform: ReviewPlatform;
  minRating: number;
  prefilledText: string;
}

export type UserRole = 'admin' | 'staff';

export enum View {
  DASHBOARD = 'dashboard',
  SIMULATOR = 'simulator',
  INBOX = 'inbox',
  CAMPAIGNS = 'campaigns',
  SETTINGS = 'settings',
  ANALYTICS = 'analytics',
  TICKETS = 'tickets',
  STAFF = 'staff'
}

export interface CampaignFilter {
  ageRange: [number, number];
  minSpend: number;
  interests: string[];
  location: 'all' | 'local' | 'outstation' | 'international';
}

export enum DashboardTab {
  OVERVIEW = 'overview',
  REVIEWS = 'reviews',
  PERFORMANCE = 'performance',
  BOOKINGS = 'bookings'
}

export type TimeRange = 'today' | 'week' | 'month' | 'quarter' | 'year' | 'custom';

export interface AnalyticsData {
    retention: { stage: string; count: number }[];
    spending: { name: string; value: number; color: string }[];
    sentiment: { month: string; positive: number; negative: number }[];
    demographics: { region: string; value: number }[];
}

// Ticket System Types
export type TicketStatus = 'New' | 'In Progress' | 'Resolved';
export type TicketPriority = 'Low' | 'Medium' | 'High' | 'Critical';
export type TicketCategory = 'Housekeeping' | 'Maintenance' | 'F&B' | 'Front Desk' | 'Concierge';

export interface Ticket {
  id: string;
  roomId: string; // or Area name like "Rooftop Restaurant"
  guestName: string;
  category: TicketCategory;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  createdAt: Date;
  assignedTo?: string; // Staff ID
}

export interface Alert {
    id: number;
    userId: number; // Linked to chat user or room
    type: 'critical' | 'warning' | 'info';
    msg: string;
    time: string;
}

// Analytics New Types
export interface CompetitorData {
  name: string;
  adr: number; // Average Daily Rate
  rating: number;
  occupancy: number;
  amenities: { name: string; score: number }[]; // Radar chart data
}

export interface FloorPlanNode {
  id: string;
  name: string;
  type: 'room' | 'amenity' | 'service';
  floor: number;
  sentimentScore: number; // 0-100
  issues: number;
}

// Staff & Roster Types
export type ShiftType = 'Morning' | 'Evening' | 'Night';
export type StaffRole = 'Manager' | 'Front Desk' | 'Housekeeping' | 'Maintenance' | 'Chef';

export interface StaffMember {
  id: string;
  name: string;
  role: StaffRole;
  email: string;
  phone: string;
  currentShift: ShiftType;
  isOnDuty: boolean;
  avatarBg: string;
}

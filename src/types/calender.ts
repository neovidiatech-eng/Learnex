export type CalendarSessionStatus = "SCHEDULED" | "COMPLETED" | "CANCELLED" | string;

export interface CalendarUser {
  id: string;
  fullName: string;
  profilePhoto: string | null;
}

export interface CalendarTeacher {
  id: string;
  user: CalendarUser;
}

export interface CalendarStudent {
  id: string;
  user: CalendarUser;
}

export interface CalendarSession {
  id: string;
  title: string;
  status: CalendarSessionStatus;
  startAt: string;
  endAt: string;
  teacher: CalendarTeacher;
  student: CalendarStudent;
}

export interface CalendarStats {
  totalSessions: number;
  scheduled: number;
  completed: number;
  cancelled: number;
}

export interface CalendarDetails {
  month: number;
  year: number;
  sessionsByDay: Record<string, CalendarSession[]>;
}

export interface CalendarData {
  stats: CalendarStats;
  calendar: CalendarDetails;
}

export interface CalendarResponse {
  message: string;
  data: CalendarData;
}

// Aliases matching alternative spelling
export type CalenderSessionStatus = CalendarSessionStatus;
export type CalenderUser = CalendarUser;
export type CalenderTeacher = CalendarTeacher;
export type CalenderStudent = CalendarStudent;
export type CalenderSession = CalendarSession;
export type CalenderStats = CalendarStats;
export type CalenderDetails = CalendarDetails;
export type CalenderData = CalendarData;
export type CalenderResponse = CalendarResponse;

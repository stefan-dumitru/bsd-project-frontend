
        
// Notification Settings Model
export interface NotificationSettingModel {
  type: 'Email' | 'SMS' | 'InApp';
  forAppointments: boolean;
  forPromotions: boolean;
  forReminders: boolean;
}

export const mockNotificationSettings: NotificationSettingModel[] = [
  { type: 'Email', forAppointments: true, forPromotions: false, forReminders: true },
  { type: 'SMS', forAppointments: true, forPromotions: false, forReminders: true },
  { type: 'InApp', forAppointments: true, forPromotions: true, forReminders: true },
];

// Working Hours Configuration Model
interface DailyHours {
    day: string; // e.g., 'Monday'
    isClosed: boolean;
    startTime: string; // HH:MM
    endTime: string; // HH:MM
    breaks: { start: string, end: string }[];
}

export interface WorkingHoursConfigModel {
    clinicName: string;
    weeklySchedule: DailyHours[];
    exceptions: { date: string, reason: string, isClosed: boolean }[];
}

export const mockWorkingHoursConfig: WorkingHoursConfigModel = {
    clinicName: 'Clarity Health Clinic',
    weeklySchedule: [
        { day: 'Monday', isClosed: false, startTime: '08:00', endTime: '18:00', breaks: [{ start: '12:00', end: '13:00' }] },
        { day: 'Tuesday', isClosed: false, startTime: '08:00', endTime: '18:00', breaks: [{ start: '12:00', end: '13:00' }] },
        { day: 'Wednesday', isClosed: false, startTime: '08:00', endTime: '18:00', breaks: [{ start: '12:00', end: '13:00' }] },
        { day: 'Thursday', isClosed: false, startTime: '08:00', endTime: '18:00', breaks: [{ start: '12:00', end: '13:00' }] },
        { day: 'Friday', isClosed: false, startTime: '08:00', endTime: '16:00', breaks: [{ start: '12:00', end: '13:00' }] },
        { day: 'Saturday', isClosed: true, startTime: '00:00', endTime: '00:00', breaks: [] },
        { day: 'Sunday', isClosed: true, startTime: '00:00', endTime: '00:00', breaks: [] },
    ],
    exceptions: [
        { date: '2025-12-25', reason: 'Christmas Day', isClosed: true },
        { date: '2026-01-01', reason: 'New Year Day', isClosed: true },
    ],
};
        
      
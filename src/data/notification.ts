
        
import type { UserRole } from "./user.ts";

export interface NotificationItemModel {
    id: string;
    type: 'Appointment' | 'System' | 'Billing' | 'Reminder';
    message: string;
    timestamp: string; // ISO or human readable format
    isRead: boolean;
    relatedPageId?: string; // Target page ID for deep linking
}

export const mockNotifications: NotificationItemModel[] = [
    {
        id: 'N001',
        type: 'Appointment',
        message: 'Your appointment with Dr. Chen on 2025-12-10 at 10:00 has been successfully scheduled.',
        timestamp: '1 hour ago',
        isRead: false,
        relatedPageId: 'appointment_details_patient',
    },
    {
        id: 'N002',
        type: 'Reminder',
        message: 'Friendly reminder: Your profile information needs updating. Complete your address details.',
        timestamp: '3 hours ago',
        isRead: false,
        relatedPageId: 'profile_settings_patient',
    },
    {
        id: 'N003',
        type: 'System',
        message: 'System Maintenance scheduled for Friday from 2:00 AM to 4:00 AM.',
        timestamp: 'Yesterday',
        isRead: true,
        relatedPageId: undefined,
    },
    {
        id: 'N004',
        type: 'Billing',
        message: 'Invoice #10123 for services rendered on 2025-11-15 is now available.',
        timestamp: '2 days ago',
        isRead: true,
        relatedPageId: undefined,
    },
];

export const mockNotificationsDoctor: NotificationItemModel[] = [
    {
        id: 'ND01',
        type: 'Appointment',
        message: 'New patient appointment booked: David Lee on 2025-11-30 at 09:30 for General Consultation.',
        timestamp: '2 hours ago',
        isRead: false,
        relatedPageId: 'doctor_appointment_detail',
    },
    {
        id: 'ND02',
        type: 'System',
        message: 'Your internal notes template has been successfully updated.',
        timestamp: '5 hours ago',
        isRead: true,
        relatedPageId: 'profile_settings_doctor',
    },
];

export const getMockNotificationsByRole = (role: UserRole): NotificationItemModel[] => {
    switch (role) {
        case 'Patient':
            return mockNotifications;
        case 'Doctor':
        case 'Assistant':
            return mockNotificationsDoctor;
        case 'Admin':
            return [...mockNotifications, ...mockNotificationsDoctor]; // Admin sees everything relevant
        default:
            return [];
    }
}
        
      
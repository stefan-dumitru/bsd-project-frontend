
        
// Admin Stats Model
export interface AdminStatsModel {
    totalUsers: number;
    activeDoctors: number;
    appointmentsToday: number;
    recentRevenueMetric: string;
}

export const mockAdminStats: AdminStatsModel = {
    totalUsers: 589,
    activeDoctors: 3,
    appointmentsToday: 15,
    recentRevenueMetric: '€14,500 (Last 30 Days)',
};

// Admin Navigation Link Model
export interface AdminNavLinkModel {
    id: string;
    title: string;
    description: string;
    iconName: string; // Lucide icon name
    url: string; // Mock URL for navigation helper
}

export const mockAdminNavLinks: AdminNavLinkModel[] = [
    {
        id: 'manage_users',
        title: 'Manage Users',
        description: 'View and modify patient and staff accounts.',
        iconName: 'Users',
        url: '/admin/users',
    },
    {
        id: 'manage_doctors',
        title: 'Manage Doctors',
        description: 'Oversee doctor profiles, specialties, and permissions.',
        iconName: 'UserCog',
        url: '/admin/doctors',
    },
    {
        id: 'manage_services',
        title: 'Manage Services',
        description: 'Edit service offerings, prices, and durations.',
        iconName: 'Boxes',
        url: '/admin/services',
    },
    {
        id: 'configure_hours',
        title: 'Configure Working Hours',
        description: 'Set clinic wide opening hours and special closures.',
        iconName: 'Clock',
        url: '/admin/hours',
    },
];
        
      
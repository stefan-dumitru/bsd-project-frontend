
        
import { AppointmentStatus } from "./types";

export type UserRole = 'Patient' | 'Doctor' | 'Admin' | 'Assistant';

export interface UserModel {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: UserRole;
  profileImageUrl: string;
}

export interface PatientModel extends UserModel {
  dateOfBirth: string; // YYYY-MM-DD
  address: string;
  medicalHistorySummary: string;
}

export interface StaffModel extends UserModel {
  specialty: string;
  bio: string;
  officeLocation: string;
}

export const mockCurrentUserPatient: PatientModel = {
  id: 'P001',
  firstName: 'Emily',
  lastName: 'Johnson',
  email: 'emily.j@example.com',
  phone: '+1 (555) 123-4567',
  role: 'Patient',
  profileImageUrl: 'https://spark-builder.s3.us-east-1.amazonaws.com/image/2025/11/30/83f1841b-de10-4d46-b6cf-381c6fe82912.png',
  dateOfBirth: '1990-05-20',
  address: '14 Elm Street, Anytown, CA 90210',
  medicalHistorySummary: 'History of seasonal allergies and routine dental checkups. Low-risk patient profile.',
};

export const mockCurrentUserAdmin: StaffModel = {
  id: 'A001',
  firstName: 'Mark',
  lastName: 'Davis',
  email: 'mark.d@clinic.com',
  phone: '+1 (555) 987-6543',
  role: 'Admin',
  profileImageUrl: 'https://spark-builder.s3.us-east-1.amazonaws.com/image/2025/11/30/a6d5c7fb-9571-40e2-97da-a229300a796b.png',
  specialty: 'Clinic Management',
  bio: 'Responsible for overall clinic operations and staff management.',
  officeLocation: 'Main Office, 1st Floor',
};

// Mock data for listing purposes
export interface UserManagementItemModel {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  status: 'Active' | 'Inactive' | 'Pending';
  lastActivity: string; // Date string
}

export const mockUserList: UserManagementItemModel[] = [
  { id: 'P001', name: 'Emily Johnson', role: 'Patient', email: 'emily.j@example.com', status: 'Active', lastActivity: '2025-11-29' },
  { id: 'D002', name: 'Dr. Sarah Chen', role: 'Doctor', email: 'sarah.c@clinic.com', status: 'Active', lastActivity: '2025-11-30' },
  { id: 'A002', name: 'Laura Martinez', role: 'Assistant', email: 'laura.m@clinic.com', status: 'Active', lastActivity: '2025-11-30' },
  { id: 'P003', name: 'Robert Smith', role: 'Patient', email: 'robert.s@outlook.com', status: 'Inactive', lastActivity: '2025-10-15' },
  { id: 'A001', name: 'Mark Davis', role: 'Admin', email: 'mark.d@clinic.com', status: 'Active', lastActivity: '2025-11-30' },
];

// Helper functions for context (for dashboard, etc.)
export interface DashboardSummaryModel {
  welcomeMessage: string;
  totalAppointments: number;
  lastVisitDate: string;
}

export const mockPatientDashboardSummary: DashboardSummaryModel = {
  welcomeMessage: 'Welcome back, Emily!',
  totalAppointments: 14,
  lastVisitDate: '2025-10-15',
};
        
      
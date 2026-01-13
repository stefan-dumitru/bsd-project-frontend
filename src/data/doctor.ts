
        
import type { StaffModel } from "./user.ts";

export interface DoctorSummaryModel {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  consultationFee: string;
  profileImageUrl: string;
}

export const mockDoctorStaff: StaffModel[] = [
  {
    id: 'D001',
    firstName: 'Dr. Alan',
    lastName: 'Grant',
    email: 'alan.g@clinic.com',
    phone: '+1 (555) 777-1111',
    role: 'Doctor',
    profileImageUrl: 'https://spark-builder.s3.us-east-1.amazonaws.com/image/2025/11/30/f8d12c7b-553e-4c1f-aa34-9d3170c2d15a.png',
    specialty: 'Dermatologist',
    bio: 'Specializing in pediatric dermis issues and cosmetic procedures. 15 years experience.',
    officeLocation: 'Derm Suite 3',
  },
  {
    id: 'D002',
    firstName: 'Dr. Sarah',
    lastName: 'Chen',
    email: 'sarah.c@clinic.com',
    phone: '+1 (555) 777-2222',
    role: 'Doctor',
    profileImageUrl: 'https://spark-builder.s3.us-east-1.amazonaws.com/image/2025/11/30/9e04e87d-a2e7-4722-a51d-f4326deeea60.png',
    specialty: 'Dentist',
    bio: 'Focuses on preventative dentistry and restorative procedures. Dedicated to painless care.',
    officeLocation: 'Dental Office 1A',
  },
  {
    id: 'D003',
    firstName: 'Dr. Ben',
    lastName: 'Weller',
    email: 'ben.w@clinic.com',
    phone: '+1 (555) 777-3333',
    role: 'Doctor',
    profileImageUrl: 'https://spark-builder.s3.us-east-1.amazonaws.com/image/2025/11/30/4c3446f9-ec34-4ecd-8460-b2e1eb50937c.png',
    specialty: 'General Practitioner',
    bio: 'Over 20 years of experience in family medicine and general healthcare.',
    officeLocation: 'GP Suite 5',
  },
];

export const mockDoctorSummaries: DoctorSummaryModel[] = mockDoctorStaff.map(doctor => ({
    id: doctor.id,
    name: `${doctor.firstName} ${doctor.lastName}`,
    specialty: doctor.specialty,
    rating: parseFloat((Math.random() * (5.0 - 4.0) + 4.0).toFixed(1)), // Random rating 4.0 to 5.0 as number
    consultationFee: '€50',
    profileImageUrl: doctor.profileImageUrl,
}));

export interface DoctorManagementItemModel {
    id: string;
    name: string;
    specialty: string;
    email: string;
    status: 'Active' | 'On Leave';
    workingHoursLink: string;
}

export const mockManagedDoctors: DoctorManagementItemModel[] = mockDoctorStaff.map(doctor => ({
    id: doctor.id,
    name: `${doctor.firstName} ${doctor.lastName}`,
    specialty: doctor.specialty,
    email: doctor.email,
    status: doctor.id === 'D001' ? 'On Leave' : 'Active',
    workingHoursLink: `/admin/doctors/${doctor.id}/schedules`,
}));

// Mock Current Doctor (for Doctor Dashboard views)
export const mockCurrentUserDoctor: StaffModel = mockDoctorStaff[1]; // Dr. Sarah Chen
        
      
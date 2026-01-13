
        
import { type StaffModel, type PatientModel, mockCurrentUserPatient } from "./user";
import { type ServiceModel, mockServices } from "./service";
import { mockDoctorStaff } from "./doctor";
import { AppointmentStatus } from "./types";

export { AppointmentStatus } from "./types";

interface BaseAppointmentModel {
  id: string;
  date: string; // YYYY-MM-DD
  timeStart: string; // HH:MM
  timeEnd: string; // HH:MM
  status: AppointmentStatus;
  service: ServiceModel;
  doctor: StaffModel;
}

export interface AppointmentListItemModel extends BaseAppointmentModel {
  location: string;
}

export interface AppointmentDetailsModel extends AppointmentListItemModel {
  bookingDate: string; // YYYY-MM-DD
  paymentStatus: 'Paid' | 'Unpaid';
  totalCost: string;
}

export interface DoctorAppointmentModel extends BaseAppointmentModel {
  patientName: string;
  patientId: string;
  isNewPatient: boolean;
}

export interface DoctorAppointmentDetailModel extends BaseAppointmentModel {
  patient: PatientModel;
  internalNotes: string;
  lastConsultationNotes: string;
}

// --- Mock Data ---

const mockDoctor1 = mockDoctorStaff[1]; // Dr. Sarah Chen (Dentist)
const mockService1 = mockServices[1]; // Dental Hygiene
const mockService2 = mockServices[0]; // General Consultation

export const mockPatientAppointments: AppointmentListItemModel[] = [
  {
    id: 'A101',
    date: '2025-12-10',
    timeStart: '10:00',
    timeEnd: '11:00',
    status: AppointmentStatus.Scheduled,
    service: mockService1,
    doctor: mockDoctor1,
    location: mockDoctor1.officeLocation,
  },
  {
    id: 'A102',
    date: '2025-11-15',
    timeStart: '14:30',
    timeEnd: '15:00',
    status: AppointmentStatus.Completed,
    service: mockService2,
    doctor: mockDoctorStaff[2], // Dr. Ben Weller
    location: mockDoctorStaff[2].officeLocation,
  },
  {
    id: 'A103',
    date: '2025-12-01',
    timeStart: '09:00',
    timeEnd: '09:30',
    status: AppointmentStatus.Cancelled,
    service: mockServices[2], // Acne treatment
    doctor: mockDoctorStaff[0], // Dr. Alan Grant
    location: mockDoctorStaff[0].officeLocation,
  },
];

export const mockUpcomingAppointment = mockPatientAppointments[0];

export const mockDetailedAppointment: AppointmentDetailsModel = {
  ...mockUpcomingAppointment,
  bookingDate: '2025-11-20',
  paymentStatus: 'Unpaid',
  totalCost: '€120.00',
};


export interface TimeSlotModel {
    time: string; // HH:MM
    isAvailable: boolean;
    durationMinutes: number;
}

export const mockTimeSlots: TimeSlotModel[] = [
    { time: '09:00', isAvailable: true, durationMinutes: 30 },
    { time: '09:30', isAvailable: true, durationMinutes: 30 },
    { time: '10:00', isAvailable: false, durationMinutes: 60 }, // Booked
    { time: '11:00', isAvailable: true, durationMinutes: 30 },
    { time: '11:30', isAvailable: true, durationMinutes: 30 },
    { time: '12:00', isAvailable: false, durationMinutes: 60 }, // Lunch
    { time: '13:00', isAvailable: true, durationMinutes: 60 },
    { time: '14:00', isAvailable: true, durationMinutes: 30 },
];

// Doctor View Mock Data (Dr. Sarah Chen's Schedule for 2025-11-30)
export const mockDoctorAppointmentsToday: DoctorAppointmentModel[] = [
    {
        id: 'D201',
        date: '2025-11-30',
        timeStart: '09:30',
        timeEnd: '10:00',
        status: AppointmentStatus.Scheduled,
        service: mockServices[0],
        doctor: mockDoctorStaff[1], // Dr. Sarah Chen
        patientName: 'David Lee',
        patientId: 'P005',
        isNewPatient: true,
    },
    {
        id: 'D202',
        date: '2025-11-30',
        timeStart: '10:00',
        timeEnd: '11:00',
        status: AppointmentStatus.Scheduled,
        service: mockServices[1],
        doctor: mockDoctorStaff[1], // Dr. Sarah Chen
        patientName: 'Jane Foster',
        patientId: 'P006',
        isNewPatient: false,
    },
    {
        id: 'D203',
        date: '2025-11-30',
        timeStart: '11:00',
        timeEnd: '11:45',
        status: AppointmentStatus.Scheduled,
        service: mockServices[3],
        doctor: mockDoctorStaff[1], // Dr. Sarah Chen
        patientName: 'Emily Johnson',
        patientId: 'P001',
        isNewPatient: false,
    },
];

export const mockDoctorDetailedAppointmentView: DoctorAppointmentDetailModel = {
    id: 'D203',
    date: '2025-11-30',
    timeStart: '11:00',
    timeEnd: '11:45',
    status: AppointmentStatus.Scheduled,
    service: mockServices[3],
    doctor: mockDoctorStaff[1],
    patient: mockCurrentUserPatient,
    internalNotes: 'Patient mentioned sensitivity in the lower right quadrant during last visit. Check on the progress of facial rejuvenation plan.',
    lastConsultationNotes: '2025-10-15: Discussed seasonal allergies. Minor plaque build-up noted. Agreed on next hygiene appointment in 6 weeks.',
};
        
      
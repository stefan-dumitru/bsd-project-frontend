
        
export interface ServiceModel {
  id: string;
  name: string;
  description: string;
  durationMinutes: number;
  price: string;
  category: 'Dental' | 'Dermatology' | 'Beauty' | 'General';
  iconName: string; // Lucide icon name
  imageUrl: string;
}

export const mockServices: ServiceModel[] = [
  {
    id: 'S001',
    name: 'General Consultation',
    description: 'A standard 30-minute check-up with a general practitioner for acute concerns or routine physicals.',
    durationMinutes: 30,
    price: '€80',
    category: 'General',
    iconName: 'Stethoscope',
    imageUrl: 'https://spark-builder.s3.us-east-1.amazonaws.com/image/2025/11/30/584ee33e-aef4-4aaa-91a1-b74c57563962.png',
  },
  {
    id: 'S002',
    name: 'Dental Hygiene & Polish',
    description: 'A comprehensive session focusing on cleaning, scaling, and polishing teeth for optimal oral health.',
    durationMinutes: 60,
    price: '€120',
    category: 'Dental',
    iconName: 'Tooth',
    imageUrl: 'https://spark-builder.s3.us-east-1.amazonaws.com/image/2025/11/30/a90310b2-caa1-4a2e-97a4-aeade212ddc1.png',
  },
  {
    id: 'S003',
    name: 'Acne Treatment Follow-up',
    description: '15-minute appointment to review ongoing acne treatment, adjust medication, and discuss skincare routine.',
    durationMinutes: 15,
    price: '€65',
    category: 'Dermatology',
    iconName: 'Pill',
    imageUrl: 'https://spark-builder.s3.us-east-1.amazonaws.com/image/2025/11/30/58555955-d977-457c-8007-57a305f70c6b.png',
  },
  {
    id: 'S004',
    name: 'Facial Rejuvenation',
    description: 'A premium beauty treatment session incorporating personalized therapy and high-end cosmetic products.',
    durationMinutes: 90,
    price: '€250',
    category: 'Beauty',
    iconName: 'Sparkles',
    imageUrl: 'https://spark-builder.s3.us-east-1.amazonaws.com/image/2025/11/30/ea2adf19-2fad-4325-83ee-fd27ce32e673.png',
  },
];

export interface ServiceManagementModel extends ServiceModel {
    associatedDoctorIds: string[];
    isActive: boolean;
}

export const mockManagedServices: ServiceManagementModel[] = mockServices.map(service => ({
    ...service,
    associatedDoctorIds: ['D001', 'D002'],
    isActive: true,
}));
        
      
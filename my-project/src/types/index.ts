export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  profileImage: string;
  isAvailable: boolean;
  experience: number;
  rating: number;
  location: string;
  about: string;
  availableSlots: string[];
}

export interface Appointment {
  id: string;
  doctorId: string;
  patientName: string;
  email: string;
  date: string;
  time: string;
  status: 'confirmed' | 'pending' | 'cancelled';
}

export interface AppContextType {
  doctors: Doctor[];
  appointments: Appointment[];
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  bookAppointment: (appointment: Omit<Appointment, 'id' | 'status'>) => void;
  getDoctorById: (id: string) => Doctor | undefined;
}
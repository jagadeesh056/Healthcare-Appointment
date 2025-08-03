import { Doctor } from '../types';

export const mockDoctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    specialization: 'Cardiologist',
    profileImage: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face',
    isAvailable: true,
    experience: 15,
    rating: 4.8,
    location: 'City Hospital, Downtown',
    about: 'Dr. Sarah Johnson is a renowned cardiologist with over 15 years of experience in treating heart conditions.',
    availableSlots: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00']
  },
  {
    id: '2',
    name: 'Dr. Michael Chen',
    specialization: 'Dermatologist',
    profileImage: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face',
    isAvailable: true,
    experience: 12,
    rating: 4.9,
    location: 'Skin Care Clinic, Midtown',
    about: 'Dr. Michael Chen specializes in dermatological treatments and cosmetic procedures.',
    availableSlots: ['10:00', '11:00', '13:00', '14:00', '15:00']
  },
  {
    id: '3',
    name: 'Dr. Emily Rodriguez',
    specialization: 'Pediatrician',
    profileImage: 'https://images.unsplash.com/photo-1594824375471-d12da467e905?w=400&h=400&fit=crop&crop=face',
    isAvailable: false,
    experience: 8,
    rating: 4.7,
    location: 'Children\'s Medical Center',
    about: 'Dr. Emily Rodriguez is dedicated to providing comprehensive healthcare for children.',
    availableSlots: []
  },
  {
    id: '4',
    name: 'Dr. James Wilson',
    specialization: 'Orthopedic Surgeon',
    profileImage: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=400&fit=crop&crop=face',
    isAvailable: true,
    experience: 20,
    rating: 4.6,
    location: 'Orthopedic Specialists',
    about: 'Dr. James Wilson is an experienced orthopedic surgeon specializing in joint replacements.',
    availableSlots: ['08:00', '09:00', '13:00', '14:00']
  }
];
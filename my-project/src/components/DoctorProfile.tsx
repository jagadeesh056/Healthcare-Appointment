import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import BookingForm from './BookingForm';

const DoctorProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getDoctorById } = useAppContext();
  const [showBookingForm, setShowBookingForm] = useState(false);
  
  const doctor = getDoctorById(id!);

  if (!doctor) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Doctor not found</h1>
          <Link to="/" className="text-blue-600 hover:text-blue-800 mt-4 inline-block">
            ← Back to doctors list
          </Link>
        </div>
      </div>
    );
  }

  if (showBookingForm) {
    return (
      <BookingForm 
        doctor={doctor} 
        onBack={() => setShowBookingForm(false)} 
      />
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/" className="text-blue-600 hover:text-blue-800 mb-6 inline-block">
        ← Back to doctors list
      </Link>
      
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="p-8">
          <div className="flex flex-col md:flex-row md:items-start space-y-6 md:space-y-0 md:space-x-8">
            <div className="flex-shrink-0">
              <img
                className="h-32 w-32 rounded-full object-cover mx-auto md:mx-0"
                src={doctor.profileImage}
                alt={doctor.name}
              />
            </div>
            
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                <h1 className="text-3xl font-bold text-gray-900">{doctor.name}</h1>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  doctor.isAvailable 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {doctor.isAvailable ? 'Available' : 'Unavailable'}
                </span>
              </div>
              
              <p className="text-xl text-blue-600 mb-4">{doctor.specialization}</p>
              
              <div className="flex items-center justify-center md:justify-start space-x-6 mb-4">
                <div className="flex items-center">
                  <span className="text-yellow-400 text-lg">★</span>
                  <span className="ml-1 text-gray-700">{doctor.rating} Rating</span>
                </div>
                <div className="text-gray-700">
                  {doctor.experience} Years Experience
                </div>
              </div>
              
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Location</h3>
                <p className="text-gray-600">{doctor.location}</p>
              </div>
              
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">About</h3>
                <p className="text-gray-700 leading-relaxed">{doctor.about}</p>
              </div>
              
              {doctor.isAvailable && doctor.availableSlots.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Available Time Slots</h3>
                  <div className="grid grid-cols-3 gap-2">
                    {doctor.availableSlots.map((slot) => (
                      <span
                        key={slot}
                        className="bg-blue-100 text-blue-800 px-3 py-1 rounded-md text-sm text-center"
                      >
                        {slot}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              <button
                onClick={() => setShowBookingForm(true)}
                disabled={!doctor.isAvailable}
                className={`w-full md:w-auto px-8 py-3 rounded-md font-semibold transition-colors duration-200 ${
                  doctor.isAvailable
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {doctor.isAvailable ? 'Book Appointment' : 'Currently Unavailable'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;
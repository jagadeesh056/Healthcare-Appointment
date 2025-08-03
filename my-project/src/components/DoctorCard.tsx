import React from 'react';
import { Link } from 'react-router-dom';
import { Doctor } from '../types';

interface DoctorCardProps {
  doctor: Doctor;
}

const DoctorCard: React.FC<DoctorCardProps> = ({ doctor }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="p-6">
        <div className="flex items-center space-x-4">
          <img
            className="h-16 w-16 rounded-full object-cover"
            src={doctor.profileImage}
            alt={doctor.name}
          />
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900">{doctor.name}</h3>
            <p className="text-gray-600">{doctor.specialization}</p>
            <div className="flex items-center mt-1">
              <span className="text-yellow-400">★</span>
              <span className="text-sm text-gray-600 ml-1">{doctor.rating}</span>
              <span className="text-sm text-gray-400 ml-2">{doctor.experience} years exp.</span>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              doctor.isAvailable 
                ? 'bg-green-100 text-green-800' 
                : 'bg-red-100 text-red-800'
            }`}>
              {doctor.isAvailable ? 'Available' : 'Unavailable'}
            </span>
          </div>
        </div>
        <p className="text-gray-600 text-sm mt-3">{doctor.location}</p>
        <div className="mt-4">
          <Link
            to={`/doctor/${doctor.id}`}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200 inline-block text-center"
          >
            View Profile
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DoctorCard;
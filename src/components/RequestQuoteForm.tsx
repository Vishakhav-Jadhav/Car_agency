"use client";

// /components/RequestQuoteForm.tsx

import React, { useState } from 'react';
import { FormData, RequestQuoteFormProps } from '../types';

const vehicleOptions = [
  'Sedan',
  'SUV',
  'Luxury',
  'Truck',
  'Van',
];

export const RequestQuoteForm: React.FC<RequestQuoteFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    phone: '',
    email: '',
    vehicleRentalService: vehicleOptions[0],
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    // Add logic here (e.g., API call, state reset)
  };

  // Shared Tailwind classes for the inputs
  const inputClasses = "w-full p-3 mb-4 text-black bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500";

  return (
    <div className="bg-black p-8 max-w-sm w-full shadow-2xl border-2 border-red-700/50">
      <h3 className="text-white text-xl font-bold mb-6 text-center tracking-widest">
        REQUEST FREE QUOTE
      </h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="fullName"
          placeholder="Full Name*"
          className={inputClasses}
          value={formData.fullName}
          onChange={handleChange}
          required
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone*"
          className={inputClasses}
          value={formData.phone}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email*"
          className={inputClasses}
          value={formData.email}
          onChange={handleChange}
          required
        />
        
        <select
          name="vehicleRentalService"
          className={inputClasses}
          value={formData.vehicleRentalService}
          onChange={handleChange}
          required
        >
          <option value="" disabled>Vehicle Rental Service*</option>
          {vehicleOptions.map(option => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>

        <p className="text-xs text-gray-400 my-4 text-center">
          This site is protected by reCAPTCHA.
        </p>
        
        <button
          type="submit"
          className="w-full bg-red-700 hover:bg-red-800 text-white font-bold py-3 uppercase tracking-wider transition duration-200"
        >
          Request Free Quote
        </button>
      </form>
    </div>
  );
};
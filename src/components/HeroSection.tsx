"use client";

// /components/HeroSection.tsx

import React from 'react';
import { RequestQuoteForm } from './RequestQuoteForm';
import { FormData } from '../types';

// Replace with your actual image path
const CAR_IMAGE_URL = '/images/hero-car.jpg';

export const HeroSection: React.FC = () => {
  
  const handleFormSubmit = (data: FormData) => {
    console.log('Form Submitted:', data);
    // Process form data here
  };

  return (
    <section
      className="relative min-h-screen h-auto sm:h-screen lg:h-screen flex items-center justify-center bg-cover bg-center py-12 sm:py-0"
      style={{ backgroundImage: `url(${CAR_IMAGE_URL})` }}
    >
      {/* Dark Overlay to Enhance Text Readability */}
      <div className="absolute inset-0 bg-black opacity-80"></div>
      
      {/* Content Container (Text on Left, Form on Right) */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-4">
        
        {/* Left Side: Marketing Text */}
        <div className="text-white lg:w-1/2 p-2 sm:p-4 text-center lg:text-left mb-6 lg:mb-0 order-2 lg:order-1">
          <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-3 sm:mb-4 lg:mb-6 uppercase leading-tight tracking-wide">
            CAR RENTAL AGENCY SERVICES FOR LAX AIRPORT
          </h1>
          
          <div className="mt-4 sm:mt-6 lg:mt-8 space-y-2 sm:space-y-3 font-semibold text-base sm:text-lg lg:text-xl">
            <p>✔ 24-Hour Support</p>
            <p>✔ Service Within 15-20 Minutes</p>
            <p>✔ AAA Discount</p>
          </div>
          
          <div className="mt-4 sm:mt-6 lg:mt-8 text-2xl sm:text-3xl lg:text-4xl font-bold text-red-500">
            (310) 919-0798
          </div>
        </div>
        
        {/* Right Side: Request Quote Form */}
        <div className="w-full max-w-md lg:w-1/3 order-1 lg:order-2">
          <RequestQuoteForm onSubmit={handleFormSubmit} />
        </div>
        
      </div>
    </section>
  );
};
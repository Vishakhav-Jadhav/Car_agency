"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { Menu, Star, Phone, Mail, MapPin, Share2, Facebook, Instagram, ChevronRight, PlayCircle, Accessibility } from 'lucide-react';
import Header from '../../components/Header';
import { ContactBar } from '../../components/ContactBar';

// Utility component for the small detail sections (like Business Hours, Specialties)
const DetailSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="mb-6 md:mb-8">
    <h3 className="text-red-700 text-sm font-extrabold uppercase mb-2 border-b border-red-700 pb-1">
      {title}
    </h3>
    <div className="text-gray-700 text-sm leading-relaxed">
      {children}
    </div>
  </div>
);

// Utility component for the contact/social icon sidebar


// Main Application Component
const AmPmCarRentalsAbout: React.FC = () => {
  // Mock data for the content sections
  const businessHours = [
    { day: 'Mon - Fri', hours: '8:00 am - 12:00 am' },
    { day: 'Saturday', hours: '8:00 am - 5:00 pm' },
    { day: 'Sunday', hours: 'Closed' },
  ];

  const brands = [
    'Hyunda', 'Acura', 'Honda', 'Chevy', 'Ford', 'Toyota', 'Nissan', 'Kia', 'Infiniti', 'Jeep', 'Mazda', 'Subaru', 'Buick'
  ];

  const [heroImageSrc, setHeroImageSrc] = useState('https://placehold.co/600x400/0f4c81/ffffff?text=Blue+Corvette+Placeholder');
  const fallbackHeroImageSrc = 'https://placehold.co/600x400/0f4c81/ffffff?text=Car+Image+Unavailable';

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-gray-800">
      <Header />

      {/* --- MAIN CONTENT AREA 1: HERO/ABOUT --- */}
      <div className="relative max-w-7xl mx-auto px-4 py-8 md:flex md:space-x-8">
        {/* Left Side: Image */}
        <div className="md:w-1/2 mb-6 md:mb-0 flex justify-center items-start">
          {/* Placeholder for the blue Corvette image */}
          <div className="w-full max-w-md h-64 bg-gray-200 rounded-lg overflow-hidden shadow-xl">
            <img 
              src="https://placehold.co/600x400/0f4c81/ffffff?text=Blue+Corvette+Placeholder" 
              alt="Blue Sports Car" 
              className="object-cover w-full h-full"
              onError={(e) => { (e.target as HTMLImageElement).onerror = null; (e.target as HTMLImageElement).src="https://placehold.co/600x400/0f4c81/ffffff?text=Car+Image+Unavailable" }}
            />
          </div>
        </div>

        {/* Right Side: About Text */}
        <div className="md:w-1/2">
          <h1 className="text-2xl font-extrabold text-blue-800 mb-4">
            ABOUT AM PM CAR RENTALS
          </h1>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              Thank you for visiting our website! AM PM Car Rentals is dedicated to providing the best car rental experience possible for our customers. We offer a wide variety of cars for rent, from economy cars to luxury SUVs. Our vehicles are always clean, reliable, and well-maintained. We strive to give you a car rental experience is seamless and stress-free.
            </p>
            <p>
              We&apos;ve been in business since 2011 and have served over 3,000 satisfied customers in the San Jose, CA area.
            </p>
            <p>
              We know how stressful travel can be. That&apos;s why we offer a variety of services to make your car rental experience a breeze. From airport pick-up and drop-off to 24/7 roadside assistance, we&apos;ve got you covered. Rent from us, ensuring that you start your vacation or trip on easy wheels.
            </p>
          </div>
        </div>

        {/* Social Sidebar (Hidden on small screens) */}
       
      </div>

      {/* --- MAIN CONTENT AREA 2: DETAILS GRID --- */}
      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-y-8 gap-x-12 border-t border-gray-200 mt-8 pt-8">
        {/* Column 1 */}
        <div>
          <DetailSection title="ABOUT">
            <p>AM PM Car Rentals provides services to the San Jose International Airport (SJC).</p>
          </DetailSection>

          <DetailSection title="YEAR ESTABLISHED">
            <p>2011</p>
          </DetailSection>

          <DetailSection title="SERVICES">
            <ul className="list-disc ml-5 space-y-1">
              <li>Airport Vehicle Rentals</li>
              <li>24 Hour Service with Prior Arrangements and Appointments</li>
            </ul>
          </DetailSection>

          <DetailSection title="SPECIALITIES">
            <ul className="list-disc ml-5 space-y-1">
              <li>Sedan Rentals</li>
              <li>SUV Rentals</li>
              <li>Van Rentals</li>
            </ul>
          </DetailSection>
        </div>

        {/* Column 2 */}
        <div>
          <DetailSection title="BUSINESS HOURS">
            <div className="space-y-1">
              {businessHours.map((item) => (
                <div key={item.day} className="flex justify-between">
                  <span>{item.day}</span>
                  <span className={item.hours === 'Closed' ? 'text-red-700 font-medium' : 'font-medium'}>{item.hours}</span>
                </div>
              ))}
            </div>
          </DetailSection>

          <DetailSection title="ASSOCIATIONS">
            <ul className="list-disc ml-5 space-y-1">
              <li>American Car Rental Association (ACRA)</li>
            </ul>
          </DetailSection>

          <DetailSection title="BRANDS">
            <div className="grid grid-cols-2 gap-y-1">
              {brands.map((brand) => (
                <span key={brand} className="flex items-center">
                  <ChevronRight size={12} className="text-red-700 mr-1 flex-shrink-0" />
                  {brand}
                </span>
              ))}
            </div>
          </DetailSection>

          <DetailSection title="PICKUP AND DELIVERY">
            <ul className="list-disc ml-5 space-y-1">
              <li>Delivery</li>
            </ul>
          </DetailSection>
        </div>

        {/* Column 3 */}
        <div>
          <DetailSection title="PAYMENT OPTIONS">
            <ul className="list-disc ml-5 space-y-1">
              <li>American Express</li>
              <li>Discover</li>
              <li>Mastercard</li>
              <li>Visa</li>
            </ul>
          </DetailSection>

          <DetailSection title="LANGUAGES">
            <ul className="list-disc ml-5 space-y-1">
              <li>English</li>
              <li>Spanish</li>
            </ul>
          </DetailSection>

          <DetailSection title="GOOD TO KNOW">
            <h4 className="font-semibold mt-2 mb-1">From the Business</h4>
            <ul className="list-disc ml-5 space-y-1">
              <li>Family-owned and operated</li>
              <li>By appointment only</li>
            </ul>

            <h4 className="font-semibold mt-2 mb-1">Accessibility</h4>
            <ul className="list-disc ml-5 space-y-1">
              <li>Accessible entrance or seating</li>
              <li>Wheelchair accessible entrance or seating</li>
              <li>ADA compliant</li>
            </ul>

            <h4 className="font-semibold mt-2 mb-1">Service Options</h4>
            <ul className="list-disc ml-5 space-y-1">
              <li>Online Services</li>
            </ul>
          </DetailSection>
        </div>
      </div>

      {/* --- CALL TO ACTION / VIDEO SECTION --- */}
      <div className="bg-blue-800 text-white mt-10">
        <div className="max-w-7xl mx-auto px-4 py-12 md:flex md:items-center md:space-x-12">
          {/* Left Side: Text and Button */}
          <div className="md:w-3/5 mb-8 md:mb-0">
            <p className="uppercase text-sm font-semibold mb-2 tracking-widest">
              Learn More About
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
              AM PM CAR RENTALS
            </h2>
            <p className="text-lg mb-6 max-w-xl">
              Serving the San Jose Airport area, AM PM Car Rentals offers reliable and affordable vehicle rentals and our rentals include 24/7 support. We are family-owned and operated, ensuring a personalized experience.
            </p>
            <button className="bg-red-700 text-white font-bold py-3 px-8 rounded-lg uppercase tracking-wider text-sm shadow-xl hover:bg-red-600 transition duration-300">
              Watch Video
            </button>
          </div>

          {/* Right Side: Video Placeholder */}
          <div className="md:w-2/5 flex justify-center md:justify-end">
            <div className="relative w-full max-w-sm aspect-video bg-gray-900 rounded-xl overflow-hidden shadow-2xl cursor-pointer group">
              <img 
                src="https://placehold.co/600x338/555555/ffffff?text=Video+Thumbnail" 
                alt="Car Video Thumbnail" 
                className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition duration-300"
              />
              <PlayCircle 
                size={80} 
                className="absolute inset-0 m-auto text-white opacity-90 group-hover:opacity-100 transition duration-300" 
                fill="rgba(0,0,0,0.5)"
                strokeWidth={1}
              />
            </div>
          </div>
        </div>
      </div>

      {/* --- FOOTER SECTION --- */}
      <footer className="bg-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-10 md:py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Column 1: Visit Us */}
          <div>
            <h3 className="text-lg font-bold mb-4 uppercase tracking-wider">VISIT US</h3>
            <p className="text-sm mb-4">
              999 W Century Blvd<br />
              Suite 200<br />
              San Jose, CA 95103
            </p>
            <button className="bg-white text-red-700 font-bold py-2 px-6 rounded-lg text-sm shadow hover:bg-gray-100 transition duration-300">
              Get Directions
            </button>
          </div>

          {/* Column 2: Contact Us */}
          <div>
            <h3 className="text-lg font-bold mb-4 uppercase tracking-wider">CONTACT US</h3>
            <p className="text-sm mb-4">
              (408) 555-6789
            </p>
            <button className="bg-blue-800 text-white font-bold py-2 px-6 rounded-lg text-sm shadow hover:bg-blue-700 transition duration-300 flex items-center justify-center space-x-2">
              <span>Send a Message</span>
            </button>
            
            <div className="flex space-x-4 mt-6">
              <a href="#" aria-label="Facebook" className="p-2 border-2 border-white rounded-full hover:bg-white hover:text-red-700 transition duration-300">
                <Facebook size={20} />
              </a>
              <a href="#" aria-label="Instagram" className="p-2 border-2 border-white rounded-full hover:bg-white hover:text-red-700 transition duration-300">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Column 3: Business Hours */}
          <div>
            <h3 className="text-lg font-bold mb-4 uppercase tracking-wider">BUSINESS HOURS</h3>
            <div className="text-sm space-y-1">
              <p>Mon - Fri: 8:00 AM - 12:00 AM</p>
              <p>Saturday: 8:00 AM - 5:00 PM</p>
              <p>24-Hour Service with Prior Arrangements and Appointments.</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Copyright/Policy Bar */}
      <div className="bg-gray-800 text-gray-400 text-xs py-3 px-4 text-center">
        <p>Copyright © 2025. All Rights Reserved. | <a href="#" className="underline hover:text-white">Privacy Policy</a> | <a href="#" className="underline hover:text-white">Terms of Use</a></p>
        <p className="mt-1">Disclaimer: All trademarks, names, and logos are properties of their respective owners. Content is illustrative only.</p>
      </div>

      {/* Imported ContactBar Component */}
      <ContactBar />

    </div>
  );
};

export default AmPmCarRentalsAbout;
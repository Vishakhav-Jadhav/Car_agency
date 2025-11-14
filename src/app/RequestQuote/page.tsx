'use client';   

import React, { useState, useCallback } from 'react';
// We assume lucide-react is available in the Next.js environment.
import {
  Menu, Star, Phone, MessageSquare, Mail, MapPin, Share2, Facebook, Globe, Clock, Car, ChevronDown, Check, Video
} from 'lucide-react';
import Header from '../../components/Header';
import { ContactBar } from '../../components/ContactBar';

// --- Color Constants to match the screenshot aesthetic ---
// Using Tailwind's extended palette names for consistency, 
// but visually matching the deep red and navy blue used in the screenshot.
const PRIMARY_RED = 'bg-[#A71D22]'; // Deep Crimson Red
const PRIMARY_BLUE = 'bg-[#113359]'; // Dark Navy Blue
const ACCENT_BLUE = 'bg-blue-600 hover:bg-blue-700'; // For 'Get Directions'/'Send Message' buttons
const TEXT_RED = 'text-[#A71D22]';
const TEXT_BLUE = 'text-[#113359]';

// --- TypeScript Definitions ---
interface FormData {
  name: string;
  phone: string;
  email: string;
  contactMethod: string;
  service: string;
  message: string;
}

// --- Reusable Component: InputField ---
interface InputFieldProps {
  id: keyof FormData;
  label: string;
  type?: 'text' | 'tel' | 'email';
  isHalfWidth?: boolean;
  value: string;
  onChange: (id: keyof FormData, value: string) => void;
}

const InputField: React.FC<InputFieldProps> = ({ id, label, type = 'text', isHalfWidth = false, value, onChange }) => (
  <div className={`${isHalfWidth ? 'w-full md:w-1/2 md:pr-2' : 'w-full'} mb-4`}>
    <label htmlFor={id} className="block text-gray-700 text-sm font-medium mb-1">{label}*</label>
    <input
      type={type}
      id={id}
      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out"
      value={value}
      onChange={(e) => onChange(id, e.target.value)}
      required
    />
  </div>
);

// --- Reusable Component: SelectField ---
interface SelectFieldProps {
  id: keyof FormData;
  label: string;
  options: string[];
  isHalfWidth?: boolean;
  value: string;
  onChange: (id: keyof FormData, value: string) => void;
}

const SelectField: React.FC<SelectFieldProps> = ({ id, label, options, isHalfWidth = false, value, onChange }) => (
  <div className={`${isHalfWidth ? 'w-full md:w-1/2 md:pl-2' : 'w-full'} mb-4`}>
    <label htmlFor={id} className="block text-gray-700 text-sm font-medium mb-1">{label}*</label>
    <div className="relative">
      <select
        id={id}
        className="appearance-none w-full px-4 py-3 border border-gray-300 rounded-lg bg-white pr-8 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out"
        value={value}
        onChange={(e) => onChange(id, e.target.value)}
        required
      >
        <option value="" disabled>{label}</option>
        {options.map(option => <option key={option} value={option}>{option}</option>)}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
    </div>
  </div>
);

// --- Section 1: Quote Form ---
const QuoteFormSection: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    contactMethod: '',
    service: '',
    message: '',
  });

  const handleChange = useCallback((id: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [id]: value }));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    // In a real app, this would be an API call
    alert('Thank you for your quote request! A representative will contact you shortly.');
  };

  return (
    <div className="bg-gray-100 py-12 px-4 md:px-0">
      {/* Blue Header Bar */}
      <div className={`${PRIMARY_BLUE} text-white py-4 shadow-lg`}>
        <div className="container mx-auto">
          <h1 className="text-2xl md:text-3xl font-light tracking-wider">REQUEST FREE QUOTE</h1>
          <p className="text-sm font-semibold tracking-wider opacity-75 mt-1">AM PM CAR RENTALS</p>
        </div>
      </div>

      {/* Form Card */}
      <div className="container mx-auto max-w-4xl bg-white shadow-xl rounded-b-xl p-8 md:p-12">
        <p className="text-lg text-gray-700 mb-6">
          Fill out this short form and an AM PM Car Rentals representative will contact you by the next business day.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="flex flex-wrap -mx-2">
            <InputField id="name" label="Name" value={formData.name} onChange={handleChange} isHalfWidth />
            <InputField id="phone" label="Phone" type="tel" value={formData.phone} onChange={handleChange} isHalfWidth />
          </div>

          <div className="flex flex-wrap -mx-2">
            <InputField id="email" label="Email" type="email" value={formData.email} onChange={handleChange} isHalfWidth />
            <SelectField
              id="contactMethod"
              label="Preferred Method of Contact"
              options={['Phone', 'Email', 'Text Message']}
              value={formData.contactMethod}
              onChange={handleChange}
              isHalfWidth
            />
          </div>

          <div className="flex flex-wrap -mx-2">
            <SelectField
              id="service"
              label="Vehicle Rental Service"
              options={['Daily Rental', 'Weekly Rental', 'Monthly Rental', 'Long Term Lease', 'SUV/Van Rental']}
              value={formData.service}
              onChange={handleChange}
            />
          </div>

          <div className="w-full mb-6">
            <label htmlFor="message" className="block text-gray-700 text-sm font-medium mb-1">Message*</label>
            <textarea
              id="message"
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out"
              value={formData.message}
              onChange={(e) => handleChange('message', e.target.value)}
              required
            ></textarea>
          </div>

          <div className="flex items-center justify-between flex-wrap">
            <p className="text-xs text-gray-500 mb-4 md:mb-0">
              This site is protected by reCAPTCHA.
            </p>
            <button
              type="submit"
              className={`px-10 py-3 ${PRIMARY_RED} text-white font-bold text-lg rounded-lg shadow-xl hover:shadow-2xl hover:opacity-95 transition duration-200 ease-in-out`}
            >
              Request Free Quote
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// --- Section 2: Learn More Block ---
const LearnMoreSection: React.FC = () => (
  <div className={`py-12 px-4 ${PRIMARY_BLUE} text-white`}>
    <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between max-w-6xl">
      {/* Left Content */}
      <div className="lg:w-1/2 pr-0 lg:pr-12 mb-8 lg:mb-0">
        <h2 className="text-3xl md:text-4xl font-light mb-4 tracking-tight">
          Learn More About <br />
          <span className="font-extrabold text-4xl">AM PM CAR RENTALS</span>
        </h2>
        <p className="text-lg mb-6 opacity-90 leading-relaxed">
          Serving the LAX, Airport area, AM PM Car Rentals specializes in car rentals, SUV rentals, and van rentals. 24-hour support. Service within 15-20 minutes. AAA discount. Call us.
        </p>
        <button className={`px-8 py-3 ${PRIMARY_RED} text-white font-bold rounded-lg shadow-xl hover:opacity-90 transition duration-200 ease-in-out flex items-center`}>
          <Video className="w-5 h-5 mr-2" />
          Watch Video
        </button>
      </div>

      {/* Right Image/Video Placeholder */}
      <div className="lg:w-1/2 w-full aspect-video rounded-xl overflow-hidden shadow-2xl relative">
        <div className="w-full h-full bg-gray-500 flex items-center justify-center">
          {/* Placeholder for the grey car image from the screenshot */}
          <img
            src="https://placehold.co/800x450/374151/ffffff?text=Car+Rental+Video+Preview"
            alt="Placeholder for car rental video"
            className="w-full h-full object-cover opacity-75"
            onError={(e) => e.currentTarget.src = "https://placehold.co/800x450/374151/ffffff?text=Video+Loading+Error"}
          />
          {/* Play Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 cursor-pointer">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center opacity-90 transition transform hover:scale-105">
              <span className={`w-0 h-0 border-t-[20px] border-t-transparent border-l-[30px] border-l-${TEXT_RED} border-b-[20px] border-b-transparent ml-1`}></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// --- Section 3: Footer ---
const Footer: React.FC = () => (
  <footer className={`py-12 px-4 ${PRIMARY_RED} text-white`}>
    <div className="container mx-auto max-w-6xl">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* VISIT US */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold tracking-wider mb-4 border-b border-white/30 pb-2">VISIT US</h3>
          <div className="flex items-start space-x-3">
            <MapPin className="w-6 h-6 flex-shrink-0 mt-1" />
            <div>
              <p className="text-lg font-semibold">100 W Century Blvd</p>
              <p className="text-lg font-semibold">E 104</p>
              <p className="text-lg font-semibold">Los Angeles, CA 90045</p>
            </div>
          </div>
          <a
            href="https://maps.app.goo.gl/example" // Placeholder link
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-block px-6 py-2 ${ACCENT_BLUE} text-white font-semibold rounded-lg shadow-lg transition duration-200 ease-in-out mt-4`}
          >
            Get Directions
          </a>
        </div>

        {/* CONTACT US */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold tracking-wider mb-4 border-b border-white/30 pb-2">CONTACT US</h3>
          <a href="tel:3109190798" className="text-3xl font-bold hover:underline block mb-4">(310) 919-0798</a>
          <button className={`w-full md:w-auto px-6 py-2 ${ACCENT_BLUE} text-white font-semibold rounded-lg shadow-lg transition duration-200 ease-in-out`}>
            Send a Message
          </button>
          <div className="flex space-x-4 pt-4">
            <a href="#" aria-label="Facebook" className="p-2 border-2 border-white rounded-full hover:bg-white hover:text-red-700 transition duration-150"><Facebook className="w-6 h-6" /></a>
            <a href="#" aria-label="Google" className="p-2 border-2 border-white rounded-full hover:bg-white hover:text-red-700 transition duration-150"><Globe className="w-6 h-6" /></a>
          </div>
        </div>

        {/* BUSINESS HOURS */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold tracking-wider mb-4 border-b border-white/30 pb-2">BUSINESS HOURS</h3>
          <p>Mon - Fri: <span className="font-semibold">9:00 AM - 12:00 AM</span></p>
          <p>Sat: <span className="font-semibold">9:00 AM - 5:00 PM</span></p>
          <p>Sun: <span className="font-semibold text-yellow-300">Closed</span></p>
          <p className="text-lg font-bold pt-4">
            24-Hour Service With Prior Arrangements and Appointments
          </p>
        </div>
      </div>
    </div>

    {/* Copyright and Legal Section */}
    <div className={`bg-black/20 mt-12 py-4 text-center text-sm text-gray-300`}>
      <div className="container mx-auto px-4">
        <p className="mb-2">
          <a href="#" className="hover:underline mx-2">Privacy Policy</a> |
          <a href="#" className="hover:underline mx-2">Manage Consent Preferences</a>
        </p>
        <p className="mb-2">
          | Do Not Share My Information | Conditions of Use | Notice and Take Down Policy | Website Accessibility Policy |
        </p>
        <p>
          &copy; 2025 The content on this website is owned by us and our licensors. Do not copy any content (including images) without our consent.
        </p>
      </div>
    </div>
  </footer>
);

// --- Section 4: Sticky Sidebar Icons (Fixed Position) ---
const StickySidebar: React.FC = () => (
  <div className="fixed right-0 top-1/2 transform -translate-y-1/2 z-50 flex flex-col space-y-2">
    <a href="tel:3109190798" className={`p-3 ${PRIMARY_RED} text-white rounded-l-lg shadow-xl hover:opacity-90 transition duration-150`} aria-label="Call Us">
      <Phone className="w-5 h-5" />
    </a>
    <a href="#" className={`p-3 ${PRIMARY_RED} text-white rounded-l-lg shadow-xl hover:opacity-90 transition duration-150`} aria-label="Message Us">
      <MessageSquare className="w-5 h-5" />
    </a>
    <a href="mailto:info@example.com" className={`p-3 ${PRIMARY_RED} text-white rounded-l-lg shadow-xl hover:opacity-90 transition duration-150`} aria-label="Email Us">
      <Mail className="w-5 h-5" />
    </a>
    <a href="https://maps.app.goo.gl/example" target="_blank" rel="noopener noreferrer" className={`p-3 ${PRIMARY_RED} text-white rounded-l-lg shadow-xl hover:opacity-90 transition duration-150`} aria-label="Our Location">
      <MapPin className="w-5 h-5" />
    </a>
    <button className={`p-3 ${PRIMARY_RED} text-white rounded-l-lg shadow-xl hover:opacity-90 transition duration-150`} aria-label="Share">
      <Share2 className="w-5 h-5" />
    </button>
  </div>
);

// --- Main App Component ---
const RequestQuote: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans antialiased">
      <Header />
      <main>
        <QuoteFormSection />
        <LearnMoreSection />
      </main>
      <Footer />
      <StickySidebar />
      <ContactBar />
    </div>
  );
};

export default RequestQuote;
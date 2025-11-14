"use client";

import React, { useState } from 'react';
import {  Facebook, Instagram,  PlayCircle,  Minus, Plus } from 'lucide-react';
import Header from '../../components/Header';
import { ContactBar } from '../../components/ContactBar';

// --- ACCORDION COMPONENT ---
// Recreates the FAQ item with the red collapsible bar
interface FaqItemProps {
  question: string;
  answer: string | React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
}

const FaqItem: React.FC<FaqItemProps> = ({ question, answer, isOpen, onToggle }) => (
  <div className="border border-gray-200 mb-2 rounded-lg overflow-hidden">
    {/* Question Header (Red Bar) */}
    <button
      className="flex justify-between items-center w-full p-4 bg-red-700 text-white font-bold text-left hover:bg-red-600 transition"
      onClick={onToggle}
    >
      <span className="text-sm md:text-base pr-4">{question}</span>
      {isOpen ? <Minus size={20} className="flex-shrink-0" /> : <Plus size={20} className="flex-shrink-0" />}
    </button>

    {/* Answer Body (Collapsible) */}
    <div
      className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 opacity-100 p-4' : 'max-h-0 opacity-0 p-0'}`}
      style={{
        // A hack to smoothly transition the height without knowing the exact height
        maxHeight: isOpen ? '1000px' : '0',
        padding: isOpen ? '16px' : '0 16px',
      }}
    >
      <div className="text-gray-700 text-sm leading-relaxed">
        {answer}
      </div>
    </div>
  </div>
);

// Utility component for the contact/social icon sidebar

// Main Application Component
const AmPmCarRentalsFaqs: React.FC = () => {
  // Mock FAQ data
  const faqData = [
    {
      question: "HOW DO I GET FROM LAX AIRPORT TO YOUR RENTAL OFFICE?",
      answer: (
        <>
          <p className="mb-3">
            It’s easy! Simply ride the bus from the LAX Airport Terminal to our main office.
          </p>
          <p className="mb-3">
            Please proceed to the lower level/Arrivals Area and wait under the sign that says **“LAX SHUTTLES.”**
          </p>
          <p className="mb-3">
            You may take the bus that says **METRO/CONNECTOR/GREEN LINE** and tell the driver that you want to go to the FIRST STOP after exiting the airport called **“Remote Rental Car Depot.”**
          </p>
          <p>
            When arriving to the **“Remote Rental Car Depot,”** you will see me, by the fence line, and I’ll walk on up and meet you at the office.
          </p>
        </>
      ),
    },
    {
      question: "HOW DO I RETURN THE RENTAL CAR?",
      answer: "When returning the vehicle, please proceed to the 'Remote Rental Car Depot' located at 123 Car Park Way, Los Angeles, CA. Our staff will meet you there to complete the check-in process. Please arrive 15 minutes before your scheduled drop-off time.",
    },
    {
      question: "WHAT DOCUMENTS ARE REQUIRED FOR THE RENTAL CAR?",
      answer: "You must provide a valid driver's license, proof of full-coverage insurance, and a major credit card in the renter's name. International renters must also present a passport and return itinerary.",
    },
    {
      question: "WHAT IS A LOCAL RENTER’S POLICY?",
      answer: "Local renters (within a 50-mile radius of the office) must provide two current utility bills (gas, electric, or water) as proof of residence, in addition to the standard requirements.",
    },
    {
      question: "WHAT ARE THE MILEAGE POLICY AND DRIVING RESTRICTIONS?",
      answer: "Mileage is limited to 150 miles per day. Excess mileage is charged at $0.25 per mile. Vehicles are restricted to the states of California, Nevada, and Arizona.",
    },
    {
      question: "FOR DRIVING, WHAT ARE THE GEOGRAPHICAL RESTRICTIONS?",
      answer: "All vehicles must remain within the states of California, Nevada, and Arizona. Any travel outside these states voids the rental agreement and incurs penalties.",
    },
    {
      question: "WHAT IS THE SECURITY DEPOSIT POLICY?",
      answer: "A security deposit of $300 is required for all rentals, authorized on a major credit card. The deposit is fully refundable upon return of the vehicle undamaged and with a full tank of gas.",
    },
    {
      question: "WHAT IS THE DEBIT CARD POLICY?",
      answer: "Debit cards are accepted for payment only upon return. They cannot be used for the security deposit. A valid credit card must be used for the $300 security deposit.",
    },
    {
      question: "ARE THERE DRIVING AGE RESTRICTIONS?",
      answer: "The minimum age to rent is 21. Renters aged 21-24 are subject to a $25 daily surcharge and may be restricted to certain vehicle classes (economy and sedan only).",
    },
    {
      question: "WHAT IS THE PRE-RENTAL VEHICLE INSPECTION PROCESS?",
      answer: "Our staff will conduct a joint inspection with you before rental. Any existing damage will be documented on the rental agreement. We encourage you to take photos as well for your records.",
    },
    {
      question: "ARE THERE REFUNDS FOR PREPAID RENTALS?",
      answer: "Prepaid rentals are non-refundable. If you cancel, the full prepaid amount will be retained. We recommend selecting the flexible payment option if your travel plans are uncertain.",
    },
  ];

  // State to control which FAQ item is open (stores the index of the open item)
  const [openIndex, setOpenIndex] = useState<number | null>(0); // Default to the first one open

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-gray-800">
      <Header />

      {/* --- MAIN FAQ CONTENT AREA --- */}
      <div className="relative max-w-7xl mx-auto px-4 py-8">
        
        {/* FAQ Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-extrabold text-blue-800 mb-2">
            FREQUENTLY ASKED QUESTIONS
          </h1>
          <p className="text-gray-600 text-sm">
            Do you have more questions? Feel free to call us or check out these **“FAQs”** and give us a call at (310) 555-6789 for more information!
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-2">
          {faqData.map((item, index) => (
            <FaqItem
              key={index}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </div>
        
        {/* Social Sidebar (Hidden on small screens) */}
        
      </div>

      {/* --- CALL TO ACTION / VIDEO SECTION (Reused from screenshot) --- */}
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
              Serving the LAX Airport area, AM PM Car Rentals offers reliable and affordable vehicle rentals and our rentals include 24/7 support. We are family-owned and operated, ensuring a personalized experience.
            </p>
            <button className="bg-red-700 text-white font-bold py-3 px-8 rounded-lg uppercase tracking-wider text-sm shadow-xl hover:bg-red-600 transition duration-300">
              Watch Video
            </button>
          </div>

          {/* Right Side: Video Placeholder - Updated to use the FAQ page image for consistency */}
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

      {/* --- FOOTER SECTION (Reused from screenshot) --- */}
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

export default AmPmCarRentalsFaqs;
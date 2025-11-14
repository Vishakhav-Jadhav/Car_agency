"use client";

import React, { useState } from 'react';
import { Menu, Star, Phone, Mail, MapPin, Share2, Facebook, Instagram, PlayCircle, Accessibility } from 'lucide-react';
import Header from '../../components/Header';
import { ContactBar } from '../../components/ContactBar';

// --- Contact Form Component (Now a regular section element) ---
const ContactFormSection: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '', 
        message: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        // FIX: Removed the stray comma inside the object property access in the spread: [name,] -> [name]
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form Submitted:', formData);
        alert('Thank you for your message! We will be in touch shortly.');
    };

    // Helper function to simulate non-alert dialogs
    const showAlert = (message: string) => {
        const dialog = document.createElement('div');
        dialog.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999]';
        dialog.innerHTML = `
          <div class="bg-white p-6 rounded-xl shadow-2xl max-w-sm w-full text-center">
            <p class="mb-4 text-gray-800">${message}</p>
            <button id="closeAlert" class="bg-red-700 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-600 transition">OK</button>
          </div>
        `;
        document.body.appendChild(dialog);
        document.getElementById('closeAlert')?.addEventListener('click', () => {
            document.body.removeChild(dialog);
        });
    };

    return (
        // Changed to max-w-md and mx-auto to minimize the width and center the form within the column
        <div className="w-full max-w-md mx-auto bg-white p-6 rounded-lg shadow-xl border border-gray-100">
            <h2 className="text-xl font-bold text-red-700 mb-2 uppercase">SEND US A MESSAGE</h2>
            <p className="text-sm text-gray-600 mb-4">
                Please fill out this brief form and we&apos;ll contact you shortly.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* NAME, PHONE, EMAIL - Responsive Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm">
                    <div>
                        <label className="text-gray-500 block mb-1">Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full p-3 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                            required
                        />
                    </div>
                    <div>
                        <label className="text-gray-500 block mb-1">Phone</label>
                        <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full p-3 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                        />
                    </div>
                    <div>
                        <label className="text-gray-500 block mb-1">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full p-3 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                            required
                        />
                    </div>
                </div>

                {/* MESSAGE */}
                <div className='text-sm'>
                    <label className="text-gray-500 block mb-1">Message</label>
                    <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        className="w-full p-3 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500 resize-none"
                        required
                    ></textarea>
                </div>

                <p className="text-xs text-gray-500 pt-2">
                    This site is protected by reCAPTCHA.
                </p>

                <button
                    type="submit"
                    className="w-full bg-red-700 text-white font-bold py-3 rounded-lg shadow-md hover:bg-red-600 transition duration-300 uppercase text-sm"
                >
                    Send Message
                </button>
            </form>
        </div>
    );
};


// --- Main Application Component ---
const AmPmCarRentalsContact: React.FC = () => {

    return (
        <div className="min-h-screen bg-white font-sans antialiased text-gray-800">
          <Header />
    
            {/* --- MAP SECTION --- */}
            <div className="relative w-full h-[500px] overflow-hidden">
                {/* Dummy Map Area - Background */}
                <div className="w-full h-full bg-gray-100 flex items-center justify-center relative">
                    {/* Placeholder image to mimic map detail */}
                    <img
                        src="https://placehold.co/1200x500/e0e0e0/555555?text=Dummy+Map+Area"
                        alt="Simulated map background"
                        className="w-full h-full object-cover object-center absolute"
                    />
                    {/* Red pin in the center of the map */}
                    <MapPin size={48} className="text-red-700 drop-shadow-lg z-10 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" fill="red" stroke="white" strokeWidth={2} />
                </div>

                {/* Map Controls Simulation (Zoom) */}
                <div className="absolute top-4 right-4 z-10 space-y-px hidden md:block">
                    <button className="p-2 bg-white text-gray-700 border border-gray-300 rounded-t-lg shadow-md hover:bg-gray-100 transition">+</button>
                    <button className="p-2 bg-white text-gray-700 border border-gray-300 rounded-b-lg shadow-md hover:bg-gray-100 transition">-</button>
                </div>

                {/* Social Sidebar - Positioned inside map area on the right edge */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 z-30">
                    <div className="w-10 bg-blue-800 text-white flex flex-col rounded-l-lg overflow-hidden shadow-lg">
                        <button className="p-2 border-b border-blue-700 hover:bg-blue-700 transition"><Star size={20} /></button>
                        <button className="p-2 border-b border-blue-700 hover:bg-blue-700 transition"><Phone size={20} /></button>
                        <button className="p-2 border-b border-blue-700 hover:bg-blue-700 transition"><Mail size={20} /></button>
                        <button className="p-2 border-b border-blue-700 hover:bg-blue-700 transition"><MapPin size={20} /></button>
                        <button className="p-2 border-b border-blue-700 hover:bg-blue-700 transition"><Share2 size={20} /></button>
                    </div>
                </div>

                {/* NOTE: The Contact Form is no longer here (no more OverlayContactForm) */}
            </div>

            {/* --- MAIN INFO AREA (Starts right below the map) --- */}
            <div className="max-w-7xl mx-auto px-4 py-10 md:py-16 grid grid-cols-1 lg:grid-cols-2 gap-12">

                {/* Column 1: Contact Form (Now placed here, below the map) */}
                <div>
                    {/* The ContactFormSection now controls its own minimized width */}
                    <ContactFormSection />
                </div>

                {/* Column 2: Location and Contact Details */}
                <div className="space-y-6">
                    {/* Get Directions Button - Moved here to match the screenshot structure */}
                    <button className="w-full bg-red-700 text-white font-bold py-3 rounded-lg text-sm shadow hover:bg-red-600 transition duration-300 lg:w-fit">
                        Get Directions
                    </button>

                    <div className="border-b border-gray-200 pb-4">
                        <h3 className="text-xl font-bold text-blue-800 mb-2">
                            LOCATION
                        </h3>
                        <p className="text-gray-700">
                            999 W Century Blvd, Suite 200
                            <br />
                            San Jose, CA 95103
                        </p>
                    </div>

                    <div className="border-b border-gray-200 pb-4">
                        <h3 className="text-xl font-bold text-blue-800 mb-2">
                            BUSINESS HOURS
                        </h3>
                        <div className="text-sm space-y-1">
                            <div className="flex justify-between">
                                <span>Mon - Fri:</span>
                                <span className="font-medium">8:00 AM - 12:00 AM</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Saturday:</span>
                                <span className="font-medium">8:00 AM - 5:00 PM</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Sunday:</span>
                                <span className="font-medium text-red-700">Closed</span>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">
                            24-Hour Service with Prior Arrangements and Appointments.
                        </p>
                    </div>

                    <div className="pb-4">
                        <h3 className="text-xl font-bold text-blue-800 mb-2">
                            CONTACT INFO
                        </h3>
                        <div className="text-sm space-y-1">
                            <p>
                                <span className="font-semibold">Main Phone:</span> (310) 555-6789
                            </p>
                            <p>
                                <span className="font-semibold">Alternate Phone:</span> (310) 555-1770
                            </p>
                            <p>
                                <span className="font-semibold">Alternate Numbers:</span> (713) 555-8400 and (410) 555-1770
                            </p>
                            <p className="mt-2">
                                <span className="font-semibold">Email Us:</span> <a href="mailto:info@ampmcarrentals.com" className="text-red-700 underline">info@ampmcarrentals.com</a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- PAYMENT & BRAND LOGOS (Reused from previous version) --- */}
            <div className="max-w-7xl mx-auto px-4 py-8 border-t border-gray-200">
                <div className="flex flex-wrap justify-center items-center gap-6">
                    <img src="https://placehold.co/80x40/ffffff/000000?text=TOYOTA" alt="Toyota Logo" className="h-10 w-auto opacity-70" />
                    <img src="https://placehold.co/80x40/ffffff/000000?text=KIA" alt="Kia Logo" className="h-10 w-auto opacity-70" />
                    <img src="https://placehold.co/80x40/ffffff/000000?text=HYUNDAI" alt="Hyundai Logo" className="h-10 w-auto opacity-70" />
                    <img src="https://placehold.co/80x40/ffffff/000000?text=JEEP" alt="Jeep Logo" className="h-10 w-auto opacity-70" />
                    <img src="https://placehold.co/80x40/ffffff/000000?text=TESLA" alt="Tesla Logo" className="h-10 w-auto opacity-70" />
                    <img src="https://placehold.co/80x40/ffffff/000000?text=HUMMER" alt="Hummer Logo" className="h-8 w-auto opacity-70" />
                    <img src="https://placehold.co/80x40/ffffff/000000?text=NEXTCAR" alt="NextCar Logo" className="h-8 w-auto opacity-70" />
                    <img src="https://placehold.co/80x40/ffffff/000000?text=PRICELINE" alt="Priceline Logo" className="h-8 w-auto opacity-70" />
                    <img src="https://placehold.co/80x40/ffffff/000000?text=EXPEDIA" alt="Expedia Logo" className="h-8 w-auto opacity-70" />
                    <img src="https://placehold.co/80x40/ffffff/000000?text=CARFITZ" alt="CarFitz Logo" className="h-8 w-auto opacity-70" />
                    <img src="https://placehold.co/80x40/ffffff/000000?text=PRICELESS" alt="Priceless Logo" className="h-8 w-auto opacity-70" />
                </div>
            </div>


            {/* --- CALL TO ACTION / VIDEO SECTION (Reused for consistency) --- */}
            <div className="bg-blue-800 text-white mt-10">
                <div className="max-w-7xl mx-auto px-4 py-12 md:flex md:items-center md:space-x-12">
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

            {/* --- FOOTER SECTION (Reused for consistency) --- */}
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

export default AmPmCarRentalsContact;
"use client";
import Image from "next/image";
import Link from "next/link";
import { Star, ChevronDown, Menu, X } from "lucide-react"; // Added Menu and X for mobile menu
import React, { useState } from "react";

// Dummy content for dropdowns
const aboutLinks = ["FAQ"];   
const contactLinks = ["Request Free Quote"];

// Define NavLink component outside to avoid ESLint error
const NavLink: React.FC<{ name: string; href: string; isDropdown?: boolean; open: boolean; setOpen: (open: boolean) => void; links?: string[] }> = ({
  name, href, isDropdown = false, open, setOpen, links
}) => (
  <div className="relative flex items-center">
    <Link
      href={href}
      className="hover:text-red-700 transition-colors"
    >
      {name}
    </Link>
    {isDropdown && (
      <button
        onClick={() => setOpen(!open)}
        className="ml-1 hover:text-red-700 transition-colors"
      >
        <ChevronDown size={14} className={`transition-transform duration-200 ${open ? 'rotate-180' : 'rotate-0'}`} />
      </button>
    )}
    
    {/* Dropdown Menu */}
    {isDropdown && open && (
      <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-40 bg-black border border-gray-700 shadow-lg z-20">
        {links?.map((link) => (
          <Link
            key={link}
            href={link === "FAQ" ? "/Faq" : link === "Request Free Quote" ? "/RequestQuote" : `#${link.toLowerCase().replace(' ', '-')}`}
            className="block px-4 py-2 text-sm text-white hover:bg-red-700 hover:text-white transition-colors whitespace-nowrap"
          >
            {link}
          </Link>
        ))}
      </div>
    )}
  </div>
);

const Header: React.FC = () => {
  // State to handle dropdown visibility
  const [aboutOpen, setAboutOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  // State to handle mobile menu visibility
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Helper function for the stars
  const renderStars = (count: number) => {
    // Renders 5 stars, where 'count' is the number of filled stars
    const filledStars = Array(count).fill(true);
    const emptyStars = Array(5 - count).fill(false);
    
    return [...filledStars, ...emptyStars].map((isFilled, index) => (
        // Note: The screenshot uses all fully filled stars despite the 4.7 rating. We replicate that.
        <Star 
            key={index} 
            fill="#facc15" // Yellow-400 equivalent
            color="#facc15" 
            size={18} 
            className="mr-[1px]" // Reduced margin to make them look closer
        />
    )).slice(0, 5); // Ensure only 5 stars are rendered
  };

  return (
    // Set header to be sticky/fixed if it needs to scroll with the page, though sticky is common.
    <header className="w-full bg-black text-white  top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4">
        
        {/* --- 1. TOP ROW: Rating, Logo, Button/Phone --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-0 items-center py-4">
            
          {/* LEFT COLUMN: Rating & Service Location */}
          <div className="flex flex-col items-start space-y-1 mt-1 lg:items-start sm:items-start">
            <div className="flex items-center">
              <span className="text-yellow-400 font-bold text-sm sm:text-base lg:text-lg mr-1 sm:mr-2">4.7</span>
              <div className="flex items-center">
                {renderStars(5)}
              </div>
            </div>
            <p className="text-white text-xs sm:text-sm lg:text-base font-bold">Serving LAX Airport</p>
          </div>

          {/* CENTER COLUMN: Logo & Slogan */}
          <div className="flex flex-col items-center justify-center order-first sm:order-none relative">
            <Image
              src="/am-pm-car-rentals-logo-300w.webp" // Use your actual asset path
              alt="AM PM Car Rentals"
              width={120}
              height={60}
              className="sm:w-32 sm:h-16 lg:w-40 lg:h-20"
              priority
            />
            <p className="italic text-xs sm:text-sm text-gray-400 mt-1 text-center">We will get you there!</p>
          </div>

          {/* Mobile Menu Button - Right Side */}
          <div className="flex justify-end lg:hidden">
            <button
              className="text-white hover:text-red-700 transition-colors z-50 p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* RIGHT COLUMN: Button & Phone */}
          <div className="flex flex-col items-end space-y-1 mt-1 lg:items-end sm:items-end">
            <button className="hidden sm:block bg-red-700 hover:bg-red-800 text-white px-3 lg:px-5 py-1.5 lg:py-2 font-semibold text-xs lg:text-sm rounded-sm transition-colors uppercase tracking-wider">
              Book Car
            </button>
            <button className="block sm:hidden bg-red-700 hover:bg-red-800 text-white px-3 py-2 font-semibold text-xs rounded-sm transition-colors uppercase tracking-wider">
              Book
            </button>
            <p className="font-bold text-sm sm:text-base lg:text-lg text-white pt-1">(310) 919-0798</p>
          </div>
        </div>

        {/* --- 2. DESKTOP NAV BAR: Links with Dropdowns --- */}
        <nav className="hidden lg:flex justify-center space-x-8 text-sm font-bold uppercase py-3 tracking-wide border-t border-gray-800">
          <Link href="/" className="hover:text-red-700 transition-colors">
            HOME
          </Link>
          <a href="/AutoRentals" className="hover:text-red-700 transition-colors">
            AUTO RENTALS
          </a>
          <a href="/Reviews" className="hover:text-red-700 transition-colors">
            REVIEWS
          </a>
          
          {/* ABOUT Dropdown */}
          <NavLink
            name="ABOUT"
            href="/About"
            isDropdown={true}
            open={aboutOpen}
            setOpen={setAboutOpen}
            links={aboutLinks}
          />
          
          {/* CONTACT Dropdown */}
          <NavLink
            name="CONTACT"
            href="/Contact"
            isDropdown={true}
            open={contactOpen}
            setOpen={setContactOpen}
            links={contactLinks}
          />
        </nav>

        {/* --- 3. MOBILE MENU: Slides down when hamburger is clicked --- */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ${mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
          <nav className="border-t border-gray-800 py-4 space-y-4">
            <Link
              href="/"
              className="block text-center text-white font-bold uppercase hover:text-red-700 transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              HOME
            </Link>
            <a
              href="/AutoRentals"
              className="block text-center text-white font-bold uppercase hover:text-red-700 transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              AUTO RENTALS
            </a>
            <a
              href="/Reviews"
              className="block text-center text-white font-bold uppercase hover:text-red-700 transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              REVIEWS
            </a>
            
            {/* Mobile ABOUT Link */}
            <div className="text-center">
              <Link
                href="/About"
                className="text-white font-bold uppercase hover:text-red-700 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                ABOUT
              </Link>
              <div className="mt-2">
                <Link
                  href="/Faq"
                  className="block text-sm text-gray-300 hover:text-white transition-colors py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  FAQ
                </Link>
              </div>
            </div>
            
            {/* Mobile CONTACT Link */}
            <div className="text-center">
              <Link
                href="/Contact"
                className="text-white font-bold uppercase hover:text-red-700 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                CONTACT
              </Link>
              <div className="mt-2">
                <Link
                  href="/RequestQuote"
                  className="block text-sm text-gray-300 hover:text-white transition-colors py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Request Free Quote
                </Link>
              </div>
            </div>

            {/* Mobile Action Button */}
            <div className="text-center pt-2">
              <button className="bg-red-700 hover:bg-red-800 text-white px-6 py-2 font-bold text-sm rounded-sm transition-colors uppercase tracking-wider">
                Book Car Reservation
              </button>
              <p className="font-bold text-lg text-white pt-2">(310) 919-0798</p>
            </div>
          </nav>
        </div>
        
        {/* This element is placed at the top of the hero section in the screenshot */}
        <div className="absolute left-1/2 transform -translate-x-1/2 bottom-0 text-white text-sm font-semibold">
             {/* The "Serving LAX Airport" text below the stars is better moved here for a full match */}
        </div>

      </div>
    </header>
  );
};

export default Header;
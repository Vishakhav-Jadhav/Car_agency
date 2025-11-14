'use client';

import React, { useState } from 'react';
import { Truck, Star, Phone, MapPin, Clock, ArrowRight, Mail, MessageSquare } from 'lucide-react';
import Header from '../../components/Header';
import { ContactBar } from '../../components/ContactBar';

// --- TYPE DEFINITIONS ---
interface Review {
  name: string;
  rating: number;
  date: string;
  comment: string;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  pickUpDate: string;
  returnDate: string;
  location: string;
}

// --- MOCK DATA ---

// Custom colors based on the screenshot
const COLORS = {
  primaryRed: '#C00000',
  secondaryBlue: '#0B477A',
  darkOverlay: 'rgba(0, 0, 0, 0.75)', // For the hero section
  lightGrey: '#F5F5F5',
};

const mockReviews: Review[] = [
  {
    name: 'Rebecca W',
    rating: 5,
    date: '3 months ago',
    comment: 'The whole process was easy and fast! Will definitely recommend this company to anyone looking for a reliable, easy, and painless car rental experience. Thanks, AM PM Car Rentals!',
  },
  {
    name: 'Luis E',
    rating: 5,
    date: '4 months ago',
    comment: 'Excellent customer service, very prompt, and professional! Great selection of cars. I will definitely come back and rent from them again!',
  },
];

// --- UTILITY COMPONENTS ---

const StarRating: React.FC<{ count: number; color?: string }> = ({ count, color = 'text-yellow-400' }) => (
  <div className="flex">
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 fill-current ${i < count ? color : 'text-gray-400'}`}
        strokeWidth={0}
      />
    ))}
  </div>
);

// --- COMPONENTS MOVED OUTSIDE MAIN COMPONENT ---

const HeroSection: React.FC = () => (
  <div
    className="relative bg-cover bg-center min-h-screen h-auto sm:h-screen flex items-center justify-center p-4 sm:p-6 md:p-8"
    style={{
      backgroundImage: `url('https://images.unsplash.com/photo-1606859341490-671a53e34b97?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      color: 'white',
    }}
  >
    <div
      className="absolute inset-0"
      style={{ backgroundColor: COLORS.darkOverlay }}
    ></div>

    <div className="relative z-10 w-full max-w-7xl flex flex-col lg:flex-row justify-between items-start gap-6 sm:gap-8 lg:gap-4">
      <div className="lg:w-1/2 text-center lg:text-left order-2 lg:order-1">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 lg:mb-6 uppercase leading-tight">
          Auto Rental Services
        </h1>
        <p className="text-base sm:text-lg mb-2">24-Hour Support</p>
        <p className="text-base sm:text-lg mb-2">Service within 15 Minutes</p>
        <p className="text-base sm:text-lg mb-4">AAA Discount</p>
        <div className="flex items-center justify-center lg:justify-start">
          <Phone className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3 fill-white" />
          <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold">(310) 919-0798</span>
        </div>
      </div>

      <div className="w-full max-w-md lg:w-96 p-4 sm:p-6 lg:p-8 rounded-lg shadow-2xl order-1 lg:order-2">
        <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-center tracking-wider">
          REQUEST FREE QUOTE
        </h2>
        <form className="space-y-3 sm:space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-2 sm:p-3 rounded bg-white text-gray-800 focus:ring-red-700 focus:border-red-700 text-sm sm:text-base"
          />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full p-2 sm:p-3 rounded bg-white text-gray-800 text-sm sm:text-base"
          />
          <input
            type="tel"
            placeholder="Phone Number"
            className="w-full p-2 sm:p-3 rounded bg-white text-gray-800 text-sm sm:text-base"
          />
          <input
            type="date"
            placeholder="Pick Up Date"
            className="w-full p-2 sm:p-3 rounded bg-white text-gray-800 text-sm sm:text-base"
          />
          <input
            type="date"
            placeholder="Return Date"
            className="w-full p-2 sm:p-3 rounded bg-white text-gray-800 text-sm sm:text-base"
          />
          <select className="w-full p-2 sm:p-3 rounded bg-white text-gray-800 appearance-none text-sm sm:text-base">
            <option value="">Select Rental Location</option>
            <option value="lax">Los Angeles Airport (LAX)</option>
            <option value="local">Local Office</option>
          </select>
          <button
            type="button"
            className="w-full py-2 sm:py-3 rounded font-semibold transition duration-300 transform hover:scale-[1.01] text-sm sm:text-base"
            style={{ backgroundColor: COLORS.primaryRed, color: 'white' }}
          >
            Request Free Quote
          </button>
        </form>
      </div>
    </div>
  </div>
);

const ReviewCard: React.FC<{ review: Review }> = ({ review }) => (
  <div className="p-4 border-b border-gray-700 last:border-b-0">
    <div className="flex justify-between items-center mb-2">
      <span className="font-semibold text-white">{review.name}</span>
      <span className="text-sm text-gray-300">{review.date}</span>
    </div>
    <StarRating count={review.rating} color="text-yellow-400" />
    <p className="text-sm text-white mt-2 italic">"{review.comment}"</p>
  </div>
);

const Sidebar: React.FC = () => (
  <div className="w-full lg:w-1/3 space-y-4 lg:space-y-6">
    <div
      className="p-4 sm:p-6 rounded-lg shadow-xl"
      style={{ backgroundColor: COLORS.primaryRed }}
    >
      <h3 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 text-white uppercase tracking-wide">
        Reviews
      </h3>
      {mockReviews.map((review, index) => (
        <ReviewCard key={index} review={review} />
      ))}
      <div className="mt-3 sm:mt-4 text-center">
        <button className="text-white font-semibold underline text-base sm:text-lg transition duration-200 hover:text-gray-200">
          Read More Reviews
        </button>
      </div>
    </div>

    <div
      className="p-4 sm:p-6 rounded-lg shadow-xl text-center"
      style={{ backgroundColor: COLORS.secondaryBlue, color: 'white' }}
    >
      <Truck className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4" />
      <h4 className="text-xl sm:text-2xl font-bold mb-2">24-Hour Auto Rental</h4>
      <p className="text-sm mb-3 sm:mb-4">
        Book online and model your way to an AM PM Car System Car Rental
      </p>
      <div className="flex items-center justify-center">
        <Phone className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3" />
        <span className="text-lg sm:text-2xl font-extrabold">(310) 919-0798</span>
      </div>
    </div>

    <div
      className="p-4 sm:p-6 rounded-lg shadow-xl text-center"
      style={{ backgroundColor: COLORS.primaryRed, color: 'white' }}
    >
      <div
        className="w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 bg-white rounded-full flex items-center justify-center"
        dangerouslySetInnerHTML={{
          __html: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="${COLORS.primaryRed}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 19l-7-7 7-7"/><path d="M7 12h14"/></svg>`,
        }}
      ></div>
      <h4 className="text-lg sm:text-xl font-bold mb-2">Auto Rental Service</h4>
      <p className="text-sm mb-3 sm:mb-4">
        Book quickly and securely. You will receive your car in only 15 minutes!
      </p>
      <div className="flex items-center justify-center">
        <Phone className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3" />
        <span className="text-lg sm:text-2xl font-extrabold">(310) 919-0798</span>
      </div>
    </div>
  </div>
);

const MainContentSection: React.FC = () => (
  <div className="w-full max-w-7xl mx-auto p-4 sm:p-6 md:p-8">
    <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
      <div className="lg:w-2/3 text-gray-700 space-y-6 lg:space-y-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 text-gray-800 uppercase tracking-wide">
            Reliable Auto Rentals at AM PM Car Rentals
          </h2>
          <p className="text-sm sm:text-base mb-3 sm:mb-4">
            AM PM Car Rentals is a trusted source of affordable, safe, and luxurious vehicle rentals. Whether you're cruising the Los Angeles freeways or exploring the city of angels, we provide high-quality service and unbeatable prices. We offer a full lineup of vehicles, including luxury, exotic, and economy rentals.
          </p>
          <p className="text-sm sm:text-base mb-3 sm:mb-4">
            We specialize in offering the most convenient and cost-friendly car rentals in Los Angeles. We offer pick-up and drop-off services at your chosen location, including LAX airport. You can choose the vehicle that best suits your needs, from a spacious minivan to an economical compact car. Our fleet is regularly serviced and maintained to ensure your safety and comfort. Choose the preferred solution for car rentals: **Call us** today to book your car, or fill out the form above!
          </p>
        </div>

        <div>
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 text-gray-800 uppercase tracking-wide">
            Why You Might Need Our Auto Rentals
          </h2>
          <p className="text-sm sm:text-base mb-3 sm:mb-4">
            Whether you are traveling for work, visiting family, or simply need a temporary replacement vehicle, AM PM Car Rentals has you covered. We offer a wide range of specialty vehicles, including Passenger Vans, Cargo Vans, Trucks, and Hummer vehicles! Here are some key benefits to renting with us:
          </p>
          <ul className="space-y-2 sm:space-y-3 pl-0">
            <li className="flex items-start">
              <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 mt-1 mr-2 sm:mr-3 text-red-700 flex-shrink-0" />
              <span className="text-sm sm:text-base">Traveling to or from LAX Airport</span>
            </li>
            <li className="flex items-start">
              <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 mt-1 mr-2 sm:mr-3 text-red-700 flex-shrink-0" />
              <span className="text-sm sm:text-base">You need a rental vehicle while your insurance claim is processed or your vehicle is in the shop for repairs.</span>
            </li>
            <li className="flex items-start">
              <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 mt-1 mr-2 sm:mr-3 text-red-700 flex-shrink-0" />
              <span className="text-sm sm:text-base">Visiting friends or family and needing reliable transportation in a new city.</span>
            </li>
            <li className="flex items-start">
              <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 mt-1 mr-2 sm:mr-3 text-red-700 flex-shrink-0" />
              <span className="text-sm sm:text-base">Vacation planning and needing a comfortable car for the trip.</span>
            </li>
            <li className="flex items-start">
              <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 mt-1 mr-2 sm:mr-3 text-red-700 flex-shrink-0" />
              <span className="text-sm sm:text-base">Local or interstate rental options</span>
            </li>
          </ul>
          <p className="text-sm sm:text-base mt-3 sm:mt-4">
            Don&apos;t miss out on our superb customer service and unbeatable prices. Call us now or get a quote at the top of the page!
          </p>
        </div>

        <div>
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 text-gray-800 uppercase tracking-wide">
            Exceptional Benefits of Choosing AM PM Car Rentals
          </h2>
          <p className="text-sm sm:text-base mb-3 sm:mb-4">
            AM PM Car Rentals takes the hassle out of securing your next rental car. We provide user-friendly services to meet your needs efficiently and effectively. Here are some of the benefits you receive:
          </p>
          <ul className="list-disc pl-4 sm:pl-5 space-y-1 sm:space-y-2">
            <li className="text-sm sm:text-base">Daily, Monthly, and hourly rental rates available</li>
            <li className="text-sm sm:text-base">Affordable prices guaranteed</li>
            <li className="text-sm sm:text-base">Special deals on models</li>
            <li className="text-sm sm:text-base">Free pick-up and drop-off and priority on safety</li>
            <li className="text-sm sm:text-base">No minimum age requirement</li>
            <li className="text-sm sm:text-base">Free insurance within 24 hours</li>
            <li className="text-sm sm:text-base">We will beat any competitor's price for the same vehicle</li>
            <li className="text-sm sm:text-base">24/7 roadside assistance and service</li>
          </ul>
          <p className="text-sm sm:text-base mt-3 sm:mt-4">
            Call us today to take advantage of our exclusive deals and secure the perfect rental vehicle for you.
          </p>
        </div>

        <div>
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 text-gray-800 uppercase tracking-wide">
            Get in Touch with AM PM Car Rentals
          </h2>
          <p className="text-sm sm:text-base mb-3 sm:mb-4">
            Securing your next vehicle rental with AM PM Car Rentals is here to serve you, making the perfect choice for your transportation needs. Choose from our wide variety of vehicles to suit your needs, whether you are looking for a luxury car or a fuel-efficient compact car. Our 24-hour customer support team is here to offer you the best solution for you. Call us to get started and expect our exceptional customer service.
          </p>
        </div>
      </div>

      <Sidebar />
    </div>
  </div>
);

const MidPageCTA: React.FC = () => (
  <div
    className="py-8 sm:py-12"
    style={{ backgroundColor: COLORS.secondaryBlue, color: 'white' }}
  >
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8">
      <div className="lg:w-1/2 mb-6 lg:mb-0 text-center lg:text-left">
        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold mb-3 sm:mb-4 uppercase">
          Am PM Car Rentals
        </h3>
        <p className="text-base sm:text-lg mb-4 sm:mb-6">
          AM PM Car Rentals is the premiere rental company of Los Angeles. We specialize in offering high-quality rentals, including luxury, exotic, and economy cars. Our knowledgeable staff are here to assist you 24 hours a day, 7 days a week.
        </p>
        <button
          className="px-6 sm:px-8 py-2 sm:py-3 rounded font-semibold transition duration-300 transform hover:scale-[1.05] shadow-lg text-sm sm:text-base"
          style={{ backgroundColor: COLORS.primaryRed, color: 'white' }}
          onClick={() => alert('Book Now clicked!')}
        >
          Book Now
        </button>
      </div>

      <div className="lg:w-1/2 flex justify-center lg:justify-end">
        <div
          className="w-full max-w-md h-48 sm:h-64 rounded-xl shadow-2xl flex items-center justify-center cursor-pointer"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1594966209581-2c09c13b2169?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white bg-opacity-70 flex items-center justify-center transition-all hover:bg-opacity-90">
            <ArrowRight className="w-8 h-8 sm:w-10 sm:h-10 ml-1 text-black" strokeWidth={1.5} />
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Footer: React.FC = () => (
  <footer style={{ backgroundColor: COLORS.primaryRed, color: 'white' }}>
    <div className="py-8 sm:py-10">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 text-center sm:text-left">
        <div>
          <h4 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 uppercase">Contact Us</h4>
          <ul className="space-y-2">
            <li>
              <a href="tel:3109190798" className="hover:underline text-sm sm:text-base">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 inline mr-2" /> (310) 919-0798
              </a>
            </li>
            <li>
              <a href="mailto:info@ampmcarrentals.com" className="hover:underline text-sm sm:text-base">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 inline mr-2" /> info@ampmcarrentals.com
              </a>
            </li>
            <li className="pt-2">
              <button
                className="px-3 sm:px-4 py-1 sm:py-2 mt-2 border border-white rounded-full text-xs sm:text-sm hover:bg-white hover:text-red-700 transition"
                onClick={() => alert('Get Directions clicked!')}
              >
                Get Directions
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 uppercase">Address</h4>
          <div className="space-y-2">
            <p className="text-sm sm:text-base">
              <MapPin className="w-4 h-4 sm:w-5 sm:h-5 inline mr-2" /> 230 S. Main St.
              <br />
              Los Angeles, CA 90012
            </p>
            <button
              className="px-3 sm:px-4 py-1 sm:py-2 mt-2 border border-white rounded-full text-xs sm:text-sm hover:bg-white hover:text-red-700 transition"
              onClick={() => alert('Send a Message clicked!')}
            >
              Send a Message
            </button>
          </div>
        </div>

        <div className="sm:col-span-2 lg:col-span-1">
          <h4 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 uppercase">Business Hours</h4>
          <p className="mb-2 text-sm sm:text-base">
            <Clock className="w-4 h-4 sm:w-5 sm:h-5 inline mr-2" /> Mon - Sat: 8:00 AM - 12:00 AM
          </p>
          <p className="mb-3 sm:mb-4 text-sm sm:text-base">Sun: 9:00 AM - 9:00 PM</p>
          <p className="text-xs sm:text-sm">
            <span className="font-bold">24-Hour Service:</span> With Prior Appointment Only
          </p>
        </div>
      </div>
    </div>

    <div className="text-xs py-3 sm:py-4 border-t border-red-800 text-center bg-red-800">
      <p className="px-4">Privacy Policy | Terms & Conditions | © 2025 AM PM Car Rentals | Photo Gallery | Privacy Policy</p>
    </div>
  </footer>
);

// --- MAIN COMPONENT ---

const Home: React.FC = () => {
  return (
    <div className="font-sans min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <MainContentSection />
        <MidPageCTA />
      </main>
      <Footer />
      <ContactBar />
    </div>
  );
};

export default Home;
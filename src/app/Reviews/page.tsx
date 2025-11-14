'use client';

import React from 'react';
import { Star, Phone, User, Mail, Calendar, MapPin, ArrowRight, Clock } from 'lucide-react';
import Header from '../../components/Header';
import { ContactBar } from '../../components/ContactBar';

// --- TYPE DEFINITIONS ---
interface MockReview {
  id: number;
  name: string;
  source: 'Google' | 'Yelp' | 'Website';
  rating: number;
  date: string;
  comment: string;
}

// --- MOCK DATA ---
const COLORS = {
  primaryRed: '#C00000',
  secondaryBlue: '#0B477A',
  lightGrey: '#F5F5F5',
  googleGreen: '#34A853',
  googleBlue: '#4285F4',
};

const mockReviews: MockReview[] = [
  { id: 1, name: 'Teresa R', source: 'Google', rating: 5, date: '1 month ago', comment: 'Loved it. Process was fast and easy! I was very happy with them! Will definitely use again.' },
  { id: 2, name: 'Thierry C', source: 'Google', rating: 5, date: '3 months ago', comment: 'I had a great experience with these car rentals. I had the assurance of a clean and safe car. Thanks for the service.' },
  { id: 3, name: 'KENNY WHOLESALE L', source: 'Google', rating: 5, date: '6 months ago', comment: 'Great service every time! Thank you am pm.' },
  { id: 4, name: 'Seras', source: 'Google', rating: 5, date: '1 year ago', comment: 'Amazing service and very good cars! I will recommend to everyone. Thank you pm.' },
  { id: 5, name: 'TVG Transportation L', source: 'Google', rating: 5, date: '2 years ago', comment: 'Amazing service.' },
  { id: 6, name: 'Wasan Z', source: 'Google', rating: 5, date: '1 year ago', comment: 'Great prices - plenty of freight.' },
  { id: 7, name: 'Eugie A', source: 'Google', rating: 5, date: '4 months ago', comment: 'Great experience with my car rental. Great service.' },
  { id: 8, name: 'Armando R', source: 'Google', rating: 5, date: '1 month ago', comment: 'Am Pm Car was great help. I had to extend and he was wonderful in helping me out. Great service! Will use again!' },
  { id: 9, name: 'Larry T', source: 'Google', rating: 4, date: '2 months ago', comment: 'I was happy with my car rental. I will definitely use them again next round of my story was.' },
  { id: 10, name: 'Ronald Lewis S', source: 'Google', rating: 5, date: '5 months ago', comment: 'Very nice vehicles.' },
];

// --- UTILITY COMPONENTS ---

const StarRating: React.FC<{ count: number; size: 'sm' | 'md'; color?: string }> = ({ count, size, color = 'text-yellow-400' }) => {
  const iconSize = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  return (
    <div className="flex">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`${iconSize} fill-current ${i < count ? color : 'text-gray-300'}`}
          strokeWidth={0}
        />
      ))}
    </div>
  );
};

// --- REVIEW ITEM COMPONENT ---

const ReviewItem: React.FC<{ review: MockReview }> = ({ review }) => {
  const isGoogle = review.source === 'Google';
  return (
    <div className="flex items-start py-6 border-b border-gray-200 last:border-b-0">
      <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mr-4" style={{ backgroundColor: isGoogle ? 'white' : COLORS.lightGrey }}>
        {/* Simple Google G icon placeholder */}
        {isGoogle ? (
          <svg viewBox="0 0 24 24" className="w-6 h-6">
            <path fill={COLORS.googleBlue} d="M12 4c2.27 0 3.75 1.05 4.54 1.77l3.19-3.19C17.76 1.45 15.02 0 12 0 7.27 0 3.19 2.66 1.25 6.36l4.28 3.32C6.31 6.84 8.91 4 12 4z"/>
            <path fill={COLORS.googleGreen} d="M23.01 12c0-.7-.06-1.37-.18-2.01H12v3.75h6.39c-.27 1.34-1.09 2.45-2.31 3.25l3.52 2.72c2.02-1.9 3.13-4.66 3.13-7.71z"/>
            <path fill="#FBBC05" d="M1.25 17.64L5.53 14.32c-.1-.31-.17-.64-.17-.98 0-.96.26-1.85.71-2.6L1.25 6.36c-1.12 2.13-1.75 4.63-1.75 7.28 0 2.67.63 5.17 1.75 7.29z"/>
            <path fill="#EA4335" d="M12 24c3.27 0 5.92-1.08 7.89-2.97l-3.52-2.72c-.93.63-2.13.99-3.37.99-3.09 0-5.7-2.16-6.62-5.06L1.25 17.64C3.19 21.34 7.27 24 12 24z"/>
          </svg>
        ) : (
          <User className="w-5 h-5 text-gray-500" />
        )}
      </div>
      <div className="flex-1">
        <p className="font-bold text-lg text-gray-800">{review.name}</p>
        <div className="flex items-center space-x-2 my-1">
          <StarRating count={review.rating} size="sm" />
          <span className="text-sm text-gray-500">{review.date}</span>
        </div>
        <p className="text-gray-600 mt-1">{review.comment}</p>
        {isGoogle && (
          <p className="text-xs text-gray-400 mt-2">
            <span className="font-semibold" style={{ color: COLORS.googleBlue }}>From Google</span>
          </p>
        )}
      </div>
    </div>
  );
};

// --- FOOTER COMPONENT ---
const Footer = () => (
  <footer style={{ backgroundColor: COLORS.primaryRed, color: 'white' }}>
    <div
      className="py-12"
      style={{ backgroundColor: COLORS.secondaryBlue }}
    >
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center justify-between">
        <div className="lg:w-1/2 mb-8 lg:mb-0">
          <h3 className="text-4xl font-extrabold mb-4 uppercase">
            Am PM Car Rentals
          </h3>
          <p className="text-lg mb-6">
            AM PM Car Rentals is the premiere rental company of Los Angeles. We specialize in offering high-quality rentals, including luxury, exotic, and economy cars. Our knowledgeable staff are here to assist you 24 hours a day, 7 days a week.
          </p>
          <button
            className="px-8 py-3 rounded font-semibold transition duration-300 transform hover:scale-[1.05] shadow-lg"
            style={{ backgroundColor: COLORS.primaryRed, color: 'white' }}
            onClick={() => console.log('Watch Video clicked!')}
          >
            Watch Video
          </button>
        </div>
        <div className="lg:w-1/2 flex justify-center lg:justify-end">
          <div
            className="w-full max-w-md h-64 rounded-xl shadow-2xl flex items-center justify-center cursor-pointer"
            style={{
              backgroundImage: `url('https://placehold.co/600x400/0B477A/ffffff?text=Video+Placeholder')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="w-20 h-20 rounded-full bg-white bg-opacity-70 flex items-center justify-center transition-all hover:bg-opacity-90">
              <ArrowRight className="w-10 h-10 ml-1 text-black" strokeWidth={1.5} />
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Bottom Footer: Contact/Address/Hours */}
    <div className="py-10">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        <div>
          <h4 className="text-xl font-bold mb-4 uppercase">Contact Us</h4>
          <ul className="space-y-2">
            <li>
              <a href="tel:3109190798" className="hover:underline">
                <Phone className="w-5 h-5 inline mr-2" /> (310) 919-0798
              </a>
            </li>
            <li>
              <a href="mailto:info@ampmcarrentals.com" className="hover:underline">
                <Mail className="w-5 h-5 inline mr-2" /> info@ampmcarrentals.com
              </a>
            </li>
            <li className="pt-2">
              <button
                className="px-4 py-2 mt-2 border border-white rounded-full text-sm hover:bg-white hover:text-red-700 transition"
                onClick={() => console.log('Get Directions clicked!')}
              >
                Get Directions
              </button>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-xl font-bold mb-4 uppercase">Address</h4>
          <div className="space-y-2">
            <p>
              <MapPin className="w-5 h-5 inline mr-2" /> 230 S. Main St.
              <br />
              Los Angeles, CA 90012
            </p>
            <button
              className="px-4 py-2 mt-2 border border-white rounded-full text-sm hover:bg-white hover:text-red-700 transition"
              onClick={() => console.log('Send a Message clicked!')}
            >
              Send a Message
            </button>
          </div>
        </div>
        <div>
          <h4 className="text-xl font-bold mb-4 uppercase">Business Hours</h4>
          <p className="mb-2">
            <Clock className="w-5 h-5 inline mr-2" /> Mon - Sat: 8:00 AM - 12:00 AM
          </p>
          <p className="mb-4">Sun: 9:00 AM - 9:00 PM</p>
          <p className="text-sm">
            <span className="font-bold">24-Hour Service:</span> With Prior Appointment Only
          </p>
        </div>
      </div>
    </div>
    <div className="text-xs py-4 border-t border-red-800 text-center bg-red-800">
      <p>Privacy Policy | Terms & Conditions | © 2025 AM PM Car Rentals | Photo Gallery | Privacy Policy</p>
    </div>
  </footer>
);

// --- MAIN PAGE COMPONENT ---
const Reviews: React.FC = () => {
  const overallRating = 4.7;
  const googleReviews = 394;
  const yelpReviews = 585;

  return (
    <div className="font-sans min-h-screen bg-white">
      <Header />

      {/* Main Reviews Section */}
      <main className="min-h-[50vh]">
        {/* Banner Section */}
        <div className="py-8 md:py-12 px-4 md:px-8" style={{ backgroundColor: COLORS.primaryRed, color: 'white' }}>
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-extrabold uppercase mb-2">Reviews</h1>
            <p className="text-lg">AM PM CAR RENTALS</p>
          </div>
        </div>

        {/* Rating Summary and Filters */}
        <div className="max-w-3xl mx-auto px-4 md:px-8 py-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b pb-6 mb-8">
            <div className="flex items-center space-x-4 mb-4 sm:mb-0">
              <StarRating count={5} size="md" color="text-yellow-500" />
              <div className="text-3xl font-bold text-gray-800">
                {overallRating} <span className="text-lg font-normal text-gray-500">OVERALL RATING</span>
              </div>
            </div>
            <button
              className="px-6 py-2 rounded font-semibold text-white transition-colors duration-200 shadow-md hover:opacity-90 w-full sm:w-auto"
              style={{ backgroundColor: COLORS.primaryRed }}
              onClick={() => console.log('Write a Review clicked!')}
            >
              Write a Review
            </button>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-wrap gap-3 mb-10">
            <button
              className="px-4 py-2 text-sm rounded-full font-semibold border transition"
              style={{ borderColor: COLORS.secondaryBlue, color: COLORS.secondaryBlue }}
            >
              ALL ({mockReviews.length} Ratings)
            </button>
            <button
              className="px-4 py-2 text-sm rounded-full font-semibold border transition text-gray-600 hover:text-gray-900 hover:border-gray-500"
              style={{ borderColor: COLORS.lightGrey }}
            >
              <span className="font-semibold" style={{ color: COLORS.googleBlue }}>Google</span> ({googleReviews} Ratings)
            </button>
            <button
              className="px-4 py-2 text-sm rounded-full font-semibold border transition text-gray-600 hover:text-gray-900 hover:border-gray-500"
              style={{ borderColor: COLORS.lightGrey }}
            >
              Yelp ({yelpReviews} Ratings)
            </button>
          </div>

          {/* Reviews List */}
          <div>
            <h2 className="text-2xl font-bold mb-6 text-gray-800 uppercase">
              Here&apos;s what our satisfied customers are saying...
            </h2>
            <div className="space-y-2">
              {mockReviews.map(review => (
                <ReviewItem key={review.id} review={review} />
              ))}
            </div>

            <div className="mt-8 text-center">
              <button
                className="px-8 py-3 rounded font-semibold text-white transition duration-300 shadow-md hover:opacity-90"
                style={{ backgroundColor: COLORS.primaryRed }}
                onClick={() => console.log('Load More clicked!')}
              >
                Load More
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Contact Bar and Footer */}
      <ContactBar />
      <Footer />

      {/* Fixed Social/Contact Sidebar (For Desktop) */}
      <div className="hidden lg:block fixed right-0 top-1/2 transform -translate-y-1/2 z-20 space-y-2">
        <a href="#" className="flex items-center justify-center w-12 h-12 bg-gray-700 text-white rounded-l-md hover:bg-gray-800 transition">
          <User className="w-6 h-6" />
        </a>
        <a href="#" className="flex items-center justify-center w-12 h-12 bg-gray-700 text-white rounded-l-md hover:bg-gray-800 transition">
          <Mail className="w-6 h-6" />
        </a>
        <a href="#" className="flex items-center justify-center w-12 h-12 bg-gray-700 text-white rounded-l-md hover:bg-gray-800 transition">
          <Calendar className="w-6 h-6" />
        </a>
        <a href="#" className="flex items-center justify-center w-12 h-12 bg-gray-700 text-white rounded-l-md hover:bg-gray-800 transition">
          <MapPin className="w-6 h-6" />
        </a>
      </div>
    </div>
  );
};

export default Reviews;
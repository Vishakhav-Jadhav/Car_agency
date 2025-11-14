// /app/page.tsx

import React from 'react';
import Header from '../components/Header';
import { HeroSection } from '../components/HeroSection';
import { ContactBar } from '../components/ContactBar';
import { Menu, Star, CheckCircle, Car, Truck, ChevronRight, PlayCircle, Phone, Mail, MapPin } from 'lucide-react';

// --- Configuration and Mock Data ---

// Define the primary brand colors based on the screenshot (Deep Red and Navy/Dark Blue)
const BRAND_RED = 'bg-red-800';
const BRAND_RED_HOVER = 'hover:bg-red-700';
const BRAND_NAVY = 'bg-blue-900';
const BRAND_NAVY_HOVER = 'hover:bg-blue-800';
const BRAND_DARK = 'bg-gray-900';

const features = [
  { text: "Always on time", icon: CheckCircle },
  { text: "Free shuttle service", icon: CheckCircle },
  { text: "Best value guaranteed", icon: CheckCircle },
  { text: "24/7 dedicated support", icon: CheckCircle },
  { text: "Clean and well maintained cars", icon: CheckCircle },
  { text: "No hidden charges", icon: CheckCircle },
];

const serviceCards = [
  { title: "HATCHBACKS", description: "Perfect for city driving and small trips.", icon: Car },
  { title: "SEDANS", description: "Comfortable and stylish, ideal for business travel.", icon: Car },
  { title: "SUVs & VANS", description: "Spacious vehicles for families and groups.", icon: Truck },
  { title: "LUXURY CARS", description: "Arrive in style with our premium selection.", icon: Car },
];

const footerLinks = [
  { title: 'QUICK LINKS', links: ['Home', 'About Us', 'Contact Us', 'Terms & Conditions', 'Privacy Policy'] },
  { title: 'CAR RENTAL SERVICES', links: ['LAX Airport Car Rental', 'San Diego Car Rental', 'Luxury Car Rental', 'Economy Car Rental', 'Van Rental'] },
];

// --- Components ---

// Section 1: Top Bar (Visible below the hero, but styled as a secondary header)


// Section 2: About Us
const AboutSection: React.FC = () => (
  <section className="py-8 sm:py-12 lg:py-16 bg-white">
    <div className="container mx-auto px-4 sm:px-6">
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 text-center mb-6 sm:mb-8 lg:mb-10 px-2">
        CAR RENTAL AGENCY SERVICES FOR LAX AIRPORT
      </h2>
      <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 text-gray-600 text-base sm:text-lg leading-relaxed">
        <div className="space-y-4">
          <p>
            AM PM Car Rentals offers a wide range of luxury, economy, and specialty vehicles for rent at LAX. We are dedicated to providing the highest quality vehicles and exceptional customer service to make your rental experience smooth and hassle-free. Our fleet includes everything from fuel-efficient compacts to spacious SUVs and premium luxury sedans.
          </p>
          <p>
            Whether you&apos;re visiting for business or pleasure, our team is committed to finding the perfect car for your needs. We pride ourselves on transparent pricing and no hidden fees. Book your car today and start your journey with confidence.
          </p>
        </div>
        <div className="space-y-4">
          <p>
            Our convenient location near LAX ensures a quick and easy pickup and drop-off process. We offer complimentary shuttle service to and from the airport terminal, ensuring you save time and start enjoying Los Angeles immediately. All our vehicles are meticulously maintained and cleaned to the highest standards.
          </p>
          <p>
            With 24/7 dedicated support, you can travel with peace of mind knowing that assistance is just a call away. Choose AM PM Car Rentals for reliable, affordable, and quality car rental service in Los Angeles.
          </p>
        </div>
      </div>
    </div>
  </section>
);

// Section 3: Features and Services
const FeaturesAndServicesSection: React.FC = () => (
  <section className="py-8 sm:py-12 lg:py-16 bg-gray-50">
    <div className="container mx-auto px-4 sm:px-6">
      <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
        {/* Left Column: Why Choose Us (Features) */}
        <div className="lg:col-span-1">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 text-center lg:text-left">
            WHY CHOOSE AM PM CAR RENTALS?
          </h3>
          <ul className="space-y-3 sm:space-y-4">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center space-x-3">
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-700 flex-shrink-0" />
                <span className="text-gray-700 font-medium text-sm sm:text-base">{feature.text}</span>
              </li>
            ))}
          </ul>
        </div>
        
        {/* Right Column: Services (Car Types) */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
          {serviceCards.map((card, index) => (
            <div key={index} className="p-4 sm:p-6 bg-white border border-gray-200 rounded-xl shadow-lg transform transition duration-300 hover:shadow-xl">
              <card.icon className="w-8 h-8 sm:w-10 sm:h-10 text-red-700 mb-3" />
              <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{card.title}</h4>
              <p className="text-gray-600 mb-4 text-sm sm:text-base">{card.description}</p>
              <button className={`flex items-center text-red-700 font-semibold transition ${BRAND_RED_HOVER} group text-sm sm:text-base`}>
                READ MORE
                <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// Section 4: Discount Banners
const DiscountBanners: React.FC = () => (
  <section className="py-8 sm:py-12 lg:py-16">
    <div className="container mx-auto px-4 sm:px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Left Banner: AAA */}
        <div className={`p-6 sm:p-8 rounded-xl text-white flex flex-col justify-center items-center text-center ${BRAND_RED}`}>
          <p className="text-lg sm:text-2xl font-light mb-2">SAVE UP TO</p>
          <h4 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4">
            10% AAA DISCOUNT
          </h4>
          <div className="flex items-center text-lg sm:text-xl lg:text-2xl font-bold">
            <Phone className="w-5 h-5 sm:w-6 sm:h-6 mr-2" />
            (310) 519-0796
          </div>
        </div>
        
        {/* Right Banner: Military */}
        <div className={`p-6 sm:p-8 rounded-xl text-white flex flex-col justify-center items-center text-center ${BRAND_NAVY}`}>
          <p className="text-lg sm:text-2xl font-light mb-2">GET UP TO</p>
          <h4 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold mb-4 leading-tight">
            10% ACTIVE MILITARY DISCOUNT
          </h4>
          <div className="flex items-center text-lg sm:text-xl lg:text-2xl font-bold">
            <Phone className="w-5 h-5 sm:w-6 sm:h-6 mr-2" />
            (310) 519-0796
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Section 5: Testimonials/Reviews
const TestimonialsSection: React.FC = () => (
  <section 
    className="py-12 sm:py-16 lg:py-24 relative overflow-hidden bg-cover bg-center bg-no-repeat"
    style={{ 
      backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(https://img.freepik.com/free-photo/black-luxury-sport-car-driving-accross-forest_114579-4039.jpg)`,
    }}
  >
    <div className="container mx-auto px-4 sm:px-6 relative z-10 text-white">
      <div className="max-w-4xl mx-auto text-center lg:text-left">
        <h3 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-extrabold mb-6 sm:mb-8">
          HERE&apos;S WHAT OUR SATISFIED CUSTOMERS ARE SAYING...
        </h3>
        <blockquote className="italic text-lg sm:text-xl lg:text-2xl mb-4 sm:mb-6 leading-relaxed">
          &quot;Absolutely the best car rental experience I&apos;ve ever had. The service was impeccable, the car was pristine, and the drop-off process at LAX was incredibly smooth. Highly recommend AM PM Car Rentals!&quot;
        </blockquote>
        <div className="flex flex-col sm:flex-row items-center text-base sm:text-lg font-semibold gap-2 sm:gap-0">
          <span className="mr-0 sm:mr-4">— Jane D. from Yelp</span>
          <a href="#" className="underline hover:text-red-300 transition">Read More Reviews</a>
        </div>
      </div>
    </div>
  </section>
);

// Section 6: Video CTA and Join Us
const VideoCTASection: React.FC = () => (
  <section className="py-8 sm:py-12 lg:py-16 bg-gray-800">
    <div className="container mx-auto px-4 sm:px-6">
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        {/* Left: Text and CTA */}
        <div className="text-white order-2 lg:order-1">
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">AM PM CAR RENTALS</h2>
          <p className="mb-6 text-gray-300 text-base sm:text-lg">
            Discover the difference a dedicated, family-owned business makes. We prioritize your travel needs with personalized service and a commitment to excellence. Join our family of satisfied travelers today.
          </p>
          <button className={`px-4 sm:px-6 py-2 sm:py-3 text-base sm:text-lg font-bold text-white uppercase rounded-lg transition ${BRAND_RED} ${BRAND_RED_HOVER} shadow-xl`}>
            JOIN US NOW
          </button>
        </div>
        
        {/* Right: Video Placeholder */}
        <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-2xl order-1 lg:order-2">
          <img
            src="https://placehold.co/600x400/1e1e1e/ffffff?text=Video+Thumbnail"
            alt="Video Preview"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 cursor-pointer hover:bg-opacity-10 transition">
            <PlayCircle className="w-12 h-12 sm:w-16 sm:h-16 text-white opacity-90" />
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Section 7: Footer
const MainFooter: React.FC = () => (
  <footer className={`text-white pt-8 sm:pt-12 pb-6 ${BRAND_RED}`}>
    <div className="container mx-auto px-4 sm:px-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8 sm:mb-10">
        
        {/* Col 1: Logo/Address */}
        <div className="sm:col-span-2 lg:col-span-1">
          <img
            src="https://placehold.co/150x40/ffffff/d6222b?text=AMPM+LOGO"
            alt="AM PM Car Rentals Logo"
            className="h-8 sm:h-10 mb-4"
          />
          <p className="text-sm text-red-200 leading-relaxed">
            AM PM Car Rentals, providing seamless car rental solutions at major California hubs since 2005.
          </p>
        </div>
        
        {/* Col 2 & 3: Links */}
        {footerLinks.map((col, index) => (
          <div key={index}>
            <h5 className="text-base sm:text-lg font-bold mb-4 uppercase">{col.title}</h5>
            <ul className="space-y-2">
              {col.links.map((link, i) => (
                <li key={i}>
                  <a href="#" className="text-red-200 text-sm hover:text-white transition">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Col 4: Contact */}
        <div className="sm:col-span-2 lg:col-span-1">
          <h5 className="text-base sm:text-lg font-bold mb-4 uppercase">CONTACT INFO</h5>
          <ul className="space-y-3">
            <li className="flex items-start text-sm text-red-200">
              <MapPin className="w-4 h-4 mr-3 mt-1 flex-shrink-0" />
              <span>9000 S Sepulveda Blvd, Los Angeles, CA 90045</span>
            </li>
            <li className="flex items-start text-sm text-red-200">
              <Phone className="w-4 h-4 mr-3 mt-1 flex-shrink-0" />
              <span>(310) 519-0796</span>
            </li>
            <li className="flex items-start text-sm text-red-200">
              <Mail className="w-4 h-4 mr-3 mt-1 flex-shrink-0" />
              <span>reservations@ampmcar.com</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
    
    {/* Bottom Bar: Copyright */}
    <div className={`border-t border-red-700 mt-6 pt-4 ${BRAND_DARK}`}>
      <div className="container mx-auto px-4 sm:px-6 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-400">
        <p className="mb-2 sm:mb-0 text-center sm:text-left">
          Copyright &copy; {new Date().getFullYear()} AM PM Car Rentals. All Rights Reserved.
        </p>
        <div className="space-x-2 sm:space-x-4 flex justify-center">
          <a href="#" className="hover:text-white transition">Sitemap</a>
          <span className="hidden sm:inline">|</span>
          <a href="#" className="hover:text-white transition">Disclaimer</a>
        </div>
      </div>
    </div>
  </footer>
);

// Main Application Component
const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-black font-sans">
      {/* 1. Sticky Header */}
      <Header />
      
      {/* 2. Main Content */}
      <main>
        {/* The Hero section with background image, text, and form */}
        <HeroSection />
        
        {/* Additional sections below Hero */}
        
        
        <AboutSection />
        <FeaturesAndServicesSection />
        <DiscountBanners />
        <TestimonialsSection />
        <VideoCTASection />
      </main>
      
      {/* 3. Floating Contact Bar */}
      <ContactBar />

      {/* 4. Accessibility Icon - typically a fixed, small element */}
      <div className="fixed left-2 sm:left-4 bottom-4 sm:bottom-4 z-50 bg-blue-600 text-white p-2 rounded-full cursor-pointer shadow-lg">
          {/* Accessibility Icon */}
          <span title="Accessibility Options" className="text-lg sm:text-xl">♿</span> 
      </div>
      
      {/* 5. Main Footer */}
      <MainFooter />
    </div>
  );
};

export default LandingPage;
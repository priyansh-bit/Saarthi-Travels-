import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';
import { Link } from 'react-router';

export default function Footer() {
  return (
    <footer className="bg-darker pt-20 pb-10 border-t-4 border-brand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand & About */}
          <div className="space-y-6">
            <span className="text-3xl font-serif font-bold tracking-tight text-white">
              SAARTHI <span className="text-brand">TRAVELS</span>
            </span>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Providing reliable, ultra-premium transportation and tourist car rental services. Your comfort and safety are our top priorities for every journey.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-brand hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-brand hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-brand hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-serif font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Our Fleet', 'Testimonials', 'Gallery', 'Contact Us'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-brand transition-colors text-sm flex items-center gap-2">
                    <span className="w-1 h-1 bg-brand rounded-full"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-serif font-semibold text-lg mb-6">Our Services</h4>
            <ul className="space-y-3">
              {['Tourist Car Rental', 'Outstation Travel', 'Airport Transfers', 'Family Tours', 'Corporate Travel', 'Wedding Transportation'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-brand transition-colors text-sm flex items-center gap-2">
                    <span className="w-1 h-1 bg-brand rounded-full"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white font-serif font-semibold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-sm bg-white/5 flex items-center justify-center text-brand flex-shrink-0">
                  <MapPin size={20} />
                </div>
                <span className="text-gray-400 text-sm mt-1">123 Luxury Avenue, Premium Business Park, City Center, 400001</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-sm bg-white/5 flex items-center justify-center text-brand flex-shrink-0">
                  <Phone size={20} />
                </div>
                <span className="text-gray-400 text-sm">+91 95301 77831</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-sm bg-white/5 flex items-center justify-center text-brand flex-shrink-0">
                  <Mail size={20} />
                </div>
                <span className="text-gray-400 text-sm">bookings@saarthitravels.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Saarthi Travels. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <Link to="/admin" className="hover:text-brand text-brand-light transition-colors ml-4 border-l border-white/10 pl-4">Admin Panel</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { motion } from 'motion/react';
import React from 'react';
import BookingForm from '../shared/BookingForm';

export default function Hero() {
  return (
    <div className="relative min-h-[90vh] flex items-center pt-20 pb-16 overflow-hidden bg-darker">
      {/* Background Graphic/Overlay */}
      <div className="absolute inset-0 z-0 select-none">
        <div className="absolute inset-0 bg-gradient-to-r from-darker via-darker/90 to-darker/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2966&auto=format&fit=crop" 
          alt="Luxury Car Background" 
          className="w-full h-full object-cover object-center opacity-40 mix-blend-luminosity"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Text Content */}
        <div className="lg:col-span-7 pt-12 lg:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-4 py-1.5 border border-brand/40 bg-brand/10 text-brand-light uppercase tracking-widest text-xs font-semibold mb-6 rounded-sm">
              Saarthi Travels Exclusive
            </div>
            <h1 className="text-5xl lg:text-7xl font-serif font-bold text-white leading-tight mb-6">
              Premium Cars For <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-light via-orange-400 to-yellow-500 animate-text-gradient font-serif italic">Comfortable Journeys</span>
            </h1>
            <p className="text-lg text-gray-300 max-w-xl mb-10 leading-relaxed font-light">
              Reliable Tourist Car Rentals & Travel Services Across Cities. Experience the ultimate luxury and safety with our verified drivers.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a href="#fleet" className="bg-brand hover:bg-brand-dark text-white px-8 py-4 rounded-sm font-medium tracking-wide transition-all shadow-lg shadow-brand/20">
                Explore Cars
              </a>
              <a href="#contact" className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-4 rounded-sm font-medium tracking-wide transition-all backdrop-blur-sm">
                Contact Us
              </a>
            </div>
          </motion.div>
        </div>

        {/* Inquiry Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 w-full relative z-10"
        >
          <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-sm shadow-2xl">
            <h3 className="text-2xl font-serif font-semibold text-white mb-6">Book Your Journey</h3>
            
            <BookingForm theme="dark" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

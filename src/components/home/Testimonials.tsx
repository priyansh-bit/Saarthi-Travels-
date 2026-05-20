import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Rajesh Sharma',
    role: 'Corporate Executive',
    text: 'Saarthi Travels provided an exceptional experience for our corporate retreat. The drivers were highly professional, and the cars were pristine. Truly a premium service.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces'
  },
  {
    id: 2,
    name: 'Anita Desai',
    role: 'Frequent Traveler',
    text: 'Safe, reliable, and incredibly comfortable. We used their SUV for a 4-day outstation family trip, and it was the smoothest journey we have ever had. Highly recommended!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces'
  },
  {
    id: 3,
    name: 'Vikram Mehta',
    role: 'Event Organizer',
    text: 'We booked multiple vehicles for a VIP wedding event. The coordination was flawless, and the luxury cars added the perfect touch of elegance. Outstanding pricing as well.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces'
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Abstract Background Element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand/5 -skew-x-12 transform origin-top-right"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand font-semibold tracking-wider uppercase text-sm mb-3">Client Reviews</h2>
          <h3 className="text-4xl font-serif font-bold text-dark mb-6">What Our Travelers Say</h3>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="relative bg-white/80 backdrop-blur-xl border border-white p-8 md:p-14 shadow-2xl rounded-sm">
            <Quote className="absolute top-8 left-8 text-brand/20 w-20 h-20 -z-10" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="text-center"
              >
                <div className="flex justify-center mb-6">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500 mx-0.5" />
                  ))}
                </div>
                
                <p className="text-xl md:text-2xl text-gray-700 font-serif italic mb-10 leading-relaxed">
                  "{testimonials[currentIndex].text}"
                </p>
                
                <div className="flex flex-col items-center">
                  <img 
                    src={testimonials[currentIndex].image} 
                    alt={testimonials[currentIndex].name} 
                    className="w-16 h-16 rounded-full object-cover mb-4 border-2 border-brand p-1"
                    referrerPolicy="no-referrer"
                  />
                  <h4 className="font-bold text-dark text-lg">{testimonials[currentIndex].name}</h4>
                  <p className="text-gray-500 text-sm">{testimonials[currentIndex].role}</p>
                </div>
              </motion.div>
            </AnimatePresence>
            
            <div className="flex justify-center gap-4 mt-10">
              <button onClick={prev} className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-brand hover:text-white hover:border-brand transition-colors">
                <ChevronLeft size={24} />
              </button>
              <button onClick={next} className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-brand hover:text-white hover:border-brand transition-colors">
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

import { Link } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { Users, Briefcase, Car, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import BookingForm from '../shared/BookingForm';

export default function CarCategories() {
  const [cars, setCars] = useState<any[]>([]);

  useEffect(() => {
    try {
      const q = query(collection(db, 'cars'), orderBy('createdAt', 'desc'));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setCars(data);
      });
      return unsubscribe;
    } catch (e) {
      console.error(e);
    }
  }, []);

  return (
    <section id="fleet" className="py-24 bg-gray-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand font-semibold tracking-wider uppercase text-sm mb-3">Our Premium Fleet</h2>
          <h3 className="text-4xl font-serif font-bold text-dark mb-6">Choose Your Comfort</h3>
          <p className="text-gray-600 text-lg">
            We maintain a diverse fleet of well-maintained vehicles to cater to all your travel needs, from economical city rides to luxurious outstation tours.
          </p>
        </div>

        {cars.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            Fetching standard fleet details...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {cars.map((car, index) => (
              <motion.div
                key={car.id}
                layoutId={`card-${car.id}`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 group border border-gray-100 flex flex-col cursor-pointer"
              >
                <Link to={`/car/${car.id}`} className="flex flex-col flex-grow">
                  <div className="relative h-48 bg-white p-4 flex items-center justify-center overflow-hidden">
                    {car.imageUrl ? (
                      <motion.img 
                        layoutId={`image-${car.id}`}
                        src={car.imageUrl} 
                        alt={car.name} 
                        loading="lazy"
                        className="w-full object-contain mix-blend-multiply contrast-[1.2] brightness-[1.1] transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-400">
                        <Car size={40} />
                      </div>
                    )}
                    <div className="absolute top-4 left-4 bg-dark text-white text-xs font-bold px-3 py-1 uppercase tracking-wider rounded-md">
                      {car.category}
                    </div>
                  </div>
                  
                  <div className="p-6 flex flex-col flex-grow border-t border-gray-50">
                    <h4 className="text-xl font-serif font-bold text-dark mb-2">{car.name}</h4>
                    <div className="flex items-center gap-4 text-gray-500 text-sm mb-4">
                      <span className="flex items-center gap-1"><Users size={16} className="text-brand" /> {car.capacity} Seats</span>
                      <span className="flex items-center gap-1"><Briefcase size={16} className="text-brand" /> 2 Bags</span>
                    </div>
                    <p className="text-gray-600 text-sm mb-6 flex-grow">{car.description}</p>
                    
                    <div className="flex items-center justify-end mt-auto pt-4">
                      <span className="bg-brand text-white px-6 py-2.5 rounded-full font-medium text-sm text-center w-full shadow-md group-hover:bg-brand-dark transition-colors">
                        Select
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}


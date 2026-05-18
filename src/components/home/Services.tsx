import { motion } from 'motion/react';
import { Navigation, Plane, Briefcase, Map as MapIcon, Users, Car } from 'lucide-react';

const services = [
  { icon: Navigation, title: 'Tourist Car Rental', desc: 'Explore the city with our premium tourist car rental services equipped with knowledgeable drivers.' },
  { icon: MapIcon, title: 'Outstation Travel', desc: 'Comfortable and reliable outstation trips for your weekend getaways or intercity travel needs.' },
  { icon: Plane, title: 'Airport Transfers', desc: 'Punctual airport pickup and drop services ensuring you never miss a flight.' },
  { icon: Users, title: 'Family Tours', desc: 'Safe and spacious vehicles perfectly suited for memorable family vacations.' },
  { icon: Briefcase, title: 'Corporate Travel', desc: 'Professional transportation solutions tailored for executives and corporate events.' },
  { icon: Car, title: 'Wedding Transportation', desc: 'Luxury vehicles to add elegance and class to your special day.' },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-brand text-sm font-semibold tracking-wider uppercase mb-3">Our Services</h2>
            <h3 className="text-4xl font-serif font-bold mb-6">Comprehensive Travel Solutions</h3>
            <p className="text-gray-400 text-lg">
              Whether you need a quick airport transfer or an extended outstation tour, we provide tailored services to meet your exact requirements.
            </p>
          </div>
          <a href="#contact" className="inline-flex items-center justify-center bg-white text-dark hover:bg-brand hover:text-white px-8 py-3 rounded-sm font-medium transition-colors whitespace-nowrap lg:mb-2">
            Request Service
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/5 border border-white/10 p-8 hover:bg-white/10 transition-colors duration-300 rounded-sm group cursor-default"
              >
                <Icon size={32} className="text-brand mb-6 group-hover:scale-110 transition-transform duration-300" />
                <h4 className="text-xl font-serif font-bold mb-3">{service.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{service.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

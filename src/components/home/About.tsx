import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import imgBranded from '../../assets/images/saarthi_branded_car_1779036744792.png';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 w-full aspect-[4/5] object-contain overflow-hidden rounded-sm bg-gray-50 flex items-center justify-center p-4">
              <img 
                src={imgBranded} 
                alt="Saarthi Branded Car" 
                className="w-full h-full object-contain mix-blend-multiply drop-shadow-xl"
              />
            </div>
            
            {/* Floating Experience Box */}
            <div className="absolute -bottom-8 -right-8 bg-brand text-white p-8 lg:p-10 z-20 shadow-xl hidden md:block">
              <div className="text-5xl font-serif font-bold mb-2">15+</div>
              <div className="text-sm font-medium tracking-widest uppercase">Years of<br/>Excellence</div>
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-brand font-semibold tracking-wider uppercase text-sm mb-3">About Saarthi Travels</h2>
            <h3 className="text-4xl lg:text-5xl font-serif font-bold text-dark mb-6 leading-tight">
              Redefining Luxury Transport & Travel
            </h3>
            
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed mb-10 font-light">
              <p>
                SAARTHI TRAVELS provides reliable tourist transportation and premium rental services. We believe that the journey should be just as remarkable as the destination.
              </p>
              <p>
                With a customer-first approach, we offer highly comfortable travel experiences guided by our experienced, professional drivers. Whether you are planning an outstation family vacation or require seamless corporate transit, we deliver excellence at every mile.
              </p>
            </div>

            <ul className="space-y-4 mb-10">
              {[
                'Impeccably maintained luxury fleet',
                'Highly trained & courteous chauffeurs',
                'Tailored outstation & family tour solutions',
                'Uncompromising commitment to safety'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-dark font-medium">
                  <div className="w-2 h-2 bg-brand rounded-full"></div>
                  {item}
                </li>
              ))}
            </ul>

            <a href="#contact" className="inline-flex items-center gap-2 text-brand font-semibold hover:text-brand-dark transition-colors border-b-2 border-brand pb-1">
              Read Our Full Story <ArrowRight size={20} />
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

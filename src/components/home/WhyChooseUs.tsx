import { ShieldCheck, Clock, Map, Headphones, ThumbsUp, Heart } from 'lucide-react';
import { motion } from 'motion/react';

const features = [
  { icon: ShieldCheck, title: 'Verified Drivers', desc: 'Professional, background-checked drivers with years of experience.' },
  { icon: Heart, title: 'Comfortable Vehicles', desc: 'Top-tier maintenance ensuring a smooth and luxurious ride.' },
  { icon: ThumbsUp, title: 'Affordable Pricing', desc: 'Transparent billing with no hidden charges or last-minute surprises.' },
  { icon: Headphones, title: '24/7 Customer Support', desc: 'Round-the-clock assistance for all your travel queries and bookings.' },
  { icon: Clock, title: 'On-Time Pickup', desc: 'Punctuality is our promise. We value your time above all else.' },
  { icon: Map, title: 'Safe Family Travel', desc: 'Dedicated focus on the safety and comfort of your loved ones.' },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand font-semibold tracking-wider uppercase text-sm mb-3">Why Saarthi Travels</h2>
          <h3 className="text-4xl font-serif font-bold text-dark mb-6">The Premium Standard</h3>
          <p className="text-gray-600 text-lg">
            We don't just rent cars; we deliver experiences. Here is why thousands of travelers choose us for their journeys.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center p-8 border border-gray-100 rounded-sm hover:border-brand/30 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-16 h-16 rounded-full bg-brand/5 flex items-center justify-center text-brand mb-6 group-hover:bg-brand group-hover:text-white transition-colors duration-300">
                  <Icon size={28} />
                </div>
                <h4 className="text-xl font-serif font-bold text-dark mb-3">{feature.title}</h4>
                <p className="text-gray-600 leading-relaxed text-sm">{feature.desc}</p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

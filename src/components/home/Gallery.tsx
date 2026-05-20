import { motion } from 'motion/react';
import imgSuv from '../../assets/images/premium_suv_1779027654082.png';
import imgSedan from '../../assets/images/premium_sedan_1779027672014.png';
import imgMini from '../../assets/images/premium_mini_1779027692460.png';
import imgLuxury from '../../assets/images/premium_luxury_1779027711835.png';

const images = [
  { src: imgSuv, alt: 'Premium SUV', size: 'large' },
  { src: imgSedan, alt: 'Luxury Sedan', size: 'medium' },
  { src: imgMini, alt: 'Compact Mini', size: 'medium' },
  { src: imgLuxury, alt: 'VIP Luxury', size: 'large' },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand font-semibold tracking-wider uppercase text-sm mb-3">Our Gallery</h2>
          <h3 className="text-4xl font-serif font-bold text-dark mb-6">A Glimpse of Our Fleet</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative overflow-hidden rounded-sm group bg-gray-50 flex items-center justify-center p-8 aspect-video"
            >
              <img 
                src={image.src} 
                alt={image.alt} 
                loading="lazy"
                className="w-full h-full object-contain mix-blend-multiply contrast-[1.2] brightness-[1.1] group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="text-white font-serif text-xl tracking-wider translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{image.alt}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

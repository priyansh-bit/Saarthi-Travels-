import { Phone, MapPin, Mail, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function ContactCTA() {
  return (
    <section id="contact" className="py-24 bg-dark relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1549317661-bd32c8ce0be2?q=80&w=2070&auto=format&fit=crop" 
          alt="Contact Background" 
          className="w-full h-full object-cover opacity-10"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Ready For Your Next Journey?</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Get in touch with us today to book your premium ride. Our team is ready to assist you in planning the perfect travel experience.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          
          {/* Contact Details & Buttons */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="tel:+919530177831" className="flex items-center justify-center gap-2 bg-brand hover:bg-brand-dark text-white px-8 py-4 rounded-sm font-medium tracking-wide transition-colors flex-1">
                <Phone size={20} /> Call Now
              </a>
              <a href="https://wa.me/919530177831" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 rounded-sm font-medium tracking-wide transition-colors flex-1">
                <MessageCircle size={20} /> WhatsApp
              </a>
            </div>

            <div className="space-y-6 pt-6 border-t border-white/10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-brand flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-white font-serif font-semibold mb-1">Office</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">Soor Sagar Hospital Road,<br/>Gangapur City, Rajasthan</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-brand flex-shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-white font-serif font-semibold mb-1">Email Us</h4>
                  <p className="text-gray-400 text-sm">bookings@saarthitravels.com</p>
                  <p className="text-gray-400 text-sm">support@saarthitravels.com</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Quick Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 text-white rounded-sm">
              <h3 className="text-2xl font-serif font-semibold mb-6">Quick Message</h3>
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Message sent!'); }}>
                <div>
                  <input type="text" placeholder="Your Name" required className="w-full bg-dark/50 border border-white/10 rounded-sm px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-brand transition-colors text-sm" />
                </div>
                <div>
                  <input type="tel" placeholder="Phone Number" required className="w-full bg-dark/50 border border-white/10 rounded-sm px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-brand transition-colors text-sm" />
                </div>
                <div>
                  <textarea placeholder="Your Message or Itinerary" rows={4} required className="w-full bg-dark/50 border border-white/10 rounded-sm px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-brand transition-colors text-sm resize-none"></textarea>
                </div>
                <button type="submit" className="w-full bg-white text-dark hover:bg-gray-100 font-medium py-4 rounded-sm transition-colors">
                  Send Message
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/home/Hero';
import CarCategories from '../components/home/CarCategories';
import WhyChooseUs from '../components/home/WhyChooseUs';
import About from '../components/home/About';
import Testimonials from '../components/home/Testimonials';
import Services from '../components/home/Services';
import Gallery from '../components/home/Gallery';
import ContactCTA from '../components/home/ContactCTA';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <CarCategories />
        <About />
        <Services />
        <WhyChooseUs />
        <Testimonials />
        <Gallery />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}

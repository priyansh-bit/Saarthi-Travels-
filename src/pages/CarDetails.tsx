import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { doc, getDoc } from 'firebase/firestore';
import { Users, Briefcase, ChevronLeft, Share2, Check } from 'lucide-react';
import { db } from '../lib/firebase';
import BookingForm from '../components/shared/BookingForm';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

export default function CarDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [car, setCar] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchCarDetails = async () => {
      try {
        if (!id) return;
        const docRef = doc(db, 'cars', id);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          setCar({ id: docSnap.id, ...docSnap.data() });
        } else {
          console.error("No such car!");
        }
      } catch (error) {
        console.error("Error fetching car details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCarDetails();
  }, [id]);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: car?.name || 'Saarthi Travels Car',
          text: `Check out this ${car?.name || 'car'} from Saarthi Travels!`,
          url: url,
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error('Failed to copy text: ', err);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-grow flex items-center justify-center pt-20">
          <div className="animate-pulse flex flex-col items-center">
            <div className="w-12 h-12 border-4 border-brand border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-500">Loading car details...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!car) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-grow flex items-center justify-center pt-20">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Car not found</h2>
            <button
              onClick={() => navigate('/')}
              className="px-6 py-2 bg-brand text-white rounded-sm hover:bg-brand-dark transition-colors"
            >
              Return Home
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      
      <main className="flex-grow pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <button
            onClick={() => navigate('/')}
            className="flex items-center text-gray-500 hover:text-brand mb-8 transition-colors group"
          >
            <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span>Back to Fleet</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            
            {/* Image Section */}
            <div className="bg-gray-50 rounded-2xl p-8 flex items-center justify-center relative overflow-hidden h-64 sm:h-96 lg:h-auto">
              <div className="absolute top-6 left-6 bg-dark text-white text-sm font-bold px-4 py-1.5 uppercase tracking-wider rounded-md z-10">
                {car.category}
              </div>
              {car.imageUrl ? (
                <img 
                  src={car.imageUrl} 
                  alt={car.name} 
                  loading="lazy"
                  className="w-full object-contain mix-blend-multiply contrast-[1.2] brightness-[1.1] scale-110 drop-shadow-2xl relative z-0"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="text-gray-300 flex flex-col items-center">
                  <span className="text-6xl mb-4">🚗</span>
                  <p>Image not available</p>
                </div>
              )}
            </div>

            {/* Details Section */}
            <div className="flex flex-col justify-center">
              <div className="mb-6">
                <div className="flex items-center justify-between gap-4 mb-2">
                  <h1 className="text-5xl sm:text-7xl font-serif font-black text-dark tracking-tight leading-none uppercase">
                    {car.name}
                  </h1>
                  <button
                    onClick={handleShare}
                    className="p-3.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors flex-shrink-0 relative group shadow-sm"
                    aria-label="Share car details"
                    title="Share"
                  >
                    {copied ? <Check size={24} className="text-green-600" /> : <Share2 size={24} />}
                    {copied && (
                      <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs py-1.5 px-3 rounded shadow-lg whitespace-nowrap z-50">
                        Link copied!
                      </span>
                    )}
                  </button>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-2xl sm:text-3xl font-bold text-brand uppercase tracking-[0.2em]">
                    {car.category}
                  </span>
                  <div className="h-px bg-gray-200 flex-grow"></div>
                </div>
              </div>
              
              <div className="flex items-center gap-8 mb-12 py-6 border-y border-gray-100">
                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-1">Capacity</span>
                  <div className="flex items-center gap-2 text-2xl font-bold text-dark">
                    <Users size={24} className="text-brand" /> 
                    <span>{car.capacity} Seats</span>
                  </div>
                </div>
                <div className="w-px h-12 bg-gray-100"></div>
                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-1">Luggage</span>
                  <div className="flex items-center gap-2 text-2xl font-bold text-dark">
                    <Briefcase size={24} className="text-brand" /> 
                    <span>2 Large Bags</span>
                  </div>
                </div>
              </div>

              {/* Added Prominent Sections */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div className="bg-dark text-white p-8 rounded-2xl shadow-xl">
                  <p className="text-xs uppercase tracking-[0.3em] font-black text-brand mb-4">Direct Contact</p>
                  <p className="text-3xl sm:text-4xl font-black mb-2">+91 95301 77831</p>
                  <p className="text-gray-400 text-sm italic">Call now for instant booking & special offers</p>
                </div>
                <div className="bg-gray-100 p-8 rounded-2xl">
                  <p className="text-xs uppercase tracking-[0.3em] font-black text-gray-500 mb-4">Primary Routes</p>
                  <div className="space-y-1">
                    <p className="text-2xl font-bold text-dark">LOCAL & OUTSTATION</p>
                    <p className="text-gray-600 font-medium">Anywhere in India</p>
                  </div>
                </div>
              </div>

              <div className="mb-12">
                <h3 className="text-xl font-bold text-dark mb-4 border-l-4 border-brand pl-4">Vehicle Description</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {car.description || `Experience ultimate comfort and reliability with our premium ${car.name}. Perfect for both city tours and long outstation journeys, maintaining the highest standards of safety and hygiene.`}
                </p>
              </div>

              <div className="mb-10 bg-gray-50 p-8 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-[0.2em] font-black mb-1">Starting Price</p>
                  <p className="text-5xl font-black text-dark">
                    {car.startingPrice ? `₹${car.startingPrice}` : 'POA'} 
                    {car.startingPrice && <span className="text-lg font-bold text-gray-400">/Km</span>}
                  </p>
                </div>
                {!showBookingForm ? (
                  <button
                    onClick={() => setShowBookingForm(true)}
                    className="w-full sm:w-auto bg-brand hover:bg-[#d62828] text-white px-12 py-5 rounded-sm font-black text-xl shadow-2xl hover:shadow-brand/20 transition-all hover:-translate-y-1"
                  >
                    BOOK THIS CAR
                  </button>
                ) : (
                  <button
                    onClick={() => setShowBookingForm(false)}
                    className="text-gray-500 font-bold hover:text-brand transition-colors"
                  >
                    Close Form
                  </button>
                )}
              </div>

              {showBookingForm && (
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-xl relative animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <button 
                    onClick={() => setShowBookingForm(false)}
                    className="absolute top-4 right-4 text-gray-400 hover:text-dark transition-colors"
                  >
                    <ChevronLeft size={20} className="rotate-180" />
                  </button>
                  <h4 className="text-xl font-bold text-dark mb-6">Complete Your Booking</h4>
                  <BookingForm 
                    theme="light" 
                    fixedCarName={car.name} 
                    onSuccess={() => setShowBookingForm(false)}
                  />
                </div>
              )}
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

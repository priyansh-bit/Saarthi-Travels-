import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { db } from '../../lib/firebase';
import { collection, doc, setDoc, serverTimestamp } from 'firebase/firestore';

interface BookingFormProps {
  theme?: 'dark' | 'light';
  fixedCarName?: string;
  onSuccess?: () => void;
}

export default function BookingForm({ theme = 'light', fixedCarName, onSuccess }: BookingFormProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    pickupCity: '',
    destination: '',
    carType: fixedCarName || '',
    carName: '',
    passengers: '1',
    travelDate: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'error'>('idle');
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfirmDialog(true);
  };

  const confirmAndSubmit = async () => {
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const inquiryId = crypto.randomUUID();
      const newInquiry = {
        ...formData,
        carType: fixedCarName || formData.carType,
        carName: formData.carName || fixedCarName || '',
        status: 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };
      
      const docRef = doc(collection(db, 'inquiries'), inquiryId);
      await setDoc(docRef, newInquiry);
      
      setShowConfirmDialog(false);
      setShowSuccessDialog(true);
      setFormData({
        fullName: '', phone: '', email: '', pickupCity: '', destination: '', carType: fixedCarName || '', carName: '', passengers: '1', travelDate: ''
      });
      
    } catch (error) {
      console.error(error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isDark = theme === 'dark';
  const inputBaseClass = "w-full rounded-sm px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand transition-colors text-sm shadow-sm";
  const inputClass = isDark
    ? `${inputBaseClass} bg-dark/50 border border-white/10 text-white placeholder-gray-400`
    : `${inputBaseClass} bg-gray-50 border border-gray-200 text-dark focus:bg-white`;

  const labelClass = isDark ? "block text-sm font-medium text-gray-300 mb-1" : "block text-sm font-medium text-gray-700 mb-1";

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* We keep the layout similar to CarCategories for both, handling responsively */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Full Name</label>
            <input required name="fullName" value={formData.fullName} onChange={handleChange} type="text" placeholder="John Doe" className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Phone Number</label>
            <input required name="phone" value={formData.phone} onChange={handleChange} type="tel" placeholder="+91 98765 43210" className={inputClass} />
          </div>
        </div>

        <div>
          <label className={labelClass}>Email Address <span className={isDark ? "opacity-60 font-normal" : "text-gray-400 font-normal"}>(Optional)</span></label>
          <input name="email" value={formData.email} onChange={handleChange} type="email" placeholder="john@example.com" className={inputClass} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Pickup Location</label>
            <input required name="pickupCity" value={formData.pickupCity} onChange={handleChange} type="text" placeholder="City or Address" className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Drop Location</label>
            <input required name="destination" value={formData.destination} onChange={handleChange} type="text" placeholder="City or Address" className={inputClass} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {!fixedCarName && (
            <>
              <div>
                <label className={labelClass}>Car Category</label>
                <select required name="carType" value={formData.carType} onChange={handleChange} className={`${inputClass} appearance-none`}>
                  <option value="" disabled className="text-gray-900">Select Category</option>
                  <option value="SUV" className="text-gray-900">Premium SUV</option>
                  <option value="Sedan" className="text-gray-900">Luxury Sedan</option>
                  <option value="Mini" className="text-gray-900">Compact Mini</option>
                  <option value="Luxury" className="text-gray-900">VIP Luxury</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Specific Car Name <span className={isDark ? "opacity-60 font-normal" : "text-gray-400 font-normal"}>(Optional)</span></label>
                <input name="carName" value={formData.carName} onChange={handleChange} type="text" placeholder="e.g. Innova Crysta" className={inputClass} />
              </div>
            </>
          )}
          <div className="flex-1">
            <label className={labelClass}>Travel Date & Time</label>
            <input required name="travelDate" value={formData.travelDate} onChange={handleChange} type="datetime-local" className={`${inputClass} ${isDark ? '[color-scheme:dark]' : ''}`} />
          </div>
          <div className="flex-1">
            <label className={labelClass}>Passengers</label>
            <input required name="passengers" value={formData.passengers} onChange={handleChange} type="number" min="1" max="50" placeholder="e.g. 4" className={inputClass} />
          </div>
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting}
          className={`w-full bg-brand hover:bg-[#d62828] text-white font-bold py-4 rounded-sm mt-4 transition-all shadow-lg hover:shadow-xl disabled:opacity-70 disabled:hover:shadow-none ${isSubmitting ? '' : 'hover:-translate-y-1'}`}
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </span>
          ) : 'Confirm Booking'}
        </button>

        {submitStatus === 'error' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-4 rounded-sm text-sm text-center border mt-4 ${isDark ? 'bg-red-500/20 text-red-400 border-red-500/30' : 'bg-red-50 text-red-700 border-red-100'}`}
          >
            Failed to send request. Please try again.
          </motion.div>
        )}
      </form>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {showConfirmDialog && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => !isSubmitting && setShowConfirmDialog(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`${isDark ? 'bg-darker border border-white/10' : 'bg-white'} rounded-xl shadow-2xl p-6 md:p-8 max-w-md w-full relative z-[101]`}
            >
              <h3 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-dark'}`}>Confirm Booking Details</h3>
              
              <div className={`space-y-3 mb-6 text-sm p-4 rounded-lg border ${isDark ? 'bg-white/5 border-white/10 text-gray-300' : 'bg-gray-50 border-gray-100 text-gray-700'}`}>
                <p><span className={`font-semibold inline-block w-24 ${isDark ? 'text-white' : 'text-gray-900'}`}>Category:</span> {fixedCarName || formData.carType}</p>
                {formData.carName && <p><span className={`font-semibold inline-block w-24 ${isDark ? 'text-white' : 'text-gray-900'}`}>Car Name:</span> {formData.carName}</p>}
                <p><span className={`font-semibold inline-block w-24 ${isDark ? 'text-white' : 'text-gray-900'}`}>Name:</span> {formData.fullName}</p>
                <p><span className={`font-semibold inline-block w-24 ${isDark ? 'text-white' : 'text-gray-900'}`}>Phone:</span> {formData.phone}</p>
                {formData.email && <p><span className={`font-semibold inline-block w-24 ${isDark ? 'text-white' : 'text-gray-900'}`}>Email:</span> {formData.email}</p>}
                <p><span className={`font-semibold inline-block w-24 ${isDark ? 'text-white' : 'text-gray-900'}`}>Pickup:</span> {formData.pickupCity}</p>
                <p><span className={`font-semibold inline-block w-24 ${isDark ? 'text-white' : 'text-gray-900'}`}>Drop:</span> {formData.destination}</p>
                <p><span className={`font-semibold inline-block w-24 ${isDark ? 'text-white' : 'text-gray-900'}`}>Passengers:</span> {formData.passengers}</p>
                <p><span className={`font-semibold inline-block w-24 ${isDark ? 'text-white' : 'text-gray-900'}`}>Date/Time:</span> {formData.travelDate.replace('T', ' ')}</p>
              </div>

              <div className="flex gap-4">
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => setShowConfirmDialog(false)}
                  className={`flex-1 px-4 py-2.5 rounded-sm transition-colors disabled:opacity-50 font-medium ${isDark ? 'border border-white/20 text-gray-300 hover:bg-white/10' : 'border border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                >
                  Edit Details
                </button>
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={confirmAndSubmit}
                  className="flex-1 px-4 py-2.5 bg-brand text-white rounded-sm hover:bg-[#d62828] transition-colors disabled:opacity-70 flex justify-center items-center font-bold"
                >
                  {isSubmitting ? (
                     <span className="flex items-center gap-2">
                       <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                       </svg>
                       Processing
                     </span>
                  ) : 'Confirm Request'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Success Modal Popup */}
      <AnimatePresence>
        {showSuccessDialog && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
             <motion.div
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               className="fixed inset-0 bg-black/60 backdrop-blur-sm"
               onClick={() => {
                 setShowSuccessDialog(false);
                 onSuccess?.();
               }}
             />
             <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className={`${isDark ? 'bg-darker border border-white/10 text-white' : 'bg-white text-dark'} rounded-xl shadow-2xl p-8 max-w-sm w-full text-center relative z-[111]`}
             >
                 <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                 </div>
                 <h3 className="text-2xl font-black mb-2 uppercase tracking-wide">Thank You!</h3>
                 <p className={`mb-8 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Your request has been successfully processed. Our team will contact you soon!</p>
                 <button 
                   onClick={() => {
                     setShowSuccessDialog(false);
                     onSuccess?.();
                   }} 
                   className="bg-brand text-white font-bold py-4 px-8 rounded-sm hover:-translate-y-1 transition-transform w-full shadow-xl hover:shadow-brand/20 uppercase tracking-widest text-sm"
                 >
                   Done
                 </button>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

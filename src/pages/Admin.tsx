import React, { useState, useEffect } from 'react';
import { auth, db, storage, handleFirestoreError, OperationType } from '../lib/firebase';
import { signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged } from 'firebase/auth';
import { collection, query, orderBy, onSnapshot, doc, updateDoc, deleteDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { Trash2, CheckCircle, Clock, LogOut, Car, MessageSquare, Plus, Edit, Search, X, Upload, Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { format, isSameDay, parseISO } from 'date-fns';

export default function Admin() {
  const [user, setUser] = useState<any>(null);
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [cars, setCars] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'inquiries' | 'cars' | 'calendar'>('inquiries');
  const [selectedCalendarCarId, setSelectedCalendarCarId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingInquiries, setLoadingInquiries] = useState(true);
  const [loadingCars, setLoadingCars] = useState(true);
  const [isSavingCar, setIsSavingCar] = useState(false);
  const [carSearchQuery, setCarSearchQuery] = useState('');
  const [carCategoryFilter, setCarCategoryFilter] = useState('');
  const [carCapacityFilter, setCarCapacityFilter] = useState('');
  
  const [loginError, setLoginError] = useState('');
  
  const [isCarModalOpen, setIsCarModalOpen] = useState(false);
  const [editingCarId, setEditingCarId] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [carForm, setCarForm] = useState({
    name: '',
    category: 'SUV',
    capacity: 4,
    imageUrl: '',
    description: '',
    status: 'Available'
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!user) return;
    try {
      const qInq = query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'));
      const unsubInq = onSnapshot(qInq, (snapshot) => {
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setInquiries(data);
        setLoadingInquiries(false);
      }, (error) => {
        setLoadingInquiries(false);
        handleFirestoreError(error, OperationType.LIST, 'inquiries');
      });

      const qCars = query(collection(db, 'cars'), orderBy('createdAt', 'desc'));
      const unsubCars = onSnapshot(qCars, (snapshot) => {
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setCars(data);
        setLoadingCars(false);
      }, (error) => {
        setLoadingCars(false);
        handleFirestoreError(error, OperationType.LIST, 'cars');
      });

      return () => { unsubInq(); unsubCars(); };
    } catch (e) {
      console.error(e);
    }
  }, [user]);

  const openAddCarModal = () => {
    setEditingCarId(null);
    setCarForm({ name: '', category: 'SUV', capacity: 4, imageUrl: '', description: '', status: 'Available' });
    setImageFile(null);
    setUploadProgress(0);
    setIsCarModalOpen(true);
  };

  const openEditCarModal = (car: any) => {
    setEditingCarId(car.id);
    setCarForm({
      name: car.name || '',
      category: car.category || 'SUV',
      capacity: car.capacity || 4,
      imageUrl: car.imageUrl || '',
      description: car.description || '',
      status: car.status || 'Available'
    });
    setImageFile(null);
    setUploadProgress(0);
    setIsCarModalOpen(true);
  };

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const uploadImage = async (): Promise<string> => {
    if (!imageFile) return carForm.imageUrl;
    
    return new Promise((resolve, reject) => {
      const fileExtension = imageFile.name.split('.').pop();
      const fileName = `cars/${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExtension}`;
      const storageRef = ref(storage, fileName);
      const uploadTask = uploadBytesResumable(storageRef, imageFile);

      uploadTask.on('state_changed',
        (snapshot) => {
          const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          setUploadProgress(progress);
        },
        (error) => {
          console.error("Image upload failed", error);
          reject(error);
        },
        async () => {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          resolve(downloadURL);
        }
      );
    });
  };

  const handleCarSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingCar(true);
    try {
      const finalImageUrl = await uploadImage();
      
      const carData = {
        name: carForm.name,
        category: carForm.category,
        capacity: Number(carForm.capacity),
        imageUrl: finalImageUrl,
        description: carForm.description,
        status: carForm.status,
        updatedAt: serverTimestamp()
      };

      if (editingCarId) {
        await updateDoc(doc(db, 'cars', editingCarId), carData);
      } else {
        const carId = crypto.randomUUID();
        await setDoc(doc(db, 'cars', carId), {
          ...carData,
          createdAt: serverTimestamp()
        });
      }
      setIsCarModalOpen(false);
    } catch (error) {
      handleFirestoreError(error, editingCarId ? OperationType.UPDATE : OperationType.CREATE, 'cars');
    } finally {
      setIsSavingCar(false);
    }
  };

  const deleteCar = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this car?')) return;
    try {
      await deleteDoc(doc(db, 'cars', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `cars/${id}`);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      
      // Enforce authorization
      if (result.user.email !== 'mr.priyansh.sharma777@gmail.com') {
        await signOut(auth);
        setLoginError('Access denied. You are not authorized as an admin.');
      }
    } catch (error: any) {
      console.error("Login failed: ", error);
      setLoginError('Login failed. Please try again.');
    }
  };

  const markContacted = async (id: string, currentStatus: string) => {
    if (currentStatus === 'contacted') return;
    try {
      await updateDoc(doc(db, 'inquiries', id), { status: 'contacted', updatedAt: serverTimestamp() });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `inquiries/${id}`);
    }
  };

  const deleteInquiry = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this inquiry?')) return;
    try {
      await deleteDoc(doc(db, 'inquiries', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `inquiries/${id}`);
    }
  };

  const filteredCars = cars.filter(car => {
    const matchesQuery = car.name?.toLowerCase().includes(carSearchQuery.toLowerCase());
    const matchesCategory = carCategoryFilter ? car.category === carCategoryFilter : true;
    const matchesCapacity = carCapacityFilter ? car.capacity?.toString() === carCapacityFilter : true;
    
    return matchesQuery && matchesCategory && matchesCapacity;
  });

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-gray-50 text-dark">Loading...</div>;

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="bg-white p-8 rounded-sm shadow-xl max-w-md w-full text-center border border-gray-100">
          <h2 className="text-3xl font-serif font-bold text-dark mb-2">Admin Portal</h2>
          <p className="text-gray-500 mb-8 font-serif italic text-sm">Saarthi Travels Authorized Personnel Only</p>
          <form onSubmit={handleLogin} className="space-y-4 text-left">
            {loginError && <div className="text-red-500 text-sm">{loginError}</div>}
            <button 
              type="submit"
              className="w-full bg-dark hover:bg-black text-white font-medium py-3 rounded-sm transition-colors flex items-center justify-center gap-2 mt-4"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span>Sign In with Google</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xl font-serif font-bold tracking-tight text-dark">
              SAARTHI <span className="text-brand">TRAVELS</span>
            </span>
            <span className="text-xs text-gray-500 font-medium">Administration Portal</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-sm font-medium text-gray-700 hidden sm:block">{user.email}</div>
            <button 
              onClick={() => signOut(auth)}
              className="text-gray-500 hover:text-red-600 flex items-center gap-1 transition-colors text-sm font-medium"
            >
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
      </header>

      {/* Admin Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-8">
          <button 
            onClick={() => setActiveTab('inquiries')}
            className={`flex items-center gap-2 px-6 py-3 font-medium transition-colors border-b-2 ${activeTab === 'inquiries' ? 'border-brand text-brand' : 'border-transparent text-gray-500 hover:text-dark hover:border-gray-300'}`}
          >
            <MessageSquare size={18} /> Booking Inquiries
          </button>
          <button 
            onClick={() => setActiveTab('cars')}
            className={`flex items-center gap-2 px-6 py-3 font-medium transition-colors border-b-2 ${activeTab === 'cars' ? 'border-brand text-brand' : 'border-transparent text-gray-500 hover:text-dark hover:border-gray-300'}`}
          >
            <Car size={18} /> Manage Fleet
          </button>
          <button 
            onClick={() => setActiveTab('calendar')}
            className={`flex items-center gap-2 px-6 py-3 font-medium transition-colors border-b-2 ${activeTab === 'calendar' ? 'border-brand text-brand' : 'border-transparent text-gray-500 hover:text-dark hover:border-gray-300'}`}
          >
            <CalendarIcon size={18} /> Allocation Calendar
          </button>
        </div>

        {activeTab === 'inquiries' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-serif font-bold text-dark">Recent Inquiries</h2>
              <span className="bg-brand/10 text-brand font-medium px-3 py-1 rounded-sm text-sm">
                Total: {inquiries.length}
              </span>
            </div>

            <div className="bg-white rounded-sm shadow-sm border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 font-medium">
                    <tr>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Customer Details</th>
                      <th className="px-6 py-4">Travel Route</th>
                      <th className="px-6 py-4">Booking Info</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {loadingInquiries ? (
                      Array.from({ length: 5 }).map((_, index) => (
                        <tr key={`skeleton-inq-${index}`} className="animate-pulse">
                          <td className="px-6 py-4">
                            <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                            <div className="h-3 bg-gray-100 rounded w-32"></div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="h-6 bg-gray-200 rounded-full w-16"></div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="h-4 bg-gray-200 rounded w-20 mb-2"></div>
                            <div className="h-3 bg-gray-100 rounded w-24"></div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
                            <div className="h-3 bg-gray-100 rounded w-28"></div>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex justify-end gap-2">
                              <div className="h-8 w-8 bg-gray-200 rounded-sm"></div>
                              <div className="h-8 w-8 bg-gray-200 rounded-sm"></div>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : inquiries.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                          No inquiries found.
                        </td>
                      </tr>
                    ) : (
                      inquiries.map((inq) => (
                        <tr key={inq.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4">
                            {inq.status === 'pending' ? (
                              <span className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-800 border border-amber-300 px-3 py-1.5 rounded-sm text-xs font-bold uppercase tracking-wider shadow-sm shadow-amber-500/20 relative overflow-hidden">
                                <span className="absolute inset-0 bg-amber-400/20 animate-pulse"></span>
                                <Clock size={14} className="relative z-10" /> 
                                <span className="relative z-10">Pending</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 border border-green-200 px-2.5 py-1 rounded-sm text-xs font-semibold uppercase tracking-wider">
                                <CheckCircle size={14} /> Contacted
                              </span>
                            )}
                          </td>
                          <td className="px-6 py-4">
                            <div className="font-semibold text-dark mb-0.5">{inq.fullName}</div>
                            <div className="text-gray-500">{inq.phone}</div>
                            {inq.email && <div className="text-gray-400 text-xs mt-0.5">{inq.email}</div>}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <span className="text-gray-900 font-medium">{inq.pickupCity}</span>
                              <span className="text-gray-400">→</span>
                              <span className="text-gray-900 font-medium">{inq.destination}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-dark font-medium mb-0.5">{inq.carType}</div>
                            <div className="text-gray-500 text-xs">Date: {inq.travelDate}</div>
                            <div className="text-gray-400 text-xs mt-0.5">Sent: {new Date(inq.createdAt).toLocaleDateString()}</div>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex justify-end gap-2">
                              <button 
                                onClick={() => markContacted(inq.id, inq.status)}
                                disabled={inq.status === 'contacted'}
                                title="Mark as Contacted"
                                className="p-2 text-green-600 hover:bg-green-50 rounded-sm disabled:opacity-50 transition-colors border border-transparent hover:border-green-200"
                              >
                                <CheckCircle size={18} />
                              </button>
                              <button 
                                onClick={() => deleteInquiry(inq.id)}
                                title="Delete Inquiry"
                                className="p-2 text-red-600 hover:bg-red-50 rounded-sm transition-colors border border-transparent hover:border-red-200"
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'cars' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-serif font-bold text-dark">Fleet Management</h2>
              <button 
                onClick={openAddCarModal}
                className="bg-brand hover:bg-brand-dark text-white font-medium px-4 py-2 rounded-sm text-sm transition-colors flex items-center gap-2"
              >
                <Plus size={16} /> Add New Car
              </button>
            </div>
            
            <div className="bg-white rounded-sm shadow-sm border border-gray-200 mb-6 p-4 flex flex-col md:flex-row gap-4">
              <div className="relative flex-grow">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search size={18} className="text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search by car name..."
                  value={carSearchQuery}
                  onChange={(e) => setCarSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand transition-colors text-sm"
                />
              </div>
              <div className="md:w-48 shrink-0 relative">
                <select
                  value={carCategoryFilter}
                  onChange={(e) => setCarCategoryFilter(e.target.value)}
                  className="w-full pl-3 pr-8 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand transition-colors text-sm bg-white appearance-none"
                >
                  <option value="">All Categories</option>
                  <option value="SUV">SUV</option>
                  <option value="Sedan">Sedan</option>
                  <option value="Mini">Mini</option>
                  <option value="Luxury">Luxury</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-gray-400">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                </div>
              </div>
              <div className="md:w-48 shrink-0 relative">
                <select
                  value={carCapacityFilter}
                  onChange={(e) => setCarCapacityFilter(e.target.value)}
                  className="w-full pl-3 pr-8 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand transition-colors text-sm bg-white appearance-none"
                >
                  <option value="">All Capacities</option>
                  <option value="4">4 Seats</option>
                  <option value="5">5 Seats</option>
                  <option value="7">7 Seats</option>
                  <option value="8">8 Seats</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-gray-400">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-sm shadow-sm border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 font-medium">
                    <tr>
                      <th className="px-6 py-4">Image</th>
                      <th className="px-6 py-4">Car Name</th>
                      <th className="px-6 py-4">Category</th>
                      <th className="px-6 py-4">Capacity</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {loadingCars ? (
                      Array.from({ length: 5 }).map((_, index) => (
                        <tr key={`skeleton-car-${index}`} className="animate-pulse">
                          <td className="px-6 py-4">
                            <div className="w-16 h-10 bg-gray-200 rounded-sm"></div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="h-5 bg-gray-200 rounded w-32"></div>
                          </td>
                          <td className="px-6 py-4">
                             <div className="h-6 bg-gray-200 rounded w-16"></div>
                          </td>
                          <td className="px-6 py-4">
                             <div className="h-4 bg-gray-200 rounded w-16"></div>
                          </td>
                          <td className="px-6 py-4">
                             <div className="h-6 bg-gray-200 rounded-sm w-16"></div>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex justify-end gap-2">
                              <div className="h-8 w-8 bg-gray-200 rounded-sm"></div>
                              <div className="h-8 w-8 bg-gray-200 rounded-sm"></div>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : filteredCars.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                          No cars found matching your search.
                        </td>
                      </tr>
                    ) : (
                      filteredCars.map((car) => (
                        <tr key={car.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4">
                            {car.imageUrl ? (
                               <img src={car.imageUrl} alt={car.name} className="w-16 h-10 object-contain" referrerPolicy="no-referrer" />
                            ) : (
                               <div className="w-16 h-10 bg-gray-100 rounded-sm flex items-center justify-center text-gray-400"><Car size={20} /></div>
                            )}
                          </td>
                          <td className="px-6 py-4 font-semibold text-dark">
                            {car.name}
                          </td>
                          <td className="px-6 py-4">
                            <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-sm text-xs font-medium uppercase tracking-wider">
                              {car.category}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-gray-600">
                            {car.capacity} Seats
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-1 rounded-sm text-[10px] font-bold uppercase ${
                              car.status === 'Rented' ? 'bg-blue-100 text-blue-700' : 
                              car.status === 'Maintenance' ? 'bg-red-100 text-red-700' : 
                              'bg-green-100 text-green-700'
                            }`}>
                              {car.status || 'Available'}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex justify-end gap-2">
                              <button 
                                onClick={() => openEditCarModal(car)}
                                title="Edit Car"
                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-sm transition-colors border border-transparent hover:border-blue-200"
                              >
                                <Edit size={18} />
                              </button>
                              <button 
                                onClick={() => deleteCar(car.id)}
                                title="Delete Car"
                                className="p-2 text-red-600 hover:bg-red-50 rounded-sm transition-colors border border-transparent hover:border-red-200"
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'calendar' && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-2">
              <h2 className="text-2xl font-serif font-bold text-dark">Availability Calendar</h2>
              <div className="w-full md:w-64">
                <select
                  value={selectedCalendarCarId || ''}
                  onChange={(e) => setSelectedCalendarCarId(e.target.value)}
                  className="w-full pl-3 pr-8 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand transition-colors text-sm bg-white"
                >
                  <option value="">Select a Car to View</option>
                  {cars.map(car => (
                    <option key={car.id} value={car.id}>{car.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {selectedCalendarCarId ? (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white p-6 rounded-sm shadow-sm border border-gray-200">
                  <style>{`
                    .react-calendar {
                      width: 100%;
                      border: none;
                      font-family: inherit;
                    }
                    .react-calendar__tile--active {
                      background: var(--color-brand, #d00000) !important;
                      color: white !important;
                    }
                    .react-calendar__tile--now {
                      background: #f3f4f6;
                    }
                    .has-booking {
                      position: relative;
                    }
                    .has-booking::after {
                      content: '';
                      position: absolute;
                      bottom: 4px;
                      left: 50%;
                      transform: translateX(-50%);
                      width: 6px;
                      height: 6px;
                      background: var(--color-brand, #d00000);
                      border-radius: 50%;
                    }
                    .react-calendar__navigation button:enabled:hover, .react-calendar__navigation button:enabled:focus {
                      background-color: #f9fafb;
                    }
                    .react-calendar__month-view__weekdays__weekday {
                      padding: 1em 0.5em;
                      text-decoration: none;
                      font-weight: bold;
                      color: #6b7280;
                      text-transform: uppercase;
                      font-size: 0.75rem;
                    }
                  `}</style>
                  <Calendar 
                    tileClassName={({ date }) => {
                      const carInquiries = inquiries.filter(inq => 
                        inq.carType === cars.find(c => c.id === selectedCalendarCarId)?.name &&
                        inq.travelDate &&
                        isSameDay(parseISO(inq.travelDate), date)
                      );
                      return carInquiries.length > 0 ? 'has-booking' : null;
                    }}
                  />
                  
                  <div className="mt-8">
                    <h3 className="text-lg font-bold text-dark mb-4 border-l-4 border-brand pl-3">Booking Status Legend</h3>
                    <div className="flex items-center gap-6 text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-brand"></div>
                        <span className="text-gray-600">Reserved / Booked</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-gray-100 border border-gray-300"></div>
                        <span className="text-gray-600">Available</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-dark text-white p-6 rounded-sm shadow-xl h-fit">
                  <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
                    <h3 className="text-xl font-serif font-bold">Schedule Details</h3>
                    <span className={`px-2 py-1 rounded-sm text-[10px] font-bold uppercase ${
                      cars.find(c => c.id === selectedCalendarCarId)?.status === 'Rented' ? 'bg-blue-500' : 
                      cars.find(c => c.id === selectedCalendarCarId)?.status === 'Maintenance' ? 'bg-red-500' : 
                      'bg-green-500'
                    }`}>
                      {cars.find(c => c.id === selectedCalendarCarId)?.status || 'Available'}
                    </span>
                  </div>
                  <div className="space-y-4">
                    {inquiries
                      .filter(inq => inq.carType === cars.find(c => c.id === selectedCalendarCarId)?.name)
                      .sort((a, b) => new Date(a.travelDate).getTime() - new Date(b.travelDate).getTime())
                      .map(inq => (
                        <div key={inq.id} className="p-4 rounded-sm bg-white/5 border border-white/10">
                          <div className="flex justify-between items-start mb-2">
                            <span className="text-brand font-bold text-xs uppercase tracking-wider">
                              {inq.travelDate ? format(parseISO(inq.travelDate), 'MMM d, yyyy') : 'No Date'}
                            </span>
                            <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${inq.status === 'pending' ? 'bg-amber-500 text-white' : 'bg-green-500 text-white'}`}>
                              {inq.status}
                            </span>
                          </div>
                          <div className="font-bold text-sm mb-1">{inq.fullName}</div>
                          <div className="text-xs text-gray-400 flex items-center gap-1">
                            <span>{inq.pickupCity}</span>
                            <ChevronRight size={10} />
                            <span>{inq.destination}</span>
                          </div>
                        </div>
                      ))}
                    {inquiries.filter(inq => inq.carType === cars.find(c => c.id === selectedCalendarCarId)?.name).length === 0 && (
                      <div className="text-center py-12 text-gray-500 italic text-sm">
                        No bookings found for this car.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white border-2 border-dashed border-gray-200 rounded-sm p-24 text-center">
                <div className="flex flex-col items-center gap-4 text-gray-400">
                  <CalendarIcon size={48} className="opacity-20" />
                  <p className="font-serif italic">Please select a vehicle from the dropdown above to view its allocation schedule.</p>
                </div>
              </div>
            )}
          </div>
        )}

      </main>

      {/* Add/Edit Car Modal */}
      {isCarModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-sm shadow-xl max-w-lg w-full p-6 border border-gray-200 relative max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-serif font-bold text-dark">{editingCarId ? 'Edit Car' : 'Add New Car'}</h3>
              <button onClick={() => setIsCarModalOpen(false)} className="text-gray-500 hover:text-dark transition-colors">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleCarSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Car Name</label>
                <input type="text" required value={carForm.name} onChange={e => setCarForm({...carForm, name: e.target.value})} className="w-full border border-gray-300 rounded-sm px-3 py-2 focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand text-sm" placeholder="e.g. Tata Safari" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select value={carForm.category} onChange={e => setCarForm({...carForm, category: e.target.value})} className="w-full border border-gray-300 rounded-sm px-3 py-2 focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand text-sm">
                    <option value="SUV">SUV</option>
                    <option value="Sedan">Sedan</option>
                    <option value="Mini">Mini</option>
                    <option value="Luxury">Luxury</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Capacity (Seats)</label>
                  <input type="number" min="1" max="50" required value={carForm.capacity} onChange={e => setCarForm({...carForm, capacity: Number(e.target.value)})} className="w-full border border-gray-300 rounded-sm px-3 py-2 focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand text-sm" />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Current Status</label>
                  <select value={carForm.status} onChange={e => setCarForm({...carForm, status: e.target.value})} className="w-full border border-gray-300 rounded-sm px-3 py-2 focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand text-sm">
                    <option value="Available">Available</option>
                    <option value="Rented">Rented</option>
                    <option value="Maintenance">Maintenance</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description (Optional)</label>
                <textarea value={carForm.description} onChange={e => setCarForm({...carForm, description: e.target.value})} className="w-full border border-gray-300 rounded-sm px-3 py-2 focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand text-sm" placeholder="Short description..."></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Car Image</label>
                
                {/* Custom File Upload UI */}
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-sm group hover:border-brand-light transition-colors relative">
                  <div className="space-y-1 text-center">
                    {(imageFile || carForm.imageUrl) ? (
                      <div className="mb-4 relative">
                        {imageFile ? (
                           <span className="text-brand text-sm block mb-2">{imageFile.name} (Selected for upload)</span>
                        ) : (
                           <img src={carForm.imageUrl} alt="Car preview" className="mx-auto h-24 object-contain" referrerPolicy="no-referrer" />
                        )}
                      </div>
                    ) : (
                      <Upload className="mx-auto h-12 w-12 text-gray-400 group-hover:text-brand transition-colors" />
                    )}
                    <div className="flex text-sm text-gray-600 justify-center">
                      <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-brand hover:text-brand-dark focus-within:outline-none">
                        <span>{imageFile || carForm.imageUrl ? 'Change image' : 'Upload a file'}</span>
                        <input id="file-upload" name="file-upload" type="file" className="sr-only" accept="image/*" onChange={handleImageFileChange} />
                      </label>
                      {!imageFile && !carForm.imageUrl && <p className="pl-1">or drag and drop</p>}
                    </div>
                    {!imageFile && !carForm.imageUrl && <p className="text-xs text-gray-500">PNG, JPG, GIF up to 5MB</p>}
                  </div>
                </div>

                {/* Progress bar */}
                {uploadProgress > 0 && uploadProgress < 100 && (
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div className="bg-brand h-2 rounded-full" style={{ width: `${uploadProgress}%` }}></div>
                  </div>
                )}
                
              </div>
              
              <div className="pt-4 flex justify-end gap-3 border-t border-gray-100 mt-6">
                <button type="button" onClick={() => setIsCarModalOpen(false)} className="px-4 py-2 text-gray-600 font-medium hover:bg-gray-100 rounded-sm text-sm transition-colors disabled:opacity-50" disabled={isSavingCar || (uploadProgress > 0 && uploadProgress < 100)}>
                  Cancel
                </button>
                <button type="submit" className="px-6 py-2 bg-brand text-white font-medium rounded-sm hover:bg-brand-dark text-sm transition-colors flex items-center justify-center min-w-[120px] disabled:opacity-70" disabled={isSavingCar || (uploadProgress > 0 && uploadProgress < 100)}>
                  {isSavingCar || (uploadProgress > 0 && uploadProgress < 100) ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      {uploadProgress > 0 && uploadProgress < 100 ? 'Uploading...' : 'Saving...'}
                    </span>
                  ) : 'Save Car'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

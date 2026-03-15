import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, Wallet } from 'lucide-react';
import { Link } from 'react-router-dom';

const Trips = () => {
    const [filter, setFilter] = useState<'all' | 'my'>('all');

    // Dummy data
    const trips = [
        { id: '1', destination: 'Goa', date: 'Oct 15 - Oct 20, 2026', budget: '₹15,000', travelers: 4, max: 6, author: 'Kodis', status: 'Open', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80' },
        { id: '2', destination: 'Manali', date: 'Dec 10 - Dec 18, 2026', budget: '₹22,000', travelers: 2, max: 4, author: 'Rahul', status: 'Open', img: 'https://images.unsplash.com/photo-1605649487212-4d4ce77fd831?w=800&q=80' },
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Trips Dashboard</h1>
                    <p className="text-slate-500 mt-2">Find companions or manage your planned journeys.</p>
                </div>

                <div className="flex items-center gap-4 bg-white p-1.5 rounded-full shadow-sm border border-slate-200">
                    <button
                        onClick={() => setFilter('all')}
                        className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${filter === 'all' ? 'bg-blue-600 text-white shadow' : 'text-slate-600 hover:bg-slate-50'}`}
                    >
                        All Trips
                    </button>
                    <button
                        onClick={() => setFilter('my')}
                        className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${filter === 'my' ? 'bg-blue-600 text-white shadow' : 'text-slate-600 hover:bg-slate-50'}`}
                    >
                        My Trips
                    </button>
                </div>

                <Link to="/trips/create" className="px-6 py-3 bg-slate-900 text-white font-semibold rounded-full hover:bg-slate-800 transition shadow-md">
                    + Create Trip
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {trips.map((trip, i) => (
                    <motion.div
                        key={trip.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100 group"
                    >
                        <div className="h-48 overflow-hidden relative">
                            <img src={trip.img} alt={trip.destination} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-blue-600">
                                {trip.status}
                            </div>
                        </div>

                        <div className="p-6">
                            <div className="flex items-start justify-between mb-4">
                                <h3 className="text-xl font-bold text-slate-900">{trip.destination}</h3>
                                <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-md">By {trip.author}</span>
                            </div>

                            <div className="space-y-3 mb-6">
                                <div className="flex items-center text-slate-600 text-sm">
                                    <Calendar size={16} className="mr-3 text-blue-500" />
                                    {trip.date}
                                </div>
                                <div className="flex items-center text-slate-600 text-sm">
                                    <Wallet size={16} className="mr-3 text-green-500" />
                                    {trip.budget}
                                </div>
                                <div className="flex items-center text-slate-600 text-sm">
                                    <Users size={16} className="mr-3 text-purple-500" />
                                    {trip.travelers} / {trip.max} Travelers joined
                                </div>
                            </div>

                            <Link to={`/trips/${trip.id}`} className="block w-full text-center py-3 bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold rounded-xl transition">
                                View Details
                            </Link>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Trips;

import { motion } from 'framer-motion';
import { Camera, MapPin, Calendar } from 'lucide-react';

const Profile = () => {
    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

            {/* Header Profile Section */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden mb-8">
                <div className="h-48 bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 relative">
                    <button className="absolute bottom-4 right-4 bg-black/30 backdrop-blur-md text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center hover:bg-black/50 transition">
                        <Camera size={16} className="mr-2" /> Edit Cover
                    </button>
                </div>

                <div className="px-8 pb-8 relative">
                    <div className="flex justify-between items-end -mt-16 mb-6">
                        <div className="relative group">
                            <div className="w-32 h-32 rounded-full border-4 border-white overflow-hidden bg-slate-200">
                                <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=800&q=80" alt="Profile" className="w-full h-full object-cover" />
                            </div>
                            <button className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition rounded-full text-white">
                                <Camera size={24} />
                            </button>
                        </div>
                        <button className="px-6 py-2.5 bg-slate-900 text-white font-semibold rounded-full hover:bg-slate-800 transition">
                            Edit Profile
                        </button>
                    </div>

                    <div>
                        <h1 className="text-3xl font-extrabold text-slate-900">Ganesh Kodisetti</h1>
                        <p className="text-slate-500 font-medium mt-1">@kodis_travels</p>
                        <p className="mt-4 text-slate-700 max-w-2xl leading-relaxed">
                            Adventure enthusiast. Love exploring the hidden gems of India. Always ready for a spontaneous mountain trek or a serene beach vacation.
                        </p>
                    </div>

                    <div className="flex gap-6 border-t border-slate-100 pt-6 mt-6">
                        <div className="text-center">
                            <h3 className="text-2xl font-bold text-slate-900">12</h3>
                            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1">Trips</p>
                        </div>
                        <div className="text-center">
                            <h3 className="text-2xl font-bold text-slate-900">4,520</h3>
                            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1">Photos</p>
                        </div>
                        <div className="text-center">
                            <h3 className="text-2xl font-bold text-slate-900">18</h3>
                            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1">States</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Past Trips */}
            <h2 className="text-2xl font-extrabold text-slate-900 mb-6">Travel History</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[1, 2].map((i) => (
                    <motion.div key={i} whileHover={{ y: -4 }} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex gap-4">
                        <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                            <img src={`https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80&${i}`} alt="Past Trip" className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 py-1">
                            <h4 className="font-bold text-lg text-slate-900">Himalayan Expedition</h4>
                            <div className="flex items-center text-xs text-slate-500 mt-2 space-x-4">
                                <span className="flex items-center"><MapPin size={14} className="mr-1" /> Himachal</span>
                                <span className="flex items-center"><Calendar size={14} className="mr-1" /> Aug 2025</span>
                            </div>
                            <button className="mt-3 text-sm font-semibold text-blue-600 hover:text-blue-800 transition">View Memory ✨</button>
                        </div>
                    </motion.div>
                ))}
            </div>

        </div>
    );
};

export default Profile;

import { motion } from 'framer-motion';
import { Search, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Explore = () => {
    const regions = [
        { title: 'North India', img: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80', desc: 'Taj Mahal, Himalayas, Rajasthan' },
        { title: 'South India', img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80', desc: 'Kerala backwaters, Temples, Beaches' },
        { title: 'East & North East', img: 'https://images.unsplash.com/photo-1571536700438-65e6484a9ff5?w=800&q=80', desc: 'Tea Gardens, Mountains, Culture' },
        { title: 'West India', img: 'https://images.unsplash.com/photo-1560961803-b09e4d5f4794?w=800&q=80', desc: 'Goa Beaches, Rann of Kutch, Mumbai' }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-16">
                <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Explore Destinations</h1>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">Discover beautiful places to visit across India, read reviews, and explore state-wise directories.</p>

                <div className="mt-8 max-w-xl mx-auto relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search for a city, state, or place..."
                        className="w-full pl-12 pr-4 py-4 rounded-full border-2 border-slate-200 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all text-slate-700 shadow-sm text-lg"
                    />
                </div>

                <div className="mt-6">
                    <Link to="/places/map" className="inline-flex items-center text-blue-600 hover:text-blue-800 font-semibold transition bg-blue-50 px-4 py-2 rounded-full">
                        <MapPin className="mr-2" size={18} /> Or explore on Interactive Map
                    </Link>
                </div>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 mb-8">Popular Regions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {regions.map((region, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className="group relative rounded-2xl overflow-hidden h-80 shadow-md cursor-pointer"
                    >
                        <img src={region.img} alt={region.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                        <div className="absolute bottom-0 left-0 p-6 w-full">
                            <h3 className="text-2xl font-bold text-white mb-1">{region.title}</h3>
                            <p className="text-white/80 text-sm">{region.desc}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Explore;

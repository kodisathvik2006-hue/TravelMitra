import { motion } from 'framer-motion';
import { MapPin, Users, Compass, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-white pt-16 pb-32">
                <div className="absolute inset-0 bg-blue-50/50" />
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50" />
                <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-green-100 rounded-full blur-3xl opacity-50" />

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900"
                    >
                        Your ultimate travel <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-600">Companion.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="mt-6 text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed"
                    >
                        Discover places, plan trips with friends, manage your budget, and explore the beauty of India effortlessly with Sahyaatra.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mt-10 flex justify-center gap-4"
                    >
                        <Link to="/trips" className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-500 rounded-full text-white font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
                            Start Planning
                        </Link>
                        <Link to="/places" className="px-8 py-4 bg-white rounded-full text-slate-700 font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all border border-slate-100">
                            Explore Places
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Features */}
            <section className="py-24 bg-slate-50 relative z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            { icon: MapPin, title: 'Discover', desc: 'Find hidden gems and popular tourist places across India.' },
                            { icon: Users, title: 'Collaborate', desc: 'Plan trips together with travel companions in real-time.' },
                            { icon: Compass, title: 'Smart ITINERARY', desc: 'AI-generated schedules to maximize your vacation.' },
                            { icon: ShieldCheck, title: 'Verified', desc: 'Secure trip joining with QR code validation.' },
                        ].map((feat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                            >
                                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-6">
                                    <feat.icon size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-2">{feat.title}</h3>
                                <p className="text-slate-600">{feat.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;

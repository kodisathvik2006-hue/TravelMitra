import { useState } from 'react';
// @ts-expect-error Library lacks typings
import ReactIndiaMap from '@vishalvoid/react-india-map';

const MapView = () => {
    const [selectedState, setSelectedState] = useState<string | null>(null);

    const handleStateSelect = (stateData: any) => {
        // stateData format from library: { id: "MH", name: "Maharashtra" }
        setSelectedState(stateData.name);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row gap-8">
            <div className="flex-1 bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center">
                <h2 className="text-2xl font-bold text-slate-900 mb-6 w-full text-center">Interactive India Map</h2>
                <div className="w-full max-w-lg aspect-square">
                    {/* Interactive robust India Map SVG */}
                    <ReactIndiaMap
                        onClick={handleStateSelect}
                        hoverColor="#3b82f6"
                        activeColor="#2563eb"
                        strokeColor="#cbd5e1"
                        className="w-full h-full drop-shadow-sm cursor-pointer"
                    />
                </div>
            </div>

            <div className="w-full md:w-96">
                {selectedState ? (
                    <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100">
                        <div className="h-40 bg-slate-200 relative">
                            <img src={`https://source.unsplash.com/800x400/?${selectedState},india`} alt={selectedState} className="w-full h-full object-cover" onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80' }} />
                            <div className="absolute inset-x-0 bottom-0 py-4 px-6 bg-gradient-to-t from-black/80 to-transparent">
                                <h3 className="text-3xl font-extrabold text-white">{selectedState}</h3>
                            </div>
                        </div>
                        <div className="p-6">
                            <p className="text-slate-600 mb-6">Explore the top tourist destinations, cultural heritage, and amazing food that {selectedState} has to offer.</p>

                            <h4 className="font-bold text-slate-900 mb-3 text-sm uppercase tracking-wider">Top Attractions</h4>
                            <ul className="space-y-2 mb-6">
                                <li className="text-slate-700 bg-slate-50 px-3 py-2 rounded-lg text-sm border border-slate-100">Historical Monuments</li>
                                <li className="text-slate-700 bg-slate-50 px-3 py-2 rounded-lg text-sm border border-slate-100">Cultural Centers</li>
                                <li className="text-slate-700 bg-slate-50 px-3 py-2 rounded-lg text-sm border border-slate-100">Natural Landscapes</li>
                            </ul>

                            <button className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition shadow">
                                View all places in {selectedState}
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="h-full min-h-[400px] bg-slate-50/50 rounded-3xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-8 text-center">
                        <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">Select a State</h3>
                        <p className="text-slate-500">Click on any state on the map to view its details and popular destinations.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MapView;

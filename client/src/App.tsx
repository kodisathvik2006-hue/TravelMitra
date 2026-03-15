import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Toaster } from 'sonner';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Trips from './pages/Trips';
import CreateTrip from './pages/CreateTrip';
import Chat from './pages/Chat';
import Budget from './pages/Budget';
import Profile from './pages/Profile';
import MapView from './pages/MapView';

// Pages placeholders
const TripDetails = () => <div className="p-8 text-2xl">Trip Details</div>;

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-6 py-4">
          <Link to="/" className="text-2xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-600">
            Sahyaatra
          </Link>
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/places" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">Explore</Link>
            <Link to="/trips" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">Trips</Link>
            <Link to="/profile" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">Profile</Link>
            <Link to="/signin" className="px-5 py-2 text-sm font-bold text-white bg-blue-600 rounded-full hover:bg-blue-700 shadow-md transition-colors">Sign In</Link>
          </div>
        </nav>

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/places" element={<Explore />} />
            <Route path="/places/map" element={<MapView />} />
            <Route path="/trips" element={<Trips />} />
            <Route path="/trips/create" element={<CreateTrip />} />
            <Route path="/trips/:id" element={<TripDetails />} />
            <Route path="/budget/:tripId" element={<Budget />} />
            <Route path="/chat/:tripId" element={<Chat />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>

        <Toaster position="top-center" richColors />
      </div>
    </Router>
  );
}

export default App;

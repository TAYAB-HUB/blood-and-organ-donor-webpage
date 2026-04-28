import React from 'react';
import { useAppStore, DonationType, User } from '../store';
import { Search, MapPin, Phone, Droplets, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export const SearchSection = () => {
  const [type, setType] = React.useState<DonationType>('blood');
  const [group, setGroup] = React.useState('');
  const [location, setLocation] = React.useState('');
  const [results, setResults] = React.useState<User[]>([]);
  const [hasSearched, setHasSearched] = React.useState(false);

  const searchUsers = useAppStore((state) => state.searchUsers);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const found = searchUsers(type, group, location);
    setResults(found);
    setHasSearched(true);
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Find a Donor</h2>
        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-500 uppercase">Type</label>
            <select 
              value={type} 
              onChange={(e) => {
                setType(e.target.value as DonationType);
                setGroup('');
              }}
              className="w-full p-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-red-500 outline-none"
            >
              <option value="blood">Blood</option>
              <option value="organ">Organ</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-500 uppercase">Group/Type</label>
            <select 
              value={group} 
              onChange={(e) => setGroup(e.target.value)}
              className="w-full p-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-red-500 outline-none"
            >
              <option value="">Any</option>
              {type === 'blood' ? (
                ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(g => <option key={g} value={g}>{g}</option>)
              ) : (
                ['Kidney', 'Liver', 'Heart', 'Cornea', 'Lungs'].map(o => <option key={o} value={o}>{o}</option>)
              )}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-500 uppercase">Location</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City name..."
                className="w-full p-3 pl-10 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-red-500 outline-none"
              />
            </div>
          </div>

          <div className="flex items-end">
            <button 
              type="submit"
              className="w-full bg-red-600 text-white p-3 rounded-xl font-bold hover:bg-red-700 transition flex items-center justify-center gap-2"
            >
              <Search className="w-5 h-5" />
              Search
            </button>
          </div>
        </form>
      </div>

      <div className="space-y-4">
        {hasSearched && results.length === 0 && (
          <div className="text-center py-12 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
            <p className="text-gray-500">No donors found matching your criteria. Try widening your search.</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {results.map((user, idx) => (
            <motion.div 
              key={user.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 flex items-start justify-between"
            >
              <div className="flex gap-4">
                <div className={`p-3 rounded-xl ${user.donationType === 'blood' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                  {user.donationType === 'blood' ? <Droplets /> : <Heart />}
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-lg">{user.name}</h4>
                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <MapPin className="w-3 h-3" />
                    {user.location}
                  </div>
                  <div className="mt-2 inline-block px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-bold">
                    {user.group} Donor
                  </div>
                </div>
              </div>
              <a 
                href={`tel:${user.contact}`}
                className="bg-green-500 text-white p-3 rounded-full hover:bg-green-600 transition shadow-lg shadow-green-100"
              >
                <Phone className="w-5 h-5" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { Heart, Droplets, Users, PhoneCall, ShieldCheck, MapPin, Search as SearchIcon, Activity, Clock, Award, Zap } from 'lucide-react';
import { RegistrationForm } from './components/RegistrationForm';
import { SearchSection } from './components/SearchSection';
import { motion } from 'framer-motion';
import OfflineDetector from './components/OfflineDetector';

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const organs = ['Kidney', 'Liver', 'Heart', 'Cornea', 'Lungs'];

const DonorAvatar = ({ name, color, delay }: { name: string; color: string; delay: number }) => (
  <motion.div
    initial={{ scale: 0 }}
    animate={{ scale: 1 }}
    transition={{ delay, type: 'spring', stiffness: 200 }}
    className={`w-11 h-11 rounded-full border-[3px] border-white ${color} flex items-center justify-center text-white text-xs font-black shadow-lg`}
  >
    {name}
  </motion.div>
);

function App() {
  const [activeTab, setActiveTab] = React.useState<'donate' | 'find'>('find');

  return (
    <OfflineDetector>
      <div className="min-h-screen bg-gray-50 text-slate-900 font-sans">
      {/* Header */}
      <nav className="bg-white/80 backdrop-blur-lg border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-red-500 to-red-700 p-2.5 rounded-xl shadow-lg shadow-red-200">
                <Heart className="text-white w-6 h-6" fill="white" />
              </div>
              <div>
                <h1 className="text-xl font-black text-gray-900 leading-none">LIFE<span className="text-red-600">CONNECT</span></h1>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Blood & Organ Registry</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#how-it-works" className="text-sm font-semibold text-gray-600 hover:text-red-600 transition">How it Works</a>
              <a href="#impact" className="text-sm font-semibold text-gray-600 hover:text-red-600 transition">Our Impact</a>
              <button
                onClick={() => {
                  document.getElementById('action-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-red-600 text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-red-700 transition shadow-lg shadow-red-200"
              >
                🚨 Emergency
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative py-16 md:py-24 overflow-visible">
        {/* Background decorations */}
        <div className="absolute top-0 right-0 -z-10 w-2/5 h-full bg-gradient-to-bl from-red-50 to-transparent rounded-l-[100px] hidden lg:block" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-100/30 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-10 right-20 w-96 h-96 bg-blue-50/50 rounded-full blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Side - Text */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-red-100 text-red-700 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                <Activity className="w-3.5 h-3.5" />
                Saving Lives Every Minute
              </span>
              <h1 className="text-5xl md:text-7xl font-black text-gray-900 leading-[1.05] mb-8">
                Your Small Act, <br />
                <span className="bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent">Their New Beginning.</span>
              </h1>
              <p className="text-lg text-gray-500 mb-10 max-w-lg leading-relaxed">
                Connect directly with those in urgent need. Whether it's a rare blood group or a life-saving organ, LifeConnect bridges the gap between donors and requesters instantly.
              </p>
              <div className="flex flex-wrap gap-4 mb-10">
                <button 
                  onClick={() => {
                    setActiveTab('donate');
                    document.getElementById('action-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-gradient-to-r from-red-600 to-red-500 text-white px-8 py-4 rounded-2xl font-bold hover:from-red-700 hover:to-red-600 transition-all shadow-xl shadow-red-200/60 flex items-center gap-2 group"
                >
                  <Heart className="w-5 h-5 group-hover:fill-white transition" />
                  Become a Donor
                </button>
                <button 
                  onClick={() => {
                    setActiveTab('find');
                    document.getElementById('action-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-white text-gray-900 border-2 border-gray-100 px-8 py-4 rounded-2xl font-bold hover:border-red-200 hover:shadow-lg transition-all flex items-center gap-2"
                >
                  <SearchIcon className="w-5 h-5" />
                  Find a Donor
                </button>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400 font-medium">
                <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-green-500" /> Verified Donors</span>
                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-blue-500" /> Instant Match</span>
                <span className="flex items-center gap-1.5"><Award className="w-4 h-4 text-amber-500" /> 100% Free</span>
              </div>
            </motion.div>

            {/* Right Side - Visual Card Grid */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="relative mt-8 lg:mt-0"
            >
              {/* Main visual card */}
              <div className="relative z-10 bg-white rounded-[32px] shadow-2xl shadow-gray-200/60 border border-gray-100 p-8 overflow-visible">
                {/* Top section - Blood type badges */}
                <div className="mb-6">
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-4">Blood Groups Available</p>
                  <div className="flex flex-wrap gap-2">
                    {bloodGroups.map((bg, i) => (
                      <motion.span
                        key={bg}
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + i * 0.07 }}
                        className={`px-3.5 py-2 rounded-xl text-sm font-bold border-2 transition-colors ${
                          bg === 'O-' ? 'bg-red-600 text-white border-red-600 shadow-lg shadow-red-200' :
                          bg === 'A+' ? 'bg-red-50 text-red-600 border-red-200' :
                          'bg-gray-50 text-gray-700 border-gray-100 hover:border-red-200'
                        }`}
                      >
                        <Droplets className="w-3 h-3 inline mr-1" />{bg}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-dashed border-gray-100 my-6" />

                {/* Organ section */}
                <div className="mb-6">
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-4">Organ Pledges</p>
                  <div className="flex flex-wrap gap-2">
                    {organs.map((org, i) => (
                      <motion.span
                        key={org}
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.6 + i * 0.08 }}
                        className={`px-3.5 py-2 rounded-xl text-sm font-bold border-2 transition-colors ${
                          org === 'Kidney' ? 'bg-blue-50 text-blue-600 border-blue-200' :
                          'bg-gray-50 text-gray-700 border-gray-100 hover:border-blue-200'
                        }`}
                      >
                        <Heart className="w-3 h-3 inline mr-1" />{org}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-dashed border-gray-100 my-6" />

                {/* Active donors bar */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2.5">
                      <DonorAvatar name="JD" color="bg-red-500" delay={0.8} />
                      <DonorAvatar name="AS" color="bg-blue-500" delay={0.9} />
                      <DonorAvatar name="MK" color="bg-green-500" delay={1.0} />
                      <DonorAvatar name="RW" color="bg-purple-500" delay={1.1} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">4,200+ Active Donors</p>
                      <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Ready to help right now</p>
                    </div>
                  </div>
                  <div className="hidden sm:flex items-center gap-1 text-green-500">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider">Live</span>
                  </div>
                </div>
              </div>

              {/* Floating Emergency Badge */}
              <motion.div
                initial={{ opacity: 0, x: 20, y: -20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.5, type: 'spring', stiffness: 150 }}
                className="absolute -top-6 -right-4 md:-right-6 bg-white p-4 md:p-5 rounded-2xl shadow-xl border border-red-100 flex items-center gap-3 z-20"
              >
                <div className="bg-red-100 p-2.5 rounded-xl">
                  <Droplets className="text-red-600 w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Urgent</p>
                  <p className="text-base font-black text-gray-900">O− Needed</p>
                </div>
                <span className="relative flex h-2.5 w-2.5 ml-1">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
                </span>
              </motion.div>

              {/* Floating stat badge - bottom left */}
              <motion.div
                initial={{ opacity: 0, x: -20, y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.7, type: 'spring', stiffness: 150 }}
                className="absolute -bottom-5 -left-4 md:-left-6 bg-white p-4 md:p-5 rounded-2xl shadow-xl border border-green-100 flex items-center gap-3 z-20"
              >
                <div className="bg-green-100 p-2.5 rounded-xl">
                  <Zap className="text-green-600 w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Today</p>
                  <p className="text-base font-black text-gray-900">23 Matched</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Stats Section */}
      <section id="impact" className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-50/40 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-14">
            <p className="text-xs text-red-500 font-bold uppercase tracking-widest mb-2">Our Impact</p>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900">Together, We're Making a Difference</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Lives Saved', value: '12K+', icon: Heart, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-100' },
              { label: 'Blood Donors', value: '8.5K', icon: Droplets, color: 'text-rose-500', bg: 'bg-rose-50', border: 'border-rose-100' },
              { label: 'Organ Pledges', value: '1.2K', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
              { label: 'Hospitals', value: '150+', icon: MapPin, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className={`text-center p-8 rounded-3xl ${stat.bg} border ${stat.border} hover:shadow-lg transition-shadow`}
              >
                <div className={`inline-flex p-4 rounded-2xl bg-white mb-4 ${stat.color} shadow-sm`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <h3 className="text-3xl md:text-4xl font-black text-gray-900 mb-1">{stat.value}</h3>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Interaction Section */}
      <section id="action-section" className="py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">How can we help you today?</h2>
            <div className="inline-flex bg-white p-1.5 rounded-2xl shadow-sm border border-gray-100">
              <button 
                onClick={() => setActiveTab('find')}
                className={`px-8 py-3 rounded-xl font-bold transition ${activeTab === 'find' ? 'bg-red-600 text-white shadow-lg shadow-red-200' : 'text-gray-500 hover:text-gray-800'}`}
              >
                Find a Donor
              </button>
              <button 
                onClick={() => setActiveTab('donate')}
                className={`px-8 py-3 rounded-xl font-bold transition ${activeTab === 'donate' ? 'bg-red-600 text-white shadow-lg shadow-red-200' : 'text-gray-500 hover:text-gray-800'}`}
              >
                Become a Donor
              </button>
            </div>
          </div>

          <motion.div 
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {activeTab === 'find' ? <SearchSection /> : <RegistrationForm />}
          </motion.div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <p className="text-xs text-red-500 font-bold uppercase tracking-widest mb-2">How It Works</p>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">Simple Steps to Save a Life</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Connecting donors and patients should be as simple as a few clicks. Here's how LifeConnect works for you.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                title: 'Register Profile', 
                desc: 'Quickly sign up as a blood or organ donor with your personal details, blood group, and location.',
                icon: ShieldCheck,
                step: '01',
                gradient: 'from-red-500 to-red-600'
              },
              { 
                title: 'Search & Match', 
                desc: 'Those in need can search by specific requirements and find verified, available donors nearby.',
                icon: SearchIcon,
                step: '02',
                gradient: 'from-blue-500 to-blue-600'
              },
              { 
                title: 'Instant Connection', 
                desc: 'Get direct contact information and coordinate the life-saving donation immediately.',
                icon: PhoneCall,
                step: '03',
                gradient: 'from-green-500 to-green-600'
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative group bg-white p-8 rounded-3xl border border-gray-100 hover:shadow-xl transition-all duration-300"
              >
                <div className="text-[100px] font-black text-gray-50 absolute -top-6 right-4 group-hover:text-red-50/80 transition-colors select-none leading-none">
                  {item.step}
                </div>
                <div className="relative z-10">
                  <div className={`w-14 h-14 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg`}>
                    <item.icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-500 leading-relaxed text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-gradient-to-r from-red-600 to-red-500 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 border-4 border-white rounded-full" />
          <div className="absolute bottom-10 right-20 w-60 h-60 border-4 border-white rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 border-4 border-white rounded-full" />
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <Heart className="w-12 h-12 text-white/80 mx-auto mb-6" />
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight">
            Every Drop Counts. Every Organ Matters.
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
            Join thousands of verified donors who are ready to save lives at a moment's notice. Your registration takes just 2 minutes.
          </p>
          <button
            onClick={() => {
              setActiveTab('donate');
              document.getElementById('action-section')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-white text-red-600 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-gray-50 transition shadow-xl shadow-red-900/20 inline-flex items-center gap-2"
          >
            <Heart className="w-5 h-5" />
            Register Now — It's Free
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-br from-red-500 to-red-700 p-2.5 rounded-xl">
                  <Heart className="text-white w-6 h-6" fill="white" />
                </div>
                <div>
                  <h2 className="text-2xl font-black">LIFE<span className="text-red-500">CONNECT</span></h2>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Blood & Organ Registry</p>
                </div>
              </div>
              <p className="text-gray-400 max-w-sm mb-8 leading-relaxed">
                Empowering communities to save lives through seamless connection between donors and those in urgent medical need. Join us in making a real social impact.
              </p>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 rounded-xl bg-gray-800 hover:bg-red-600 flex items-center justify-center transition text-gray-400 hover:text-white text-sm font-bold">f</a>
                <a href="#" className="w-10 h-10 rounded-xl bg-gray-800 hover:bg-red-600 flex items-center justify-center transition text-gray-400 hover:text-white text-sm font-bold">𝕏</a>
                <a href="#" className="w-10 h-10 rounded-xl bg-gray-800 hover:bg-red-600 flex items-center justify-center transition text-gray-400 hover:text-white text-sm font-bold">in</a>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-gray-300 uppercase tracking-widest text-xs">Navigation</h4>
              <ul className="space-y-3.5 text-gray-400 font-medium text-sm">
                <li><a href="#" className="hover:text-red-400 transition">Home</a></li>
                <li><a href="#how-it-works" className="hover:text-red-400 transition">How It Works</a></li>
                <li><a href="#impact" className="hover:text-red-400 transition">Our Impact</a></li>
                <li><a href="#action-section" className="hover:text-red-400 transition">Get Started</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-gray-300 uppercase tracking-widest text-xs">Emergency</h4>
              <ul className="space-y-3.5 text-gray-400 font-medium text-sm">
                <li><a href="tel:911" className="hover:text-red-400 transition flex items-center gap-2"><PhoneCall className="w-3.5 h-3.5" /> Call Emergency</a></li>
                <li><a href="#" className="hover:text-red-400 transition flex items-center gap-2"><MapPin className="w-3.5 h-3.5" /> Hospital Partners</a></li>
                <li><a href="#" className="hover:text-red-400 transition flex items-center gap-2"><Droplets className="w-3.5 h-3.5" /> Blood Banks</a></li>
                <li><a href="#" className="hover:text-red-400 transition flex items-center gap-2"><ShieldCheck className="w-3.5 h-3.5" /> FAQ</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-800/80 flex flex-col md:flex-row justify-between gap-4 text-xs text-gray-500 font-medium">
            <p>© 2025 LifeConnect Social Impact Initiative. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition">Privacy Policy</a>
              <a href="#" className="hover:text-white transition">Terms of Service</a>
              <a href="#" className="hover:text-white transition">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
    </OfflineDetector>
  );
}

export default App;

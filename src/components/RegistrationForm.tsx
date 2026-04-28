import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAppStore, User } from '../store';
import { Heart, Droplets, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const schema = z.object({
  name: z.string().min(2, 'Name is too short'),
  donationType: z.enum(['blood', 'organ']),
  group: z.string().min(1, 'Please select type'),
  location: z.string().min(2, 'Location is required'),
  contact: z.string().min(5, 'Valid contact is required'),
});

type FormData = z.infer<typeof schema>;

export const RegistrationForm = () => {
  const [step, setStep] = React.useState(1);
  const [isSuccess, setIsSuccess] = React.useState(false);
  const addUser = useAppStore((state) => state.addUser);

  const { register, handleSubmit, watch, formState: { errors }, setValue } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      donationType: 'blood'
    }
  });

  const selectedType = watch('donationType');

  const onSubmit = (data: FormData) => {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      ...data,
      type: 'donor',
      status: 'available'
    };
    addUser(newUser);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-8 rounded-2xl shadow-xl text-center"
      >
        <div className="flex justify-center mb-4">
          <CheckCircle2 className="w-16 h-16 text-green-500" />
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">Registration Successful!</h3>
        <p className="text-gray-600 mb-6">Thank you for joining our mission to save lives.</p>
        <button 
          onClick={() => setIsSuccess(false)}
          className="bg-red-600 text-white px-6 py-2 rounded-full hover:bg-red-700 transition"
        >
          Register Another
        </button>
      </motion.div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800">Become a Donor</h2>
        <p className="text-gray-500">Every donation counts. Start your journey here.</p>
        <div className="flex gap-2 mt-4">
          {[1, 2, 3].map((s) => (
            <div 
              key={s} 
              className={`h-2 flex-1 rounded-full transition-colors ${s <= step ? 'bg-red-500' : 'bg-gray-100'}`}
            />
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className="space-y-4"
            >
              <label className="block text-sm font-medium text-gray-700">What do you want to donate?</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setValue('donationType', 'blood')}
                  className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
                    selectedType === 'blood' ? 'border-red-500 bg-red-50 text-red-700' : 'border-gray-200 hover:border-red-200'
                  }`}
                >
                  <Droplets className={selectedType === 'blood' ? 'text-red-500' : 'text-gray-400'} />
                  <span className="font-semibold">Blood</span>
                </button>
                <button
                  type="button"
                  onClick={() => setValue('donationType', 'organ')}
                  className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
                    selectedType === 'organ' ? 'border-red-500 bg-red-50 text-red-700' : 'border-gray-200 hover:border-red-200'
                  }`}
                >
                  <Heart className={selectedType === 'organ' ? 'text-red-500' : 'text-gray-400'} />
                  <span className="font-semibold">Organ</span>
                </button>
              </div>
              <button 
                type="button" 
                onClick={() => setStep(2)}
                className="w-full bg-red-600 text-white py-3 rounded-xl font-bold hover:bg-red-700 transition shadow-lg shadow-red-200"
              >
                Next Step
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  {...register('name')}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition"
                  placeholder="Enter your name"
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {selectedType === 'blood' ? 'Blood Group' : 'Organ Type'}
                </label>
                <select
                  {...register('group')}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition"
                >
                  <option value="">Select Type</option>
                  {selectedType === 'blood' ? (
                    ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(g => <option key={g} value={g}>{g}</option>)
                  ) : (
                    ['Kidney', 'Liver', 'Heart', 'Cornea', 'Lungs'].map(o => <option key={o} value={o}>{o}</option>)
                  )}
                </select>
                {errors.group && <p className="text-red-500 text-xs mt-1">{errors.group.message}</p>}
              </div>
              <div className="flex gap-4">
                <button 
                  type="button" 
                  onClick={() => setStep(1)}
                  className="flex-1 border border-gray-300 text-gray-600 py-3 rounded-xl font-bold hover:bg-gray-50 transition"
                >
                  Back
                </button>
                <button 
                  type="button" 
                  onClick={() => setStep(3)}
                  className="flex-2 w-full bg-red-600 text-white py-3 rounded-xl font-bold hover:bg-red-700 transition shadow-lg shadow-red-200"
                >
                  Next Step
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location (City)</label>
                <input
                  {...register('location')}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition"
                  placeholder="e.g. New York"
                />
                {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Contact Number</label>
                <input
                  {...register('contact')}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition"
                  placeholder="Your phone number"
                />
                {errors.contact && <p className="text-red-500 text-xs mt-1">{errors.contact.message}</p>}
              </div>
              <div className="flex gap-4">
                <button 
                  type="button" 
                  onClick={() => setStep(2)}
                  className="flex-1 border border-gray-300 text-gray-600 py-3 rounded-xl font-bold hover:bg-gray-50 transition"
                >
                  Back
                </button>
                <button 
                  type="submit"
                  className="flex-2 w-full bg-red-600 text-white py-3 rounded-xl font-bold hover:bg-red-700 transition shadow-lg shadow-red-200"
                >
                  Submit Registration
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </div>
  );
};

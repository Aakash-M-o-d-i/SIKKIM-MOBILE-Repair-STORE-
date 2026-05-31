import React, { useState } from 'react';

export default function BookingModal({ isOpen, onClose }) {
  const [step, setStep] = useState(2);
  const [formData, setFormData] = useState({
    deviceType: 'smartphone',
    brand: '',
    problem: '',
    name: '',
    phone: '',
    date: ''
  });

  if (!isOpen) return null;

  const devices = [
    { id: 'smartphone', label: 'Smartphone', icon: 'smartphone' }
  ];

  const brands = {
    smartphone: ['Apple', 'Samsung', 'Google', 'OnePlus', 'Xiaomi', 'Other']
  };

  const problems = [
    { id: 'screen', label: 'Shattered Screen' },
    { id: 'battery', label: 'Battery Degraded' },
    { id: 'port', label: 'Charging Port Malfunction' },
    { id: 'water', label: 'Liquid/Water Exposure' },
    { id: 'software', label: 'OS & Software Corruptions' },
    { id: 'other', label: 'Other / Not Listed' }
  ];

  const handleSelectDevice = (type) => {
    setFormData({ ...formData, deviceType: type, brand: '', problem: '' });
    setStep(2);
  };

  const handleSelectBrand = (brand) => {
    setFormData({ ...formData, brand });
    setStep(3);
  };

  const handleSelectProblem = (prob) => {
    setFormData({ ...formData, problem: prob });
    setStep(4);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date) {
      alert("Please specify name, phone, and date!");
      return;
    }

    // Dynamic WhatsApp message formatting
    const deviceLabel = devices.find(d => d.id === formData.deviceType)?.label || formData.deviceType;
    const problemLabel = problems.find(p => p.id === formData.problem)?.label || formData.problem;

    const messageText = `Hello Sikkim Mobile Store! I want to repair my device. Here are my booking details:
- Name: ${formData.name}
- Phone: ${formData.phone}
- Preferred Date: ${formData.date}
- Device: ${formData.brand} (${deviceLabel})
- Issue: ${problemLabel}`;

    const encodedText = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/917029497753?text=${encodedText}`;

    // Redirect user to WhatsApp in a new window/tab
    window.open(whatsappUrl, '_blank');

    setStep(5);
  };

  const resetEstimator = () => {
    setFormData({
      deviceType: 'smartphone',
      brand: '',
      problem: '',
      name: '',
      phone: '',
      date: ''
    });
    setStep(2);
    onClose();
  };

  const selectedProblemObj = problems.find(p => p.id === formData.problem);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 select-none">
      {/* Backdrop */}
      <div 
        onClick={resetEstimator}
        className="absolute inset-0 bg-black/85 backdrop-blur-sm transition-opacity duration-300"
      />

      {/* Estimator Dialog */}
      <div className="relative w-full max-w-2xl bg-[#131313] border-4 border-secondary-fixed p-8 brutal-shadow-neon z-10 text-white view-enter view-enter-active">
        
        {/* Close Button */}
        <button 
          onClick={resetEstimator}
          className="absolute top-4 right-4 text-zinc-400 hover:text-secondary-fixed p-1 transition-colors"
        >
          <span className="material-symbols-outlined !text-3xl">close</span>
        </button>

        {/* Step Indicator */}
        <div className="flex gap-2 mb-8 select-none">
          {[2, 3, 4, 5].map((s) => (
            <div 
              key={s} 
              className={`h-2 flex-grow transition-all duration-300 ${
                step >= s ? 'bg-secondary-fixed' : 'bg-zinc-800'
              }`}
            />
          ))}
        </div>

        {/* STEP 1: Device Choice */}
        {step === 1 && (
          <div>
            <span className="text-secondary-fixed font-label-bold text-xs uppercase tracking-widest block mb-2">STEP 01/04</span>
            <h3 className="font-display font-black text-3xl uppercase italic mb-8">SELECT DEVICE CATEGORY</h3>
            <div className="grid grid-cols-2 gap-4">
              {devices.map((dev) => (
                <button
                  key={dev.id}
                  onClick={() => handleSelectDevice(dev.id)}
                  className="border-4 border-white p-6 bg-black flex flex-col items-center gap-4 hover:border-secondary-fixed hover:bg-secondary-fixed hover:text-black group transition-all"
                >
                  <span className="material-symbols-outlined !text-[56px] text-secondary-fixed group-hover:text-black transition-colors">
                    {dev.icon}
                  </span>
                  <span className="font-display font-black text-sm uppercase tracking-wider">{dev.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: Brand Choice */}
        {step === 2 && (
          <div>
            <span className="text-secondary-fixed font-label-bold text-xs uppercase tracking-widest block mb-2">STEP 01/03</span>
            <h3 className="font-display font-black text-3xl uppercase italic mb-8">SELECT BRAND / OEM</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {brands[formData.deviceType]?.map((brand) => (
                <button
                  key={brand}
                  onClick={() => handleSelectBrand(brand)}
                  className="border-4 border-white py-4 px-6 bg-black hover:border-secondary-fixed hover:bg-secondary-fixed hover:text-black font-display font-black text-sm uppercase tracking-wider transition-all"
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 3: Issue choice */}
        {step === 3 && (
          <div>
            <span className="text-secondary-fixed font-label-bold text-xs uppercase tracking-widest block mb-2">STEP 02/03</span>
            <h3 className="font-display font-black text-3xl uppercase italic mb-8">IDENTIFY PROBLEM</h3>
            <div className="space-y-3">
              {problems.map((prob) => (
                <button
                  key={prob.id}
                  onClick={() => handleSelectProblem(prob.id)}
                  className="w-full border-4 border-white p-4 bg-black flex justify-between items-center hover:border-secondary-fixed hover:bg-secondary-fixed hover:text-black transition-all group"
                >
                  <span className="font-display font-black uppercase text-sm">{prob.label}</span>
                </button>
              ))}
            </div>
            <button 
              onClick={() => setStep(2)}
              className="mt-8 text-zinc-400 hover:text-white font-label-bold flex items-center gap-2 uppercase text-xs"
            >
              <span className="material-symbols-outlined">arrow_back</span> Back
            </button>
          </div>
        )}

        {/* STEP 4: Personal Info & Scheduling */}
        {step === 4 && (
          <form onSubmit={handleSubmit}>
            <span className="text-secondary-fixed font-label-bold text-xs uppercase tracking-widest block mb-2">STEP 03/03</span>
            <h3 className="font-display font-black text-3xl uppercase italic mb-8">CONFIRM DETAILS</h3>
            
            {/* Device Info Summary Badge */}
            <div className="bg-black border-4 border-secondary-fixed p-6 mb-8">
              <p className="text-xs text-zinc-400 uppercase tracking-widest">SELECTED DEVICE DETAILS</p>
              <h4 className="font-display font-black text-lg text-white uppercase mt-1">
                {formData.brand} • {selectedProblemObj?.label}
              </h4>
            </div>

            {/* Inputs */}
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-display font-bold uppercase text-xs tracking-wider">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full bg-black border-2 border-zinc-700 p-3 font-label-bold uppercase text-white focus:outline-none focus:border-secondary-fixed"
                    placeholder="Enter name"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-display font-bold uppercase text-xs tracking-wider">Contact Number</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full bg-black border-2 border-zinc-700 p-3 font-label-bold uppercase text-white focus:outline-none focus:border-secondary-fixed"
                    placeholder="Enter phone"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="font-display font-bold uppercase text-xs tracking-wider">Select Preferred Date</label>
                <input
                  type="date"
                  name="date"
                  required
                  value={formData.date}
                  onChange={handleInputChange}
                  className="w-full bg-black border-2 border-zinc-700 p-3 font-label-bold uppercase text-white focus:outline-none focus:border-secondary-fixed"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-between items-center mt-8">
              <button 
                type="button"
                onClick={() => setStep(3)}
                className="text-zinc-400 hover:text-white font-label-bold flex items-center gap-2 uppercase text-xs"
              >
                <span className="material-symbols-outlined">arrow_back</span> Back
              </button>
              <button 
                type="submit"
                className="bg-secondary-fixed text-black border-2 border-black px-8 py-3 font-display font-black text-sm uppercase hover:bg-white transition-all active:translate-y-1"
              >
                CONFIRM RESERVATION
              </button>
            </div>
          </form>
        )}

        {/* STEP 5: Success Dialog */}
        {step === 5 && (
          <div className="text-center py-8">
            <span className="material-symbols-outlined text-[96px] text-secondary-fixed animate-pulse mb-6">
              check_circle
            </span>
            <h3 className="font-display font-black text-4xl uppercase italic mb-4">RESERVATION SECURED</h3>
            <p className="text-zinc-400 font-body max-w-md mx-auto mb-8 uppercase text-sm leading-relaxed">
              Excellent choice, <span className="text-white font-bold">{formData.name}</span>. Your ticket has been logged for <span className="text-white font-bold">{formData.date}</span>. Our expert technicians will reach out shortly at <span className="text-white font-bold">{formData.phone}</span>.
            </p>
            <button
              onClick={resetEstimator}
              className="bg-secondary-fixed text-black border-2 border-black px-10 py-4 font-display font-black uppercase text-sm hover:bg-white transition-colors brutal-shadow-white"
            >
              RETURN TO SITE
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

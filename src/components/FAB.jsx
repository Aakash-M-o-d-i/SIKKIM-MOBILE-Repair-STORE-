import React, { useState } from 'react';

export default function FAB() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'assistant', text: 'HELLO! I AM YOUR SIKKIM MOBILE STORE DIAGNOSTICS BOT. WE DO ALL TYPES OF MOBILE REPAIRING, ACCESSORIES, AND MOBILE SALE. HOW CAN I SALVAGE YOUR HARDWARE TODAY?' }
  ]);

  const presetQuestions = [
    { q: 'Where are you located?', a: 'WE ARE LOCATED AT NH10, OPP BSNL EXCHANGE OFFICE, GANGTOK, SIKKIM 737101. DROP IN FOR IMMEDIATE WALK-IN RESTORATIONS OR CALL +91 7029497753!' },
    { q: 'Do you use genuine OEM parts?', a: 'ABSOLUTELY. EVERY SCREEN, BATTERY, AND CHIP REPLACEMENT IN SIKKIM MOBILE STORE USES 100% CERTIFIED ORIGINAL OEM PARTS.' },
    { q: 'What is your warranty coverage?', a: 'WE STAND BY OUR DURABILITY. EVERY COMPONENT REPLACEMENT COMES SECURED WITH A 90-DAY COMPREHENSIVE WARRANTY.' },
    { q: 'How long does a screen swap take?', a: 'SPEED IS OUR METRIC. SMARTPHONE SCREEN REPLACEMENTS ARE TYPICALLY OPTIMIZED AND TESTING COMPLETED IN UNDER 60 MINUTES.' }
  ];

  const handleQuestionTap = (questionObj) => {
    // Add user question
    const updated = [
      ...messages,
      { sender: 'user', text: questionObj.q.toUpperCase() }
    ];
    setMessages(updated);

    // Trigger animated assistant reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { sender: 'assistant', text: questionObj.a }
      ]);
    }, 400);
  };

  return (
    <>
      {/* Floating Action Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 bg-secondary-fixed text-black w-16 h-16 sm:w-20 sm:h-20 shadow-2xl flex items-center justify-center hover:scale-110 active:translate-y-1 transition-all z-40 border-4 border-white select-none"
        aria-label="Open Diagnostics Assistant"
      >
        <span className="material-symbols-outlined !text-[32px] sm:!text-[40px] text-black">
          {isOpen ? 'close' : 'support_agent'}
        </span>
      </button>

      {/* Support Drawer Dialog */}
      {isOpen && (
        <div className="fixed bottom-28 right-8 z-40 max-w-sm w-full bg-[#131313] border-4 border-secondary-fixed brutal-shadow-neon text-white p-6 select-none flex flex-col h-[450px] view-enter view-enter-active">
          {/* Header */}
          <div className="pb-4 border-b-2 border-zinc-800 flex items-center gap-3">
            <div className="w-4 h-4 rounded-full bg-secondary-fixed animate-ping" />
            <h4 className="font-display font-black tracking-widest text-sm uppercase text-secondary-fixed italic">
              CORE TROUBLESHOOTER
            </h4>
          </div>

          {/* Chat Window */}
          <div className="flex-grow overflow-y-auto my-4 space-y-4 hide-scrollbar">
            {messages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div className={`p-3 max-w-[85%] border-2 text-xs font-label-bold uppercase ${
                  msg.sender === 'user' 
                    ? 'bg-secondary-fixed text-black border-black brutal-shadow-white' 
                    : 'bg-black text-white border-zinc-700'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Preset Choices */}
          <div className="border-t-2 border-zinc-800 pt-4 space-y-2">
            <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-2">QUICK ASSISTANCE SELECTOR:</p>
            <div className="grid grid-cols-2 gap-2">
              {presetQuestions.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuestionTap(item)}
                  className="bg-black hover:bg-secondary-fixed hover:text-black border-2 border-zinc-700 hover:border-black py-2 px-3 text-left text-[10px] font-black uppercase text-zinc-300 hover:text-black transition-colors truncate"
                  title={item.q}
                >
                  {item.q}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

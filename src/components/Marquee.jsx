import React from 'react';

export default function Marquee({ textItems, bgColor = 'bg-secondary-fixed', textColor = 'text-black', borderStyle = 'border-y-4 border-black' }) {
  const items = [...textItems, ...textItems, ...textItems];

  return (
    <section className={`${bgColor} py-4 overflow-hidden ${borderStyle} select-none`}>
      <div className="flex whitespace-nowrap animate-marquee">
        <div className="flex gap-16 items-center font-display font-black text-xl sm:text-3xl uppercase italic tracking-wider">
          {items.map((text, index) => (
            <span key={index} className={`flex items-center gap-6 ${textColor}`}>
              <span>{text}</span>
              <span className="material-symbols-outlined text-2xl sm:text-3xl text-black">star</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

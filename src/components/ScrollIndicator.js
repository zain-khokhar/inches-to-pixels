'use client';

export default function ScrollIndicator() {
  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const contentSection = document.getElementById('content-section');
    if (contentSection) {
      contentSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <button
      onClick={handleClick}
      className="flex flex-col items-center gap-3 cursor-pointer select-none mt-10 group"
      aria-label="Scroll down to see more content"
    >
      <span className="text-slate-500 text-sm group-hover:text-slate-700 transition-colors">
        Learn More
      </span>
      
      {/* Arrow with premium neon glow */}
      <div 
        className="w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300"
        style={{
          background: 'linear-gradient(135deg, #0891b2 0%, #a855f7 100%)',
          boxShadow: '0 0 20px rgba(8, 145, 178, 0.4), 0 0 40px rgba(168, 85, 247, 0.2), 0 0 60px rgba(8, 145, 178, 0.1)',
        }}
      >
        <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center group-hover:bg-slate-50 transition-colors">
          <svg 
            className="w-6 h-6 text-cyan-600 group-hover:text-cyan-700 transition-colors"
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M19 14l-7 7m0 0l-7-7m7 7V3" 
            />
          </svg>
        </div>
      </div>
    </button>
  );
}

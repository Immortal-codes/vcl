import React from "react";

const ComingSoon = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f5f6f8] text-[#1f2937]">
      
      {/* Background Image with overlay */}
      <div className="absolute inset-0">
        <img 
          src="/src/images/narshingbhagwan.jpg" 
          alt="Narshing Bhagwan" 
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#f5f6f8]/90 to-[#ffffff]/50" />
      </div>
      
      {/* Outer Glow Aura */}
      <div className="relative flex items-center justify-center z-10">

        {/* Soft radial glow - light version */}
        <div className="absolute w-[400px] h-[400px] rounded-full bg-[#fb923c] opacity-20 blur-3xl animate-pulse" />

        {/* Card */}
        <div className="relative z-10 backdrop-blur-md bg-[#ffffff]/90 border border-[#e5e7eb] rounded-3xl p-10 shadow-[0_20px_60px_rgba(0,0,0,0.1)] transform hover:scale-[1.02] transition-all duration-500">

          {/* Narshing Bhagwan Image */}
          <div className="flex justify-center mb-6">
            <img 
              src="/src/images/narshingbhagwan.jpg" 
              alt="Narshing Bhagwan" 
              className="w-24 h-24 rounded-full object-cover shadow-lg border-4 border-[#fb923c]/20 animate-float"
            />
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-semibold text-center tracking-wide text-[#1f2937]">
            Coming Soon
          </h1>

          {/* Subtitle */}
          <p className="mt-4 text-center text-[#6b7280] text-sm md:text-base max-w-md">
            A space for spiritual growth and deeper consciousness is being
            prepared. Stay tuned.
          </p>

          {/* Divider */}
          <div className="my-6 h-px bg-[#e5e7eb]" />

          {/* Footer Text */}
          <p className="text-center text-xs text-[#9ca3af] tracking-widest uppercase font-medium">
            Spiritual Wisdom in Progress
          </p>
        </div>
      </div>

      {/* Floating Animation */}
      <style>
        {`
          @keyframes float {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-12px);
            }
          }

          .animate-float {
            animation: float 4s ease-in-out infinite;
          }
        `}
      </style>
    </div>
  );
};

export default ComingSoon;

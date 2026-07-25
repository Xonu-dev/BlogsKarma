export default function HeroBanner() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #3d1f0a 0%, #7c3d12 40%, #a5540c 70%, #c47a2a 100%)',
      }}
    >
      {/* Decorative leaf pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="leaf-pattern" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <circle cx="40" cy="40" r="1.5" fill="white" />
              <circle cx="10" cy="10" r="1" fill="white" />
              <circle cx="70" cy="70" r="1" fill="white" />
              <circle cx="70" cy="10" r="1" fill="white" />
              <circle cx="10" cy="70" r="1" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#leaf-pattern)" />
        </svg>
      </div>

      {/* Decorative circles */}
      <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/5" />
      <div className="absolute -bottom-10 -left-10 w-60 h-60 rounded-full bg-white/5" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 text-center">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 mb-8">
          <span className="w-2 h-2 rounded-full bg-amber-300 animate-pulse" />
          <span className="text-amber-200 text-xs font-semibold tracking-widest uppercase">
            100% Ayurvedic Treatment
          </span>
        </div>

        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-white font-bold leading-tight mb-6">
          Ancient Wisdom for
          <br />
          <span className="text-amber-300">Modern Healing</span>
        </h1>

        <p className="text-amber-100/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          Explore our collection of in-depth articles on Ayurvedic kidney treatment, holistic wellness, and the healing power of nature — written by Dr. Puneet Dhawan and the experts at Karma Ayurveda.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4 text-sm text-amber-200/60">
          <span className="flex items-center gap-1.5">
            <span className="w-1 h-1 rounded-full bg-amber-400/60" />
            Kidney Health
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1 h-1 rounded-full bg-amber-400/60" />
            Diabetes Care
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1 h-1 rounded-full bg-amber-400/60" />
            Joint Wellness
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1 h-1 rounded-full bg-amber-400/60" />
            Liver Health
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1 h-1 rounded-full bg-amber-400/60" />
            Panchakarma
          </span>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0 60V30C240 0 480 60 720 30C960 0 1200 60 1440 30V60H0Z" fill="#faf8f4" />
        </svg>
      </div>
    </section>
  );
}

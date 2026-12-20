import React from 'react';
import { Flame, MapPin, ArrowRight, ShieldCheck, Clock, ExternalLink } from 'lucide-react';
import { RestaurantLocation } from '../types/restaurant';

interface HeroProps {
  locations: RestaurantLocation[];
  selectedLocation: RestaurantLocation;
  onSelectLocation: (location: RestaurantLocation) => void;
  onOpenLocationModal: () => void;
  onNavigateToMenu: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  locations,
  selectedLocation,
  onSelectLocation,
  onOpenLocationModal,
  onNavigateToMenu,
}) => {
  return (
    <section id="hero" className="relative overflow-hidden bg-[#09090b] pt-6 pb-16 md:py-20 border-b border-neutral-800">
      {/* Ambient fire background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-red-600/15 via-orange-600/10 to-transparent blur-3xl pointer-events-none -z-0" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-red-700/10 rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Brand, Pitch & Fast Action (7 cols) */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            {/* Unboxed clean metadata kicker */}
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-orange-400 uppercase">
              <span className="flex items-center gap-1.5 bg-red-950/80 border border-red-800/60 px-3 py-1 rounded text-red-300">
                <Flame className="w-4 h-4 text-orange-500 fill-orange-500 animate-pulse" />
                Live Charcoal & Spit Fire
              </span>
              <span className="text-neutral-600">·</span>
              <span className="text-neutral-400">100% Halal Columbus, OH</span>
            </div>

            {/* Display Headline with balanced wrap */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-display leading-[1.1] text-balance">
              Real Flame-Roasted <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-amber-400 drop-shadow-sm">
                Shawarma & Arabi Meals
              </span>
            </h1>

            {/* Body Copy */}
            <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
              Thinly sliced chicken and beef slow-roasted on vertical rotisserie spits over authentic fire embers. 
              Folded hot in saj flatbread with whipped Lebanese garlic toum, pickles, and golden fries across 
              our 3 Columbus locations.
            </p>

            {/* Hero Quick Location Selector Banner (Turn 1 Preference & 1-Click Ordering) */}
            <div className="bg-[#141418] border border-neutral-800/90 rounded-xl p-4 sm:p-5 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 rounded-bl-full pointer-events-none" />
              
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                  <h2 className="text-sm font-bold uppercase tracking-wide text-neutral-200">
                    Choose Location & Order in 1 Click
                  </h2>
                </div>
                <span className="text-xs text-neutral-400 hidden sm:inline">Pick a store to start</span>
              </div>

              {/* 3 Location Quick Radio Cards in Hero */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {locations.map((loc) => {
                  const isSelected = loc.id === selectedLocation.id;
                  return (
                    <div
                      key={loc.id}
                      onClick={() => onSelectLocation(loc)}
                      className={`cursor-pointer rounded-lg p-3 transition-all flex flex-col justify-between border ${
                        isSelected
                          ? 'bg-gradient-to-b from-red-950/70 to-neutral-900 border-red-600 shadow-md shadow-red-950/40 ring-1 ring-red-500/50'
                          : 'bg-neutral-900/80 border-neutral-800 hover:border-neutral-700 hover:bg-neutral-800/60'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <span className={`text-xs font-bold truncate ${isSelected ? 'text-white' : 'text-neutral-300'}`}>
                            {loc.name.replace('Shawarma Taj - ', '')}
                          </span>
                          {loc.orderUrl ? (
                            <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-950/50 px-1.5 py-0.2 rounded border border-emerald-800/40">
                              Online
                            </span>
                          ) : (
                            <span className="text-[10px] font-semibold text-amber-400 bg-amber-950/50 px-1.5 py-0.2 rounded border border-amber-800/40">
                              Saraga
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-neutral-400 truncate mb-2">
                          {loc.street}
                        </p>
                      </div>

                      {loc.orderUrl ? (
                        <a
                          href={loc.orderUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className={`mt-2 w-full py-1.5 px-2 rounded text-center text-xs font-bold flex items-center justify-center gap-1 transition-colors ${
                            isSelected
                              ? 'bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white shadow-sm'
                              : 'bg-neutral-800 hover:bg-neutral-700 text-neutral-200'
                          }`}
                        >
                          <span>Order 1-Click</span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                      ) : (
                        <a
                          href={`tel:${loc.phone}`}
                          onClick={(e) => e.stopPropagation()}
                          className="mt-2 w-full py-1.5 px-2 rounded text-center text-xs font-medium bg-neutral-800 hover:bg-neutral-700 text-neutral-300 flex items-center justify-center gap-1 transition-colors"
                        >
                          <span>Call: {loc.phone.replace('(614) ', '')}</span>
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Bottom Quick Action Strip */}
              <div className="mt-4 pt-3 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-400">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                  <span>Current: <strong className="text-white">{selectedLocation.name.replace('Shawarma Taj - ', '')}</strong> · {selectedLocation.hours}</span>
                </div>
                
                <button
                  onClick={onNavigateToMenu}
                  className="text-red-400 hover:text-red-300 font-semibold inline-flex items-center gap-1 group transition-colors"
                >
                  <span>Explore Menu & Prices</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Quality & Halal Trust Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs">
              <div className="flex items-center gap-2 p-2.5 rounded-lg bg-neutral-900/60 border border-neutral-800/80">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <div className="font-semibold text-white">100% Halal</div>
                  <div className="text-[11px] text-neutral-400">Hand-Slaughtered</div>
                </div>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-lg bg-neutral-900/60 border border-neutral-800/80">
                <Flame className="w-4 h-4 text-orange-500 shrink-0" />
                <div>
                  <div className="font-semibold text-white">Real Flame</div>
                  <div className="text-[11px] text-neutral-400">Spit-Roasted Daily</div>
                </div>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-lg bg-neutral-900/60 border border-neutral-800/80">
                <MapPin className="w-4 h-4 text-red-500 shrink-0" />
                <div>
                  <div className="font-semibold text-white">3 Locations</div>
                  <div className="text-[11px] text-neutral-400">Columbus & Westerville</div>
                </div>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-lg bg-neutral-900/60 border border-neutral-800/80">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <div>
                  <div className="font-semibold text-white">Fast Pickup</div>
                  <div className="text-[11px] text-neutral-400">Hot & Fresh in 15m</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Showcase (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-900 shadow-2xl shadow-red-950/40 group">
              {/* Flame spit rotisserie image */}
              <div className="aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/5] relative overflow-hidden">
                <img
                  src="/src/assets/images/hero_flame_shawarma_1797741514486.jpg"
                  alt="Shawarma Taj rotating spit over live charcoal flames"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Measured gradient scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />

                {/* Fire Glow Overlay */}
                <div className="absolute -bottom-10 left-0 right-0 h-40 bg-gradient-to-t from-red-600/30 to-transparent pointer-events-none" />
                
                {/* On-Image Floating Card */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#121215]/90 backdrop-blur-md border border-neutral-700/60 text-white">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5 fill-amber-400" />
                      Signature Spit Roast
                    </span>
                    <span className="text-xs font-mono tabular-nums text-neutral-300">Fresh Every 15 Min</span>
                  </div>
                  <p className="text-xs text-neutral-300 leading-snug">
                    Marinated for 24 hours with cardamom, cloves, sumac & pure olive oil. Shaved right off the fiery spit into your wrap.
                  </p>
                </div>
              </div>
            </div>

            {/* Ember decorative backdrop accent */}
            <div className="absolute -bottom-6 -left-6 w-36 h-36 bg-gradient-to-tr from-red-600/20 to-orange-500/20 rounded-full blur-2xl pointer-events-none" />
          </div>

        </div>
      </div>
    </section>
  );
};

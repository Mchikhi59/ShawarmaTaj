import React from 'react';
import { MapPin, Phone, Clock, ExternalLink, Navigation, CheckCircle2, Flame, AlertCircle } from 'lucide-react';
import { RestaurantLocation } from '../types/restaurant';

interface LocationsSectionProps {
  locations: RestaurantLocation[];
  selectedLocation: RestaurantLocation;
  onSelectLocation: (location: RestaurantLocation) => void;
  onNavigateToMenu: () => void;
}

export const LocationsSection: React.FC<LocationsSectionProps> = ({
  locations,
  selectedLocation,
  onSelectLocation,
  onNavigateToMenu,
}) => {
  return (
    <section id="locations" className="py-16 md:py-24 bg-[#0c0c0e] border-b border-neutral-800 relative">
      {/* Background fire glow subtle accents */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-orange-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/70 border border-red-800/60 text-xs font-semibold text-red-300 uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5 text-red-400" />
            Greater Columbus, Ohio
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-display tracking-tight text-balance">
            Our Three Locations
          </h2>
          <p className="mt-3 text-base sm:text-lg text-neutral-400 max-w-2xl mx-auto">
            Select your preferred Shawarma Taj store to order online with 1 click, get live GPS driving directions, or call ahead for fresh pickup.
          </p>
        </div>

        {/* 3 Location Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {locations.map((loc) => {
            const isSelected = loc.id === selectedLocation.id;
            const hasOrderUrl = Boolean(loc.orderUrl);

            return (
              <div
                key={loc.id}
                className={`relative rounded-2xl flex flex-col justify-between transition-all duration-300 overflow-hidden ${
                  isSelected
                    ? 'bg-[#151519] border-2 border-red-500/80 shadow-2xl shadow-red-950/50 -translate-y-1 ring-1 ring-red-500/30'
                    : 'bg-[#121215] border border-neutral-800 hover:border-neutral-700 hover:bg-[#16161a] hover:-translate-y-0.5'
                }`}
              >
                {/* Top Badge Strip */}
                <div className="p-6 pb-4">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded ${
                        hasOrderUrl
                          ? 'bg-emerald-950/70 text-emerald-300 border border-emerald-800/50'
                          : 'bg-amber-950/70 text-amber-300 border border-amber-800/50'
                      }`}
                    >
                      {loc.badge}
                    </span>

                    {isSelected ? (
                      <span className="flex items-center gap-1 text-xs font-semibold text-red-400 bg-red-950/60 px-2 py-0.5 rounded border border-red-800/40">
                        <CheckCircle2 className="w-3.5 h-3.5 text-red-400" />
                        Selected Store
                      </span>
                    ) : (
                      <button
                        onClick={() => onSelectLocation(loc)}
                        className="text-xs text-neutral-400 hover:text-white transition-colors cursor-pointer"
                      >
                        Set as Active
                      </button>
                    )}
                  </div>

                  {/* Location Title & Description */}
                  <h3 className="text-xl sm:text-2xl font-bold text-white font-display mb-1">
                    {loc.name.replace('Shawarma Taj - ', '')}
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed mb-4">
                    {loc.description}
                  </p>

                  {/* Contact & Hours Info */}
                  <div className="space-y-2.5 text-xs text-neutral-300 pt-2 border-t border-neutral-800/80">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-white">{loc.street}</div>
                        <div className="text-neutral-400">{loc.city}, {loc.state} {loc.zip}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                      <span>{loc.hours}</span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-neutral-400 shrink-0" />
                      <a
                        href={`tel:${loc.phone}`}
                        className="hover:text-red-400 transition-colors underline-offset-2 hover:underline"
                      >
                        {loc.phone}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Bottom Actions Area */}
                <div className="p-6 pt-0 mt-auto">
                  <div className="space-y-2.5 pt-4 border-t border-neutral-800/80">
                    {/* Primary 1-Click Ordering CTA */}
                    {hasOrderUrl ? (
                      <a
                        href={loc.orderUrl!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3 px-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-red-600 via-orange-600 to-amber-600 hover:from-red-500 hover:to-orange-500 shadow-lg shadow-red-950/40 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
                      >
                        <Flame className="w-4 h-4 fill-white" />
                        <span>Order Online (1-Click)</span>
                        <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                      </a>
                    ) : (
                      <div className="space-y-2">
                        <a
                          href={`tel:${loc.phone}`}
                          className="w-full py-3 px-4 rounded-xl font-bold text-sm text-white bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 flex items-center justify-center gap-2 transition-all"
                        >
                          <Phone className="w-4 h-4 text-amber-400" />
                          <span>Call Ahead to Order</span>
                        </a>
                        <p className="text-[11px] text-center text-neutral-400">
                          Walk-in ordering at Saraga counter or phone pickup.
                        </p>
                      </div>
                    )}

                    {/* Secondary Action Buttons */}
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <a
                        href={loc.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2 px-3 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-xs text-neutral-300 font-medium flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <Navigation className="w-3.5 h-3.5 text-neutral-400" />
                        <span>Directions</span>
                      </a>

                      <button
                        onClick={() => {
                          onSelectLocation(loc);
                          onNavigateToMenu();
                        }}
                        className="py-2 px-3 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-xs text-neutral-300 font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <span>View Menu</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Informative Location Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-red-950/40 via-neutral-900 to-amber-950/30 border border-red-900/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-600/20 border border-red-600/40 flex items-center justify-center shrink-0">
              <Flame className="w-6 h-6 text-red-500" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white">
                Catering & Large Shawarma Party Trays
              </h4>
              <p className="text-xs sm:text-sm text-neutral-300 mt-0.5">
                Hosting an event, wedding, or office lunch in Columbus? Our Family Feast platters serve 7–8 to 100+ guests. Call any location for custom trays.
              </p>
            </div>
          </div>

          <a
            href="tel:6148968000"
            className="shrink-0 py-2.5 px-5 rounded-lg bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-xs sm:text-sm font-semibold text-white transition-colors"
          >
            Inquire Catering: (614) 896-8000
          </a>
        </div>
      </div>
    </section>
  );
};

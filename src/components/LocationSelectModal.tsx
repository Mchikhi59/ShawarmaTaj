import React, { useEffect } from 'react';
import { X, MapPin, ExternalLink, Phone, Navigation, Clock, Flame, Check } from 'lucide-react';
import { RestaurantLocation } from '../types/restaurant';

interface LocationSelectModalProps {
  isOpen: boolean;
  locations: RestaurantLocation[];
  selectedLocation: RestaurantLocation;
  onSelectLocation: (location: RestaurantLocation) => void;
  onClose: () => void;
}

export const LocationSelectModal: React.FC<LocationSelectModalProps> = ({
  isOpen,
  locations,
  selectedLocation,
  onSelectLocation,
  onClose,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="fixed inset-0" 
        onClick={onClose} 
      />

      <div className="relative w-full max-w-2xl bg-[#121215] border border-neutral-800 rounded-3xl shadow-2xl overflow-hidden z-10 my-8 p-6 sm:p-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white border border-neutral-800 transition-colors cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/80 border border-red-800/60 text-xs font-semibold text-red-300 uppercase tracking-wider mb-2">
            <Flame className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />
            1-Click Online Ordering
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
            Select Your Store
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1 max-w-md mx-auto">
            Choose your preferred Shawarma Taj location below to begin your online order in 1 click.
          </p>
        </div>

        {/* 3 Location Cards List */}
        <div className="space-y-3.5">
          {locations.map((loc) => {
            const isSelected = loc.id === selectedLocation.id;
            const hasOrderUrl = Boolean(loc.orderUrl);

            return (
              <div
                key={loc.id}
                className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                  isSelected
                    ? 'bg-gradient-to-r from-red-950/50 via-neutral-900 to-neutral-900 border-red-600 shadow-lg ring-1 ring-red-500/40'
                    : 'bg-neutral-900/70 border-neutral-800 hover:border-neutral-700 hover:bg-neutral-900'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  
                  {/* Location Info */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-white font-display">
                        {loc.name.replace('Shawarma Taj - ', '')}
                      </h3>
                      {isSelected && (
                        <span className="text-[10px] bg-red-600 text-white font-bold px-2 py-0.5 rounded">
                          Selected
                        </span>
                      )}
                    </div>
                    
                    <div className="text-xs text-neutral-400 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0" />
                      <span>{loc.street}, {loc.city}, {loc.state} {loc.zip}</span>
                    </div>

                    <div className="text-[11px] text-neutral-400 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span>{loc.hours}</span>
                    </div>
                  </div>

                  {/* Direct 1-Click Action Buttons */}
                  <div className="flex items-center gap-2 shrink-0">
                    {hasOrderUrl ? (
                      <a
                        href={loc.orderUrl!}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => onSelectLocation(loc)}
                        className="py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 shadow-md shadow-red-950 flex items-center gap-1.5 transition-all hover:scale-[1.02] active:scale-[0.98]"
                      >
                        <Flame className="w-4 h-4 fill-white" />
                        <span>Order 1-Click</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <a
                        href={`tel:${loc.phone}`}
                        onClick={() => onSelectLocation(loc)}
                        className="py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold text-white bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 flex items-center gap-1.5 transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-amber-400" />
                        <span>Call to Order</span>
                      </a>
                    )}

                    <a
                      href={loc.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 hover:text-white transition-colors"
                      title="Google Maps Directions"
                    >
                      <Navigation className="w-4 h-4" />
                    </a>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Note */}
        <div className="mt-6 pt-4 border-t border-neutral-800 text-center text-xs text-neutral-400">
          All orders are prepared fresh upon receipt. Halal certified kitchen.
        </div>

      </div>
    </div>
  );
};

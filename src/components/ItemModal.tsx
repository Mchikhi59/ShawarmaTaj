import React, { useEffect, useState } from 'react';
import { X, Flame, MapPin, ExternalLink, Check, Plus, Phone, AlertCircle } from 'lucide-react';
import { MenuItem, RestaurantLocation } from '../types/restaurant';

interface ItemModalProps {
  item: MenuItem | null;
  locations: RestaurantLocation[];
  selectedLocation: RestaurantLocation;
  onSelectLocation: (location: RestaurantLocation) => void;
  onClose: () => void;
}

export const ItemModal: React.FC<ItemModalProps> = ({
  item,
  locations,
  selectedLocation,
  onSelectLocation,
  onClose,
}) => {
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [spiceLevel, setSpiceLevel] = useState<'mild' | 'regular' | 'hot' | 'fire'>('regular');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!item) return null;

  const toggleOption = (opt: string) => {
    setSelectedOptions(prev => 
      prev.includes(opt) ? prev.filter(o => o !== opt) : [...prev, opt]
    );
  };

  const handleOrderOnline = () => {
    if (selectedLocation.orderUrl) {
      window.open(selectedLocation.orderUrl, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = `tel:${selectedLocation.phone}`;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="fixed inset-0" 
        onClick={onClose} 
      />

      <div className="relative w-full max-w-2xl bg-[#121215] border border-neutral-800 rounded-3xl shadow-2xl overflow-hidden z-10 my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/70 hover:bg-black text-neutral-300 hover:text-white border border-neutral-700 transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header Image (if exists) or Flame Header Banner */}
        {item.image ? (
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-900">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121215] via-transparent to-black/30" />
            
            <div className="absolute bottom-4 left-6 right-6">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-red-950/80 px-2.5 py-1 rounded border border-red-800/60 inline-flex items-center gap-1 mb-2">
                <Flame className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />
                Shawarma Taj Specialty
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
                {item.name}
              </h2>
            </div>
          </div>
        ) : (
          <div className="p-6 pb-2 border-b border-neutral-800 bg-gradient-to-r from-red-950/30 to-neutral-900">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 inline-flex items-center gap-1 mb-1">
              <Flame className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />
              100% Halal
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
              {item.name}
            </h2>
            {item.arabicName && (
              <div className="text-sm text-neutral-400 font-medium mt-0.5" dir="rtl">
                {item.arabicName}
              </div>
            )}
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
          {/* Price & Summary */}
          <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
            <div>
              <div className="text-2xl font-black text-amber-400 font-mono tabular-nums">
                ${item.price.toFixed(2)}
              </div>
              <div className="text-xs text-neutral-400 mt-0.5">
                {item.calories ? `${item.calories} · ` : ''} 100% Halal Fresh Preparation
              </div>
            </div>
            
            {item.portionNotes && (
              <div className="text-right text-xs text-neutral-300 bg-neutral-900 px-3 py-1.5 rounded-lg border border-neutral-800">
                {item.portionNotes}
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-wider text-neutral-400 mb-2">
              About This Dish
            </h4>
            <p className="text-sm text-neutral-200 leading-relaxed">
              {item.description}
            </p>
          </div>

          {/* Ingredients list if present */}
          {item.ingredients && item.ingredients.length > 0 && (
            <div>
              <h4 className="text-xs uppercase font-bold tracking-wider text-neutral-400 mb-2">
                Fresh Ingredients & Flavors
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {item.ingredients.map((ing, i) => (
                  <span
                    key={i}
                    className="text-xs bg-neutral-900 border border-neutral-800 px-2.5 py-1 rounded-md text-neutral-300"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Spice Level Selector */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-wider text-neutral-400 mb-2">
              Select Spice Preference
            </h4>
            <div className="grid grid-cols-4 gap-2">
              {[
                { id: 'mild', label: 'Mild (No Chili)' },
                { id: 'regular', label: 'Classic Taj' },
                { id: 'hot', label: 'Spicy Red' },
                { id: 'fire', label: 'Fire Roast' },
              ].map((sp) => (
                <button
                  key={sp.id}
                  onClick={() => setSpiceLevel(sp.id as any)}
                  className={`py-2 px-2 rounded-lg text-xs font-semibold text-center transition-all ${
                    spiceLevel === sp.id
                      ? 'bg-red-600 text-white shadow-sm ring-1 ring-red-400'
                      : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800'
                  }`}
                >
                  {sp.label}
                </button>
              ))}
            </div>
          </div>

          {/* Optional Add-ons */}
          {item.options && item.options.length > 0 && (
            <div>
              <h4 className="text-xs uppercase font-bold tracking-wider text-neutral-400 mb-2">
                Customize Your Order
              </h4>
              <div className="space-y-1.5">
                {item.options.map((opt, i) => {
                  const isChecked = selectedOptions.includes(opt);
                  return (
                    <button
                      key={i}
                      onClick={() => toggleOption(opt)}
                      className={`w-full p-2.5 rounded-lg border text-xs flex items-center justify-between text-left transition-colors ${
                        isChecked
                          ? 'bg-red-950/40 border-red-600/70 text-white'
                          : 'bg-neutral-900/60 border-neutral-800 text-neutral-300 hover:bg-neutral-900'
                      }`}
                    >
                      <span>{opt}</span>
                      <div className={`w-4 h-4 rounded border flex items-center justify-center ${
                        isChecked ? 'bg-red-600 border-red-500 text-white' : 'border-neutral-700'
                      }`}>
                        {isChecked && <Check className="w-3 h-3" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Store Location Selector Inside Modal */}
          <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 space-y-2">
            <div className="text-xs font-semibold text-neutral-300 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-red-500" />
                Pick-up Location:
              </span>
              <span className="text-[11px] text-amber-400">1-Click Online Routing</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {locations.map((loc) => {
                const isSelected = loc.id === selectedLocation.id;
                return (
                  <button
                    key={loc.id}
                    onClick={() => onSelectLocation(loc)}
                    className={`p-2 rounded-lg text-left text-xs border transition-all ${
                      isSelected
                        ? 'bg-red-950/70 border-red-600 text-white font-bold'
                        : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:text-white'
                    }`}
                  >
                    <div className="truncate">{loc.name.replace('Shawarma Taj - ', '')}</div>
                    <div className="text-[10px] opacity-70 truncate">{loc.street}</div>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Modal Sticky Footer CTA */}
        <div className="p-5 border-t border-neutral-800 bg-[#0e0e11] flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <span className="text-xs text-neutral-400">Price:</span>
            <span className="text-xl font-extrabold text-amber-400 font-mono tabular-nums">
              ${item.price.toFixed(2)}
            </span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="py-2.5 px-4 rounded-xl text-xs font-semibold text-neutral-400 hover:text-white bg-neutral-900 border border-neutral-800 transition-colors"
            >
              Back to Menu
            </button>

            {selectedLocation.orderUrl ? (
              <button
                onClick={handleOrderOnline}
                className="flex-1 sm:flex-none py-2.5 px-6 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 shadow-lg shadow-red-950 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Flame className="w-4 h-4 fill-white" />
                <span>Order on Raddly ({selectedLocation.name.replace('Shawarma Taj - ', '')})</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            ) : (
              <a
                href={`tel:${selectedLocation.phone}`}
                className="flex-1 sm:flex-none py-2.5 px-6 rounded-xl font-bold text-xs sm:text-sm text-white bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 flex items-center justify-center gap-2 transition-all"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>Call Morse Rd: {selectedLocation.phone}</span>
              </a>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

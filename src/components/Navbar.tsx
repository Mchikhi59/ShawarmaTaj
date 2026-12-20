import React, { useState } from 'react';
import { Flame, MapPin, ChevronDown, Menu as MenuIcon, X, Phone, Clock } from 'lucide-react';
import { RestaurantLocation } from '../types/restaurant';

interface NavbarProps {
  locations: RestaurantLocation[];
  selectedLocation: RestaurantLocation;
  onSelectLocation: (location: RestaurantLocation) => void;
  onOpenLocationModal: () => void;
  onNavigateToSection: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  locations,
  selectedLocation,
  onSelectLocation,
  onOpenLocationModal,
  onNavigateToSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [locationDropdownOpen, setLocationDropdownOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    onNavigateToSection(sectionId);
    setMobileMenuOpen(false);
  };

  const handleOrderClick = () => {
    if (selectedLocation.orderUrl) {
      window.open(selectedLocation.orderUrl, '_blank', 'noopener,noreferrer');
    } else {
      onOpenLocationModal();
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#09090b]/95 backdrop-blur-md border-b border-neutral-800/80 transition-colors">
      {/* Announcement / Store Context Bar */}
      <div className="bg-gradient-to-r from-red-950/80 via-neutral-900 to-amber-950/80 border-b border-red-900/30 text-xs py-1.5 px-4 text-neutral-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap">
            <span className="inline-flex items-center gap-1 text-amber-400 font-medium shrink-0">
              <Flame className="w-3.5 h-3.5 text-orange-500 fill-orange-500 animate-pulse" />
              100% Halal
            </span>
            <span className="text-neutral-500 hidden sm:inline">·</span>
            <span className="hidden sm:inline text-neutral-300">
              3 Columbus Locations: Cleveland Ave, Westerville & Morse Rd
            </span>
          </div>

          {/* Quick Location Switcher Dropdown in Top Strip */}
          <div className="relative shrink-0 flex items-center gap-2">
            <span className="hidden md:inline text-neutral-400 text-xs">Current store:</span>
            <button
              onClick={() => setLocationDropdownOpen(!locationDropdownOpen)}
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-neutral-900 hover:bg-neutral-800 border border-neutral-700/70 text-xs font-medium text-white transition-colors"
              aria-expanded={locationDropdownOpen}
              aria-label="Select store location"
            >
              <MapPin className="w-3 h-3 text-red-500 shrink-0" />
              <span className="truncate max-w-[130px] sm:max-w-[200px]">{selectedLocation.name.replace('Shawarma Taj - ', '')}</span>
              <ChevronDown className="w-3 h-3 text-neutral-400 shrink-0" />
            </button>

            {locationDropdownOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setLocationDropdownOpen(false)}
                />
                <div className="absolute right-0 top-full mt-1.5 w-72 bg-[#121215] border border-neutral-800 rounded-lg shadow-2xl p-2 z-50 text-left">
                  <div className="px-2 py-1 text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
                    Select Your Nearest Location
                  </div>
                  <div className="space-y-1 mt-1">
                    {locations.map((loc) => {
                      const isCurrent = loc.id === selectedLocation.id;
                      return (
                        <button
                          key={loc.id}
                          onClick={() => {
                            onSelectLocation(loc);
                            setLocationDropdownOpen(false);
                          }}
                          className={`w-full text-left p-2.5 rounded-md transition-all text-xs flex flex-col gap-0.5 ${
                            isCurrent
                              ? 'bg-red-950/60 border border-red-800/60 text-white'
                              : 'hover:bg-neutral-800/80 text-neutral-200'
                          }`}
                        >
                          <div className="flex items-center justify-between font-semibold">
                            <span className="truncate">{loc.name.replace('Shawarma Taj - ', '')}</span>
                            {loc.orderUrl ? (
                              <span className="text-[10px] text-amber-400 font-normal">1-Click Order</span>
                            ) : (
                              <span className="text-[10px] text-neutral-400 font-normal">In-Store / Call</span>
                            )}
                          </div>
                          <div className="text-[11px] text-neutral-400 truncate">{loc.street}, {loc.city}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Main Top Bar Contract: Zone 1 (Wordmark) — Zone 2 (4 Links) — Zone 3 (1 Primary Action) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-18">
          {/* Zone 1: Single text element wordmark with flame motif */}
          <button
            onClick={() => handleNavClick('hero')}
            className="flex items-center gap-2.5 text-left group shrink-0"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-600 via-orange-600 to-amber-600 p-0.5 shadow-lg shadow-red-950/50 flex items-center justify-center">
              <div className="w-full h-full bg-[#0c0c0e] rounded-[7px] flex items-center justify-center group-hover:bg-[#16161a] transition-colors">
                <Flame className="w-5 h-5 text-orange-500 fill-orange-500 group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-white whitespace-nowrap font-display group-hover:text-red-400 transition-colors">
                SHAWARMA TAJ
              </span>
              <span className="text-[10px] font-medium tracking-widest text-amber-500/90 uppercase -mt-0.5">
                Flame-Roasted Halal
              </span>
            </div>
          </button>

          {/* Zone 2: Clean single-line navigation links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-300">
            <button
              onClick={() => handleNavClick('menu')}
              className="hover:text-red-400 transition-colors whitespace-nowrap shrink-0 py-1"
            >
              Online Menu
            </button>
            <button
              onClick={() => handleNavClick('locations')}
              className="hover:text-red-400 transition-colors whitespace-nowrap shrink-0 py-1"
            >
              3 Locations
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className="hover:text-red-400 transition-colors whitespace-nowrap shrink-0 py-1"
            >
              Our Story & Halal
            </button>
            <button
              onClick={() => handleNavClick('catering')}
              className="hover:text-red-400 transition-colors whitespace-nowrap shrink-0 py-1"
            >
              Catering & Platters
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={handleOrderClick}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold text-white bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 shadow-md shadow-red-900/40 hover:shadow-red-800/60 active:scale-95 transition-all whitespace-nowrap cursor-pointer"
            >
              <Flame className="w-4 h-4 fill-white shrink-0" />
              <span>Order Online</span>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-neutral-800 bg-[#0c0c0e] px-4 pt-3 pb-6 space-y-3">
          <div className="space-y-1">
            <button
              onClick={() => handleNavClick('menu')}
              className="w-full text-left py-2.5 px-3 rounded-lg text-neutral-200 hover:bg-neutral-800 text-sm font-medium"
            >
              Online Menu
            </button>
            <button
              onClick={() => handleNavClick('locations')}
              className="w-full text-left py-2.5 px-3 rounded-lg text-neutral-200 hover:bg-neutral-800 text-sm font-medium"
            >
              Locations & Hours
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className="w-full text-left py-2.5 px-3 rounded-lg text-neutral-200 hover:bg-neutral-800 text-sm font-medium"
            >
              Our Story & Halal
            </button>
            <button
              onClick={() => handleNavClick('catering')}
              className="w-full text-left py-2.5 px-3 rounded-lg text-neutral-200 hover:bg-neutral-800 text-sm font-medium"
            >
              Family Platters & Catering
            </button>
          </div>

          <div className="pt-3 border-t border-neutral-800">
            <div className="text-xs text-neutral-400 mb-2">Selected Location:</div>
            <button
              onClick={() => {
                onOpenLocationModal();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-between p-3 rounded-lg bg-neutral-900 border border-neutral-800 text-sm font-medium text-white mb-3"
            >
              <div className="flex items-center gap-2 truncate">
                <MapPin className="w-4 h-4 text-red-500 shrink-0" />
                <span className="truncate">{selectedLocation.name}</span>
              </div>
              <span className="text-xs text-amber-400 shrink-0">Change</span>
            </button>

            <button
              onClick={() => {
                handleOrderClick();
                setMobileMenuOpen(false);
              }}
              className="w-full py-3 rounded-lg font-bold text-white bg-gradient-to-r from-red-600 to-orange-600 shadow-lg text-center flex items-center justify-center gap-2"
            >
              <Flame className="w-4 h-4 fill-white" />
              <span>
                {selectedLocation.orderUrl
                  ? `Order 1-Click (${selectedLocation.name.replace('Shawarma Taj - ', '')})`
                  : 'Select Location to Order'}
              </span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

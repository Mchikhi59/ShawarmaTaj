/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { RESTAURANT_LOCATIONS } from './data/restaurantData';
import { RestaurantLocation, MenuItem } from './types/restaurant';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LocationsSection } from './components/LocationsSection';
import { MenuSection } from './components/MenuSection';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { ItemModal } from './components/ItemModal';
import { LocationSelectModal } from './components/LocationSelectModal';
import { Flame, MapPin, ExternalLink, Phone } from 'lucide-react';

export default function App() {
  // Default to Cleveland Ave (original flagship) or Westerville
  const [selectedLocation, setSelectedLocation] = useState<RestaurantLocation>(
    RESTAURANT_LOCATIONS[1] // Cleveland Ave flagship
  );
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);

  const handleSelectLocation = (location: RestaurantLocation) => {
    setSelectedLocation(location);
  };

  const handleNavigateToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] flex flex-col font-sans">
      {/* Top Navigation */}
      <Navbar
        locations={RESTAURANT_LOCATIONS}
        selectedLocation={selectedLocation}
        onSelectLocation={handleSelectLocation}
        onOpenLocationModal={() => setIsLocationModalOpen(true)}
        onNavigateToSection={handleNavigateToSection}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section with Live Flame spit photo & quick 1-click location cards */}
        <Hero
          locations={RESTAURANT_LOCATIONS}
          selectedLocation={selectedLocation}
          onSelectLocation={handleSelectLocation}
          onOpenLocationModal={() => setIsLocationModalOpen(true)}
          onNavigateToMenu={() => handleNavigateToSection('menu')}
        />

        {/* 3 Restaurant Locations Showcase (User Turn 1 Preference) */}
        <LocationsSection
          locations={RESTAURANT_LOCATIONS}
          selectedLocation={selectedLocation}
          onSelectLocation={handleSelectLocation}
          onNavigateToMenu={() => handleNavigateToSection('menu')}
        />

        {/* Full Online Menu & Category Filtering */}
        <MenuSection
          locations={RESTAURANT_LOCATIONS}
          selectedLocation={selectedLocation}
          onSelectLocation={handleSelectLocation}
          onSelectItem={(item) => setSelectedItem(item)}
          onOpenLocationModal={() => setIsLocationModalOpen(true)}
        />

        {/* Story, Halal Assurance, Spits & Catering */}
        <AboutSection />
      </main>

      {/* Footer */}
      <Footer
        locations={RESTAURANT_LOCATIONS}
        onSelectLocation={handleSelectLocation}
        onNavigateToSection={handleNavigateToSection}
      />

      {/* Floating Bottom Quick-Order Bar on Mobile (Within 15% Mobile Sticky Cap) */}
      <div className="md:hidden fixed bottom-3 left-3 right-3 z-40 bg-[#121215]/95 backdrop-blur-md border border-neutral-700/80 rounded-2xl p-2.5 shadow-2xl shadow-black flex items-center justify-between gap-2">
        <button
          onClick={() => setIsLocationModalOpen(true)}
          className="flex items-center gap-1.5 px-2 py-1 text-left truncate flex-1"
        >
          <MapPin className="w-4 h-4 text-red-500 shrink-0" />
          <div className="truncate">
            <div className="text-[10px] text-neutral-400 uppercase font-semibold">Store:</div>
            <div className="text-xs font-bold text-white truncate">{selectedLocation.name.replace('Shawarma Taj - ', '')}</div>
          </div>
        </button>

        {selectedLocation.orderUrl ? (
          <a
            href={selectedLocation.orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2.5 px-4 rounded-xl text-xs font-extrabold text-white bg-gradient-to-r from-red-600 to-orange-600 shadow-md flex items-center gap-1.5 shrink-0"
          >
            <Flame className="w-3.5 h-3.5 fill-white" />
            <span>Order 1-Click</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        ) : (
          <a
            href={`tel:${selectedLocation.phone}`}
            className="py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-neutral-800 border border-neutral-700 flex items-center gap-1.5 shrink-0"
          >
            <Phone className="w-3.5 h-3.5 text-amber-400" />
            <span>Call Store</span>
          </a>
        )}
      </div>

      {/* Item Detail / Customization Modal */}
      <ItemModal
        item={selectedItem}
        locations={RESTAURANT_LOCATIONS}
        selectedLocation={selectedLocation}
        onSelectLocation={handleSelectLocation}
        onClose={() => setSelectedItem(null)}
      />

      {/* Store Location Chooser Modal */}
      <LocationSelectModal
        isOpen={isLocationModalOpen}
        locations={RESTAURANT_LOCATIONS}
        selectedLocation={selectedLocation}
        onSelectLocation={handleSelectLocation}
        onClose={() => setIsLocationModalOpen(false)}
      />
    </div>
  );
}

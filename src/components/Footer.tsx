import React from 'react';
import { Flame, MapPin, Phone, Clock, ExternalLink } from 'lucide-react';
import { RestaurantLocation } from '../types/restaurant';

interface FooterProps {
  locations: RestaurantLocation[];
  onSelectLocation: (loc: RestaurantLocation) => void;
  onNavigateToSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  locations,
  onSelectLocation,
  onNavigateToSection,
}) => {
  return (
    <footer className="bg-[#070709] border-t border-neutral-800 text-neutral-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* Brand & Overview (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-600 via-orange-600 to-amber-600 p-0.5 flex items-center justify-center">
                <div className="w-full h-full bg-[#0c0c0e] rounded-[6px] flex items-center justify-center">
                  <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
                </div>
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white font-display">
                SHAWARMA TAJ
              </span>
            </div>

            <p className="text-neutral-400 text-xs leading-relaxed max-w-sm">
              Authentic flame-roasted halal chicken and beef shawarma, Arabi-style sliced meals, and bowls across greater Columbus and Westerville, Ohio.
            </p>

            <div className="pt-1 flex items-center gap-2 text-[11px] text-amber-500 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>100% Certified Halal Meat</span>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase font-bold tracking-wider text-white">
              Navigation
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigateToSection('hero')}
                  className="hover:text-red-400 transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateToSection('menu')}
                  className="hover:text-red-400 transition-colors"
                >
                  Online Menu
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateToSection('locations')}
                  className="hover:text-red-400 transition-colors"
                >
                  Our 3 Locations
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateToSection('about')}
                  className="hover:text-red-400 transition-colors"
                >
                  Our Story & Halal
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateToSection('catering')}
                  className="hover:text-red-400 transition-colors"
                >
                  Catering Platters
                </button>
              </li>
            </ul>
          </div>

          {/* Locations & 1-Click Order Links (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs uppercase font-bold tracking-wider text-white">
              Our Locations & 1-Click Order Links
            </h4>

            <div className="space-y-3 text-xs">
              {/* Westerville */}
              <div className="p-3 rounded-lg bg-neutral-900/60 border border-neutral-800">
                <div className="flex items-center justify-between mb-1">
                  <strong className="text-white">Westerville</strong>
                  <a
                    href="https://app.raddly.io/shawarma-taj-westerville"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-400 hover:text-amber-300 font-bold inline-flex items-center gap-1"
                  >
                    <span>Order 1-Click</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <div className="text-neutral-400">8310 Sancus Blvd, Westerville, OH 43081</div>
                <div className="text-neutral-400 mt-0.5">Phone: (614) 948-3000 · 11am–10pm</div>
              </div>

              {/* Cleveland Ave */}
              <div className="p-3 rounded-lg bg-neutral-900/60 border border-neutral-800">
                <div className="flex items-center justify-between mb-1">
                  <strong className="text-white">Cleveland Ave (Flagship)</strong>
                  <a
                    href="https://app.raddly.io/shawarma-taj"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-400 hover:text-amber-300 font-bold inline-flex items-center gap-1"
                  >
                    <span>Order 1-Click</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <div className="text-neutral-400">5454 Cleveland Ave, Columbus, OH 43231</div>
                <div className="text-neutral-400 mt-0.5">Phone: (614) 896-8000 · 11am–11pm</div>
              </div>

              {/* Morse Rd */}
              <div className="p-3 rounded-lg bg-neutral-900/60 border border-neutral-800">
                <div className="flex items-center justify-between mb-1">
                  <strong className="text-white">Morse Rd (Saraga Center)</strong>
                  <a
                    href="tel:6144470000"
                    className="text-neutral-300 hover:text-white font-medium inline-flex items-center gap-1"
                  >
                    <Phone className="w-3 h-3 text-amber-400" />
                    <span>Call to Order</span>
                  </a>
                </div>
                <div className="text-neutral-400">1265 Morse Rd, Columbus, OH 43229</div>
                <div className="text-neutral-400 mt-0.5">Phone: (614) 447-0000 · 10:30am–9pm</div>
              </div>
            </div>

          </div>

        </div>

        {/* Bottom Strip */}
        <div className="pt-8 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-neutral-400 text-[11px]">
          <div>
            &copy; {new Date().getFullYear()} Shawarma Taj LLC. All rights reserved. Columbus & Westerville, OH.
          </div>
          <div className="flex items-center gap-4">
            <span>Authentic Levantine Shawarma</span>
            <span>·</span>
            <span>Halal Certified</span>
            <span>·</span>
            <span className="text-neutral-300">Fast Online Ordering</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

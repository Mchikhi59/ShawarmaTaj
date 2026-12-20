import React, { useState, useMemo } from 'react';
import { 
  Flame, 
  Search, 
  MapPin, 
  ExternalLink, 
  Check, 
  Sparkles, 
  Leaf, 
  Eye, 
  Info,
  Phone,
  ChevronRight
} from 'lucide-react';
import { RestaurantLocation, MenuItem, MenuCategory } from '../types/restaurant';
import { MENU_ITEMS, MENU_CATEGORIES } from '../data/restaurantData';

interface MenuSectionProps {
  locations: RestaurantLocation[];
  selectedLocation: RestaurantLocation;
  onSelectLocation: (location: RestaurantLocation) => void;
  onSelectItem: (item: MenuItem) => void;
  onOpenLocationModal: () => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  locations,
  selectedLocation,
  onSelectLocation,
  onSelectItem,
  onOpenLocationModal,
}) => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [dietaryFilter, setDietaryFilter] = useState<'all' | 'popular' | 'veg'>('all');

  // Filtered menu items
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category match
      if (activeCategory !== 'all' && item.category !== activeCategory) {
        return false;
      }
      // Dietary filter
      if (dietaryFilter === 'popular' && !item.isPopular) {
        return false;
      }
      if (dietaryFilter === 'veg' && !item.isVegetarian) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        const matchesArabic = item.arabicName?.toLowerCase().includes(query);
        const matchesIngredients = item.ingredients?.some(i => i.toLowerCase().includes(query));
        return matchesName || matchesDesc || matchesArabic || matchesIngredients;
      }
      return true;
    });
  }, [activeCategory, dietaryFilter, searchQuery]);

  const handleOrderOnline = (item?: MenuItem) => {
    if (selectedLocation.orderUrl) {
      window.open(selectedLocation.orderUrl, '_blank', 'noopener,noreferrer');
    } else {
      // Morse Rd has no online ordering link
      window.location.href = `tel:${selectedLocation.phone}`;
    }
  };

  return (
    <section id="menu" className="py-16 md:py-24 bg-[#09090b] relative">
      {/* Subtle fire atmosphere */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/70 border border-red-800/60 text-xs font-semibold text-red-300 uppercase tracking-wider mb-3">
            <Flame className="w-3.5 h-3.5 text-orange-500 fill-orange-500 animate-pulse" />
            Fresh From The Spit
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-display tracking-tight text-balance">
            Online Menu & Ordering
          </h2>
          <p className="mt-3 text-base text-neutral-400 max-w-xl mx-auto">
            Choose your nearest restaurant location below to order in 1 click or browse our full flame-roasted specialties.
          </p>
        </div>

        {/* User-Requested Feature: Location Cards with Direct 1-Click Order Buttons ON the Menu */}
        <div className="bg-[#121215] border border-neutral-800 rounded-2xl p-4 sm:p-6 mb-12 shadow-xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-neutral-800/80">
            <div>
              <div className="text-xs uppercase font-bold tracking-wider text-amber-500 flex items-center gap-1.5 mb-1">
                <MapPin className="w-4 h-4 text-red-500" />
                Select Store to Order Online (1-Click)
              </div>
              <p className="text-xs sm:text-sm text-neutral-300">
                Current order destination: <strong className="text-white font-bold">{selectedLocation.name}</strong>
              </p>
            </div>

            {selectedLocation.orderUrl ? (
              <a
                href={selectedLocation.orderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 shadow-md shadow-red-950/50 hover:shadow-red-800/60 active:scale-95 transition-all whitespace-nowrap"
              >
                <Flame className="w-4 h-4 fill-white" />
                <span>Order Now for {selectedLocation.name.replace('Shawarma Taj - ', '')}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <a
                href={`tel:${selectedLocation.phone}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm text-white bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 active:scale-95 transition-all whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>Call Morse Rd: {selectedLocation.phone}</span>
              </a>
            )}
          </div>

          {/* 3 Location Cards in Menu Header */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mt-4">
            {locations.map((loc) => {
              const isSelected = loc.id === selectedLocation.id;
              const hasOrderUrl = Boolean(loc.orderUrl);

              return (
                <div
                  key={loc.id}
                  onClick={() => onSelectLocation(loc)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-gradient-to-b from-red-950/50 to-neutral-900 border-red-600/90 shadow-lg ring-1 ring-red-500/40'
                      : 'bg-neutral-900/60 border-neutral-800 hover:border-neutral-700 hover:bg-neutral-900'
                  }`}
                >
                  <div className="mb-3">
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className={`text-sm font-bold truncate ${isSelected ? 'text-white' : 'text-neutral-200'}`}>
                        {loc.name.replace('Shawarma Taj - ', '')}
                      </span>
                      {isSelected && (
                        <span className="w-2 h-2 rounded-full bg-red-500 shrink-0" />
                      )}
                    </div>
                    <div className="text-xs text-neutral-400 truncate">{loc.street}, {loc.city}</div>
                    <div className="text-[11px] text-neutral-400 mt-1">{loc.hours}</div>
                  </div>

                  {/* 1-Click Order Button right inside the card */}
                  {hasOrderUrl ? (
                    <a
                      href={loc.orderUrl!}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectLocation(loc);
                      }}
                      className="w-full py-2 px-3 rounded-lg text-xs font-bold text-center flex items-center justify-center gap-1.5 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white shadow-sm transition-colors"
                    >
                      <span>1-Click Order</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <a
                      href={`tel:${loc.phone}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectLocation(loc);
                      }}
                      className="w-full py-2 px-3 rounded-lg text-xs font-semibold text-center flex items-center justify-center gap-1.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 border border-neutral-700 transition-colors"
                    >
                      <Phone className="w-3 h-3 text-amber-400" />
                      <span>Call to Order</span>
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Search & Dietary Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          {/* Live Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search shawarma, arabi, falafel, rice bowls..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#141418] border border-neutral-800 focus:border-red-500 focus:ring-1 focus:ring-red-500 text-sm text-white placeholder-neutral-500 outline-none transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-neutral-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          {/* Dietary Filter Segmented Buttons */}
          <div className="flex items-center gap-1.5 p-1 bg-[#141418] border border-neutral-800 rounded-xl overflow-x-auto">
            <button
              onClick={() => setDietaryFilter('all')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                dietaryFilter === 'all'
                  ? 'bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold shadow-sm'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              All Items
            </button>
            <button
              onClick={() => setDietaryFilter('popular')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap flex items-center gap-1 transition-colors ${
                dietaryFilter === 'popular'
                  ? 'bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold shadow-sm'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Customer Favorites</span>
            </button>
            <button
              onClick={() => setDietaryFilter('veg')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap flex items-center gap-1 transition-colors ${
                dietaryFilter === 'veg'
                  ? 'bg-emerald-700 text-white font-bold shadow-sm'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Leaf className="w-3.5 h-3.5 text-emerald-400" />
              <span>Vegetarian</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs (Zero-Pill Discipline: Clean Segmented Control) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none border-b border-neutral-800">
          {MENU_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as MenuCategory)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-red-600 to-orange-600 text-white shadow-md shadow-red-950/40 ring-1 ring-red-500/50'
                    : 'bg-[#141418] text-neutral-400 hover:text-white hover:bg-neutral-800 border border-neutral-800/80'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Menu Items Count & Active Notice */}
        <div className="flex items-center justify-between text-xs text-neutral-400 mb-6">
          <span>Showing {filteredItems.length} menu items</span>
          <span className="text-amber-500/90 font-medium">100% Certified Halal Meats</span>
        </div>

        {/* Product Cards Grid: 3-column desktop layout adhering to E-Commerce & Retail specs */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-[#121215] border border-neutral-800 rounded-2xl p-8">
            <Flame className="w-10 h-10 text-neutral-600 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white">No menu items match your search</h3>
            <p className="text-sm text-neutral-400 mt-1 max-w-sm mx-auto">
              Try adjusting your search terms or select another category above.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
                setDietaryFilter('all');
              }}
              className="mt-4 px-4 py-2 rounded-lg bg-red-600 text-white text-xs font-semibold hover:bg-red-500"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredItems.map((item) => {
              return (
                <div
                  key={item.id}
                  className="group rounded-2xl bg-[#121215] border border-neutral-800 hover:border-neutral-700 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-red-950/30 overflow-hidden"
                >
                  {/* Card Visual / Header */}
                  <div>
                    {item.image ? (
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-900">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#121215] via-transparent to-black/20" />
                        
                        {/* Tags unboxed */}
                        <div className="absolute top-3 left-3 flex items-center gap-1.5">
                          {item.isPopular && (
                            <span className="px-2.5 py-0.5 rounded bg-red-600/90 backdrop-blur-sm text-[11px] font-bold text-white shadow">
                              Popular
                            </span>
                          )}
                          {item.isVegetarian && (
                            <span className="px-2.5 py-0.5 rounded bg-emerald-700/90 backdrop-blur-sm text-[11px] font-bold text-white shadow">
                              Vegetarian
                            </span>
                          )}
                        </div>

                        {/* Quick View Button on Image */}
                        <button
                          onClick={() => onSelectItem(item)}
                          className="absolute bottom-3 right-3 p-2 rounded-lg bg-black/60 hover:bg-black/90 backdrop-blur-sm text-neutral-200 hover:text-white border border-white/20 transition-all opacity-90 group-hover:opacity-100"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      /* Styled CSS/SVG Fallback Container adhering to Zero-Broken-Image Policy */
                      <div className="p-5 pb-0 flex items-center justify-between">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-950 to-neutral-900 border border-red-900/40 flex items-center justify-center text-orange-500">
                          <Flame className="w-5 h-5 fill-orange-500/20" />
                        </div>
                        <div className="flex items-center gap-2">
                          {item.isPopular && (
                            <span className="text-[11px] font-bold text-red-400 bg-red-950/60 px-2 py-0.5 rounded border border-red-900/50">
                              Popular
                            </span>
                          )}
                          {item.isVegetarian && (
                            <span className="text-[11px] font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-900/50">
                              Vegetarian
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Content Section */}
                    <div className="p-5">
                      <div className="flex items-baseline justify-between gap-3 mb-1">
                        <h3 className="text-lg font-bold text-white font-display group-hover:text-red-400 transition-colors">
                          {item.name}
                        </h3>
                        {/* Price in tabular numerals */}
                        <span className="text-base font-extrabold text-amber-400 font-mono tabular-nums shrink-0">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>

                      {/* Arabic Name subtitle */}
                      {item.arabicName && (
                        <div className="text-xs text-neutral-400 font-medium mb-2" dir="rtl">
                          {item.arabicName}
                        </div>
                      )}

                      <p className="text-xs text-neutral-300 leading-relaxed line-clamp-3 mb-3">
                        {item.description}
                      </p>

                      {/* Unboxed Metadata (Zero-Pill discipline) */}
                      <div className="flex items-center gap-2 text-[11px] text-neutral-400 mb-2">
                        <span>Halal Certified</span>
                        {item.calories && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{item.calories}</span>
                          </>
                        )}
                        {item.portionNotes && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="truncate">{item.portionNotes}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Card Actions Footer */}
                  <div className="p-5 pt-0">
                    <div className="pt-3 border-t border-neutral-800/80 flex items-center gap-2">
                      {/* 1-Click Order Link to Active Store */}
                      <button
                        onClick={() => {
                          if (selectedLocation.orderUrl) {
                            window.open(selectedLocation.orderUrl, '_blank', 'noopener,noreferrer');
                          } else {
                            onSelectItem(item);
                          }
                        }}
                        className="flex-1 py-2.5 px-3 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 shadow-sm shadow-red-950 flex items-center justify-center gap-1.5 transition-all hover:scale-[1.01] active:scale-[0.98] cursor-pointer"
                      >
                        <Flame className="w-3.5 h-3.5 fill-white shrink-0" />
                        <span>
                          {selectedLocation.orderUrl
                            ? `Order for ${selectedLocation.name.replace('Shawarma Taj - ', '')}`
                            : 'View & Call to Order'}
                        </span>
                        {selectedLocation.orderUrl && <ExternalLink className="w-3 h-3 shrink-0" />}
                      </button>

                      {/* Inspect / Quick View */}
                      <button
                        onClick={() => onSelectItem(item)}
                        className="p-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                        title="View ingredients and details"
                      >
                        <Info className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};

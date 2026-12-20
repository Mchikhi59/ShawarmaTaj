import React from 'react';
import { Flame, ShieldCheck, Heart, Sparkles, UtensilsCrossed, Users } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-[#09090b] border-b border-neutral-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/70 border border-red-800/60 text-xs font-semibold text-red-300 uppercase tracking-wider mb-3">
            <Flame className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />
            The Flame & Tradition
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-display tracking-tight text-balance">
            The Shawarma Taj Story
          </h2>
          <p className="mt-4 text-base sm:text-lg text-neutral-300 max-w-2xl mx-auto leading-relaxed">
            From our flagship roaster on Cleveland Avenue to Westerville and Morse Road, we bring Columbus the authentic street food craft of the Middle East.
          </p>
        </div>

        {/* 3 Pillars of Craft Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          
          <div className="p-8 rounded-2xl bg-[#121215] border border-neutral-800 relative group hover:border-red-600/50 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-red-950/80 border border-red-800/60 flex items-center justify-center text-red-400 mb-5 group-hover:scale-110 transition-transform">
              <Flame className="w-6 h-6 text-orange-500 fill-orange-500" />
            </div>
            <h3 className="text-xl font-bold text-white font-display mb-2">
              Authentic Flame Spit Roasting
            </h3>
            <p className="text-sm text-neutral-400 leading-relaxed">
              We never pan-fry or pre-cut our meats. Whole cuts of chicken and beef are seasoned for 24 hours in a 14-spice blend, stacked onto towering spits, and slow-roasted right in front of you over radiant heat.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[#121215] border border-neutral-800 relative group hover:border-red-600/50 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-red-950/80 border border-red-800/60 flex items-center justify-center text-emerald-400 mb-5 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="text-xl font-bold text-white font-display mb-2">
              100% Strictly Certified Halal
            </h3>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Every cut of meat served across our three Columbus locations is 100% zabiha halal certified. We uphold strict standards of purity, quality, and freshness in every recipe we prepare.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[#121215] border border-neutral-800 relative group hover:border-red-600/50 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-red-950/80 border border-red-800/60 flex items-center justify-center text-amber-400 mb-5 group-hover:scale-110 transition-transform">
              <Sparkles className="w-6 h-6 text-amber-400" />
            </div>
            <h3 className="text-xl font-bold text-white font-display mb-2">
              Daily Whipped Toum & Sauces
            </h3>
            <p className="text-sm text-neutral-400 leading-relaxed">
              True shawarma demands real garlic toum. We whip fresh garlic cloves, lemon juice, sea salt, and oil daily into a cloud-like garlic sauce, alongside rich sesame tahini and roasted spicy pepper dips.
            </p>
          </div>

        </div>

        {/* Catering & Party Strip */}
        <div id="catering" className="rounded-3xl bg-gradient-to-r from-neutral-900 via-[#18181c] to-neutral-900 border border-neutral-800 p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
                <Users className="w-4 h-4 text-amber-500" />
                Catering & Office Lunches
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
                Feed Your Gathering with Shawarma Taj Trays
              </h3>
              <p className="text-sm text-neutral-300 leading-relaxed max-w-2xl">
                Whether you are hosting an office lunch in Columbus, a family reunion in Westerville, or a community event, our Family Feast platters (serving 7–8) and custom party trays come hot, packed with yellow rice, fries, sauces, and warm bread.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-neutral-400">
                <span className="flex items-center gap-1.5 text-white">
                  <UtensilsCrossed className="w-4 h-4 text-red-500" />
                  Full setup with pita, toum, pickles & utensils
                </span>
                <span className="hidden sm:inline">·</span>
                <span>Custom portions from 10 to 300+ people</span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <a
                href="tel:6148968000"
                className="py-3 px-6 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 shadow-lg text-center transition-all"
              >
                Call for Catering: (614) 896-8000
              </a>
              <a
                href="#locations"
                className="py-3 px-6 rounded-xl font-semibold text-sm text-neutral-300 hover:text-white bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-center transition-colors"
              >
                View All 3 Locations
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

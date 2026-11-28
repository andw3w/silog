import React, {
  useState,
  useEffect,
  useMemo,
  useReducer,
  createContext,
  useContext,
  useCallback,
} from 'react';
import {
  ShoppingBag,
  Menu as MenuIcon,
  X,
  Clock,
  Wifi,
  Plug,
  Coffee,
  Utensils,
  Laptop,
  BadgeDollarSign,
  Check,
  ChevronRight,
  ArrowRight,
  Plus,
  Minus,
  Trash2,
  ShieldCheck,
  Lock,
  Unlock,
  LayoutDashboard,
  ClipboardList,
  BookOpen,
  Calendar,
  Armchair,
  Users,
  TrendingUp,
  Settings,
  Trophy,
  VolumeX,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  RefreshCw,
} from 'lucide-react';

import { useStore } from '../../context/StoreContext';
import { STUDY_BANNER_URL } from '../../data/catalog';
import { Reveal } from '../../lib/Reveal';

export function StudySpacePage() {
  const { navigate } = useStore();

  const amenities = [
    {
      icon: Wifi,
      title: 'Free Wi-Fi',
      desc: 'High-speed internet for all guests',
    },
    {
      icon: Plug,
      title: 'Power Outlets',
      desc: 'Charging at every desk',
    },
    {
      icon: VolumeX,
      title: 'Quiet Study Area',
      desc: 'Dedicated silent zone',
    },
    {
      icon: Armchair,
      title: 'Comfortable Seating',
      desc: 'Ergonomic chairs & tables',
    },
    {
      icon: Utensils,
      title: 'Affordable Food',
      desc: 'Meals starting at ₱55',
    },
  ];

  const audience = [
    'College students needing a study spot',
    'Freelancers working remotely',
    'Young professionals on a break',
    'Anyone who wants food + focus',
  ];

  const hours = [
    { days: 'Monday - Friday', time: '6:00 AM - 10:00 PM' },
    { days: 'Saturday', time: '7:00 AM - 10:00 PM' },
    { days: 'Sunday', time: '8:00 AM - 9:00 PM' },
  ];

  return (
    <div className="w-full pb-20">
      {/* Banner Header */}
      <section className="relative h-72 sm:h-96 w-full overflow-hidden flex items-center">
        <img
          src={STUDY_BANNER_URL}
          alt="Dedicated quiet study room"
          className="hero-kenburns absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(20, 16, 13, 0.88) 0%, rgba(28, 22, 18, 0.65) 60%, rgba(28, 22, 18, 0.35) 100%)',
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-widest text-[#D4B483] mb-2">
              STUDY &amp; WORK
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight max-w-lg leading-tight">
              Your Study Spot Away From Campus.
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {/* Study space amenities */}
        <div
          className="horizontal-marquee-viewport"
          role="region"
          aria-label="Study space amenities"
        >
          <div className="horizontal-marquee-track">
            {[false, true].map((duplicate) => (
              <div
                className="horizontal-marquee-group"
                key={duplicate ? 'duplicate' : 'amenities'}
                aria-hidden={duplicate || undefined}
              >
                {amenities.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="subtle-card spotlight-card group bg-white rounded-2xl p-6 border border-[#EBE4DC] shadow-2xs flex items-center gap-4 horizontal-marquee-amenity-card"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-[#F2ECE4] text-[#8A5A36] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="font-bold text-sm sm:text-base text-[#1E1916]">{item.title}</h2>
                        <p className="text-xs sm:text-sm text-[#6E645C] mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Two-Column Bottom Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          {/* Who It's For */}
          <Reveal className="bg-white rounded-3xl p-7 sm:p-8 border border-[#EBE4DC] shadow-2xs">
            <h3 className="font-extrabold text-xl text-[#1E1916] mb-5">Who It&apos;s For</h3>
            <ul className="space-y-3.5">
              {audience.map((point) => (
                <li
                  key={point}
                  className="group flex items-center gap-3 text-sm text-[#4B423B] hover:translate-x-1 transition-transform duration-300"
                >
                  <span className="w-5 h-5 rounded-full bg-[#F2ECE4] text-[#8A5A36] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Study Hours */}
          <Reveal
            delay={90}
            className="bg-white rounded-3xl p-7 sm:p-8 border border-[#EBE4DC] shadow-2xs"
          >
            <h3 className="font-extrabold text-xl text-[#1E1916] mb-5">Study Hours</h3>
            <div className="divide-y divide-[#EBE4DC]">
              {hours.map((row) => (
                <div
                  key={row.days}
                  className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between text-sm hover:bg-[#FAF8F5]/70 -mx-2 px-2 rounded-lg transition-colors duration-300"
                >
                  <span className="text-[#6E645C]">{row.days}</span>
                  <span className="font-bold text-[#1E1916]">{row.time}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Centered CTA */}
        <Reveal className="mt-12 text-center">
          <button
            onClick={() => navigate('reserve')}
            className="btn-sheen px-8 py-4 rounded-xl bg-[#8A5A36] hover:bg-[#73492A] active:scale-[0.98] text-white font-bold text-xs uppercase tracking-widest shadow-md hover:shadow-lg"
          >
            RESERVE A STUDY TABLE
          </button>
        </Reveal>
      </div>
    </div>
  );
}

/**
 * ============================================================================
 * 9. PAGE 4: RESERVE PAGE (src/pages/ReservePage.jsx)
 * ============================================================================
 */

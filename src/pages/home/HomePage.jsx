import {
  Coffee,
  Utensils,
  Laptop,
  BadgeDollarSign,
  ArrowRight,
} from 'lucide-react';

import { useStore } from '../../context/StoreContext';
import { HERO_BG_URL } from '../../data/catalog';
import { SecurityService } from '../../lib/security';
import { Reveal } from '../../lib/Reveal';

export function HomePage() {
  const { state, navigate, addToCart } = useStore();

  const pillars = [
    {
      icon: Utensils,
      title: 'Silog Meals',
      subtitle: 'Authentic Filipino breakfast',
    },
    {
      icon: Coffee,
      title: 'Brewed Coffee',
      subtitle: 'Freshly made every hour',
    },
    {
      icon: Laptop,
      title: 'Study Friendly',
      subtitle: 'Quiet zones, fast Wi-Fi',
    },
    {
      icon: BadgeDollarSign,
      title: 'Affordable',
      subtitle: 'Meals starting at ₱55',
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[600px] lg:min-h-[680px] w-full flex flex-col justify-between overflow-hidden">
        <img
          src={HERO_BG_URL}
          alt="Warm cozy study cafe interior"
          className="hero-kenburns absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Moody Warm Gradient Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(24, 18, 14, 0.88) 0%, rgba(30, 22, 17, 0.72) 52%, rgba(28, 20, 15, 0.45) 100%)',
          }}
        />
        {/* Slow-drifting ambient light */}
        <div className="hero-orb w-[420px] h-[420px] bg-[#D4B483]/25 -top-32 left-[6%]" aria-hidden="true" />
        <div
          className="hero-orb w-[360px] h-[360px] bg-[#8A5A36]/20 -bottom-36 right-[3%] [animation-delay:-7s]"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-12 sm:pt-20 pb-8 flex-1 flex flex-col justify-center">
          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-extrabold tracking-tight leading-[1.08] max-w-xl">
            <span className="block text-white">Good food.</span>
            <span className="block text-white">Good coffee.</span>
            <span className="block text-[#D4B483]">Good place to study.</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-5 text-sm sm:text-base lg:text-lg text-white/85 max-w-lg leading-relaxed">
            Affordable Filipino breakfast and freshly brewed coffee in a calm space made for
            students and everyday hustlers.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              onClick={() => navigate('menu')}
              className="btn-sheen px-7 py-3.5 rounded-xl bg-[#8A5A36] hover:bg-[#73492A] active:scale-[0.98] text-white font-bold text-xs tracking-widest uppercase shadow-lg hover:shadow-xl"
            >
              ORDER NOW
            </button>
            <button
              onClick={() => navigate('study-space')}
              className="px-7 py-3.5 rounded-xl bg-white/75 hover:bg-white/90 backdrop-blur-md active:scale-[0.98] text-[#1E1916] font-bold text-xs tracking-widest uppercase shadow-md hover:shadow-lg transition-all duration-300"
            >
              STUDY WITH US
            </button>
          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="relative z-10 pb-5 flex flex-col items-center justify-center text-white/75">
          <span className="text-[10px] tracking-widest uppercase mb-1.5">Scroll</span>
          <div className="w-4 h-7 rounded-full border border-white/50 flex justify-center pt-1.5">
            <span className="w-1 h-1.5 rounded-full bg-white animate-bounce" />
          </div>
        </div>
      </section>

      {/* Section 2: TODAY'S PICKS / Meals that make you feel at home */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#8A5A36] mb-2">
              TODAY&apos;S PICKS
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1916] tracking-tight">
              Meals that make you feel at home
            </h2>
          </div>
          <button
            onClick={() => navigate('menu')}
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#8A5A36] hover:text-[#73492A] transition-colors self-start sm:self-auto"
          >
            <span>View Full Menu</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </Reveal>

        <div className="horizontal-marquee-viewport" role="region" aria-label="All menu items">
          <div className="horizontal-marquee-track">
            {[false, true].map((duplicate) => (
              <div
                className="horizontal-marquee-group"
                key={duplicate ? 'duplicate' : 'menu'}
                aria-hidden={duplicate || undefined}
              >
                {state.menuItems.map((item) => (
                  <article
                    key={item.id}
                    onClick={() => addToCart(item)}
                    className="subtle-card spotlight-card group cursor-pointer bg-white rounded-3xl overflow-hidden border border-[#EBE4DC] shadow-sm horizontal-marquee-menu-card"
                  >
                    <div className="relative h-48 sm:h-56 overflow-hidden bg-[#F2ECE4]">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <span className="opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-[#8A5A36] text-white text-xs font-bold shadow">
                        + Quick Add
                      </span>
                    </div>
                    <div className="p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-bold text-lg text-[#1E1916]">{item.name}</h3>
                        <span className="font-extrabold text-base text-[#8A5A36]">
                          {SecurityService.formatCurrency(item.price)}
                        </span>
                      </div>
                      <p className="text-sm text-[#6E645C] mt-1.5">{item.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: WHY STUDENTS LOVE US */}
      <section className="w-full bg-[#F2ECE4] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[#8A5A36] mb-2">
              WHY STUDENTS LOVE US
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1916] tracking-tight">
              Study. Sip. Eat. Repeat.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Reveal
                  as="div"
                  key={pillar.title}
                  delay={index * 70}
                  className="subtle-card spotlight-card group bg-white rounded-3xl p-7 text-center border border-[#EBE4DC] shadow-2xs"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#FAF8F5] border border-[#EBE4DC] text-[#1E1916] flex items-center justify-center mx-auto mb-4 transition-colors duration-300 group-hover:bg-[#F2ECE4]">
                    <Icon className="w-6 h-6 stroke-[2.2]" />
                  </div>
                  <h3 className="font-bold text-base text-[#1E1916]">{pillar.title}</h3>
                  <p className="text-xs sm:text-sm text-[#6E645C] mt-1.5">{pillar.subtitle}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Ready to grab a table? */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 text-center">
        <Reveal>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1E1916] tracking-tight">
            Ready to grab a table?
          </h2>
          <p className="text-sm sm:text-base text-[#6E645C] mt-3">
            Reserve your study spot in seconds.
          </p>
          <button
            onClick={() => navigate('reserve')}
            className="btn-sheen mt-7 px-8 py-4 rounded-xl bg-[#8A5A36] hover:bg-[#73492A] active:scale-[0.98] text-white font-bold text-xs uppercase tracking-widest shadow-md hover:shadow-lg"
          >
            RESERVE A STUDY TABLE
          </button>
        </Reveal>
      </section>
    </div>
  );
}

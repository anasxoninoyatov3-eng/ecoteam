import React from 'react';
import { 
  ArrowRight, Play, Sun, TreePine, Recycle, Cpu, Globe,
  ArrowUpRight, Sparkles, Award, Users, Zap 
} from 'lucide-react';
import { useScrollReveal, useCountUp } from '../hooks/useScrollAnimation';

function StatCounter({ value, suffix, label, color = 'text-white', icon: Icon, iconColor }) {
  const [ref, isVisible] = useScrollReveal(0.3);
  const count = useCountUp(value, 2000, isVisible);

  return (
    <div ref={ref} className={`flex items-center gap-4 reveal ${isVisible ? 'visible' : ''}`}>
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${iconColor} shrink-0`}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <div className={`font-display text-3xl font-extrabold tracking-tight flex items-center gap-1 ${color} stat-number`}>
          {count.toLocaleString()}<span className="text-[#00e676]">{suffix}</span>
        </div>
        <div className="font-body text-xs font-medium text-white/75">{label}</div>
      </div>
    </div>
  );
}

export default function Hero({ onOpenTour }) {
  const [heroRef, heroVisible] = useScrollReveal(0.05);

  return (
    <div className="w-full max-w-7xl mx-auto px-6 pt-8 pb-16 relative" ref={heroRef}>
      
      {/* Aurora background orbs */}
      <div className="aurora-bg">
        <div className="aurora-orb aurora-orb-1" />
        <div className="aurora-orb aurora-orb-2" />
        <div className="aurora-orb aurora-orb-3" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center hero-grid relative z-10">
        
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-6">
          
          {/* Badge — bounces in */}
          <div className={`reveal ${heroVisible ? 'visible' : ''} inline-flex items-center gap-2.5 glass-pill px-4 py-2 text-xs font-body font-bold tracking-wide text-[#00e676] border border-[#00e676]/40 shadow-lg badge-glow`}>
            <span className="text-base">🇺🇿</span>
            <span>Инициатива «Yashil Makon» & Зеленые Инновации</span>
            <span className="relative flex h-2 w-2">
              <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#00e676] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00e676]" />
            </span>
          </div>

          {/* Titles with staggered delay */}
          <div className="space-y-1">
            <h1 className={`reveal delay-100 ${heroVisible ? 'visible' : ''} font-display text-[clamp(3rem,9vw,7rem)] font-extrabold tracking-tight uppercase leading-none text-white`}>
              ECO
            </h1>
            <h2 className={`reveal delay-200 ${heroVisible ? 'visible' : ''} font-display text-[clamp(2rem,6vw,5rem)] font-extrabold tracking-tight uppercase animated-gradient-text leading-tight`}>
              SMART SOLUTIONS
            </h2>
          </div>

          <p className={`reveal delay-300 ${heroVisible ? 'visible' : ''} font-body text-base sm:text-lg text-white/85 max-w-xl font-normal leading-relaxed`}>
            Инновационные технологические решения для устойчивого будущего Узбекистана. 
            Мы объединяем <span className="text-[#00e676] font-semibold">искусственный интеллект</span>, 
            солнечную энергетику <span className="text-[#00e676] font-semibold">300+ дней в году</span> и 
            программу <span className="text-[#00e676] font-semibold">«Yashil Makon»</span> для чистой планеты.
          </p>

          <div className={`reveal delay-400 ${heroVisible ? 'visible' : ''} flex flex-wrap items-center gap-4 pt-2 hero-actions`}>
            <a href="#uzbekistan" className="btn-primary py-3.5 px-8 text-base">
              <span>Экология Узбекистана</span>
              <ArrowRight className="w-5 h-5" />
            </a>
            <button onClick={onOpenTour} className="btn-secondary py-3.5 px-7 text-base group">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-[#00e676] group-hover:text-black transition-all duration-300">
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </div>
              <span>Смотреть тур</span>
            </button>
          </div>
        </div>

        {/* Right — Animated Globe */}
        <div className="lg:col-span-5 flex justify-center relative py-8">
          <div className={`reveal-scale delay-300 ${heroVisible ? 'visible' : ''}`}>
            <div className="globe-container">
              <div className="orbit-ring">
                <div className="orbit-node node-1 icon-pop"><Sun className="w-5 h-5" /></div>
                <div className="orbit-node node-2 icon-pop"><TreePine className="w-5 h-5" /></div>
                <div className="orbit-node node-3 icon-pop"><Recycle className="w-5 h-5" /></div>
                <div className="orbit-node node-4 icon-pop"><Cpu className="w-5 h-5" /></div>
              </div>
              <div className="globe-core flex items-center justify-center">
                <div className="globe-scan" />
                <Globe className="w-24 h-24 text-white/90" />
              </div>
            </div>
          </div>

          {/* Vertical Glass Capsules (Matched to Photo) */}
          <div className="absolute -top-4 right-0 sm:right-2 flex items-start gap-3 sm:gap-4 z-20 pointer-events-auto">
            
            {/* Tall Main Vertical Capsule */}
            <div className={`reveal-right delay-500 ${heroVisible ? 'visible' : ''} glass-capsule w-[115px] sm:w-[130px] h-[350px] p-4 flex flex-col justify-between items-start floating-element group hover:scale-105 transition-transform duration-500`}>
              <div className="capsule-specular" />
              
              {/* Top Stat Number */}
              <div className="relative z-10 pt-2">
                <span className="font-display text-3xl sm:text-4xl font-extrabold text-[#00e676] breathe-glow block leading-none">
                  200
                </span>
                <span className="font-display text-xs font-bold text-[#69f0ae] block mt-0.5 tracking-wider">
                  млн+
                </span>
              </div>

              {/* Middle Description Text */}
              <div className="relative z-10 py-2">
                <p className="font-body text-[11px] sm:text-xs text-white/90 font-medium leading-snug">
                  Деревьев высаживается ежегодно по проекту Yashil Makon.
                </p>
              </div>

              {/* Bottom Glowing Indicator */}
              <div className="relative z-10 w-full pt-3 border-t border-white/15 flex items-center justify-between">
                <span className="font-body text-[9px] font-bold uppercase tracking-wider text-[#00e676]">UZB 🇺🇿</span>
                <div className="w-2.5 h-2.5 rounded-full bg-[#00e676] animate-ping" />
              </div>
            </div>

            {/* Tall Secondary Icon Capsule */}
            <div className={`reveal-right delay-700 ${heroVisible ? 'visible' : ''} glass-capsule w-[75px] sm:w-[85px] h-[310px] p-3 flex flex-col items-center justify-between floating-element-reverse mt-6 group hover:scale-105 transition-transform duration-500`}>
              <div className="capsule-specular" />

              {/* Top Eco Icon Card */}
              <div className="relative z-10 pt-2">
                <div className="w-11 h-11 rounded-2xl bg-[#00e676]/20 border border-[#00e676] flex items-center justify-center text-[#00e676] shadow-[0_0_18px_rgba(0,230,118,0.5)] group-hover:rotate-12 transition-transform duration-300">
                  <Sparkles className="w-5 h-5" />
                </div>
              </div>

              {/* Middle Eco Accent Elements */}
              <div className="relative z-10 flex flex-col items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#00ff87] shadow-[0_0_10px_#00ff87]" />
                <div className="w-0.5 h-16 rounded-full bg-gradient-to-b from-[#00e676] via-[#00e676]/50 to-transparent opacity-70" />
              </div>

              {/* Bottom Dot */}
              <div className="relative z-10 pb-1">
                <div className="w-3 h-3 rounded-full bg-[#00e676]/40 border border-[#00e676] flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#00e676]" />
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Bottom Stats with animated counters */}
      <div className="mt-12 relative z-10">
        <div className="divider-glow mb-8" />
        <div className="glass-panel shimmer-card p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-3 gap-6 border border-white/20 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          <div className="sm:pr-6">
            <StatCounter value={1700000} suffix=" Га" label="Леса Саксаула в Приаралье" color="text-white" icon={Award} iconColor="w-12 h-12 rounded-2xl bg-[#00e676]/20 border border-[#00e676]/40 text-[#00e676]" />
          </div>
          <div className="sm:px-6 pt-4 sm:pt-0">
            <StatCounter value={32} suffix=" ГВт" label="Солнечных ФЭС Электростанций" color="text-[#69f0ae]" icon={Users} iconColor="w-12 h-12 rounded-2xl bg-[#69f0ae]/20 border border-[#69f0ae]/40 text-[#69f0ae]" />
          </div>
          <div className="sm:pl-6 pt-4 sm:pt-0">
            <StatCounter value={200} suffix="M+" label="Саженцев «Yashil Makon»" color="text-white" icon={Zap} iconColor="w-12 h-12 rounded-2xl bg-[#00ff87]/20 border border-[#00ff87]/40 text-[#00ff87]" />
          </div>
        </div>
      </div>
    </div>
  );
}

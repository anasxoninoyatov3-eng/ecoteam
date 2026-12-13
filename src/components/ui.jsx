import React from 'react';
import {
  Trash2, TreePine, ShoppingBag, BatteryCharging, Newspaper, Recycle, GlassWater,
  Droplets, Bird, Lightbulb, Presentation, Users, Leaf, Loader2,
} from 'lucide-react';

const ICONS = { Trash2, TreePine, ShoppingBag, BatteryCharging, Newspaper, Recycle, GlassWater, Droplets, Bird, Lightbulb, Presentation, Users };

export function ChallengeIcon({ name, className = 'w-6 h-6' }) {
  const Icon = ICONS[name] || Leaf;
  return <Icon className={className} />;
}

export function SectionHeader({ badge, title, children, align = 'center' }) {
  return (
    <div className={`mb-10 space-y-3 ${align === 'center' ? 'text-center' : ''}`}>
      <p className="font-body text-sm font-semibold text-clay">{badge}</p>
      <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink leading-tight">{title}</h2>
      {children}
    </div>
  );
}

export function Avatar({ name, url, size = 40 }) {
  const initials = (name || '?').trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  const style = { width: size, height: size };
  if (url) {
    return <img src={url} alt="" style={style} referrerPolicy="no-referrer" className="rounded-full object-cover border border-leaf/60 shrink-0" />;
  }
  return (
    <div style={{ ...style, fontSize: size * 0.38 }} className="rounded-full bg-leaf text-white font-display font-semibold flex items-center justify-center shrink-0">
      {initials}
    </div>
  );
}

export function Spinner({ label }) {
  return (
    <div className="flex items-center justify-center gap-3 py-12 text-ink/70 font-body text-sm">
      <Loader2 className="w-5 h-5 animate-spin text-leaf" />
      {label && <span>{label}</span>}
    </div>
  );
}

export function PageShell({ children }) {
  return <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-20 relative z-10 min-h-[70vh]">{children}</main>;
}

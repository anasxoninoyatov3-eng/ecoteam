import React, { useState } from 'react';
import { Sliders, BarChart3, ArrowRight } from 'lucide-react';

export default function Calculator({ onOpenContact }) {
  const [electricity, setElectricity] = useState(280);
  const [transport, setTransport] = useState(35);
  const [recyclingRate, setRecyclingRate] = useState(45);
  const [solarUsage, setSolarUsage] = useState(25);

  const rawCarbon = (electricity * 0.45) + (transport * 365 * 0.19) / 12;
  const reductionFactor = (recyclingRate * 0.003) + (solarUsage * 0.005);
  const netCarbon = Math.max(18, Math.round(rawCarbon * (1 - reductionFactor)));

  return (
    <div className="calculator-section-wrapper">
    <section id="calculator" className="py-20 px-6 max-w-7xl mx-auto relative z-10">
      <div className="glass-panel p-8 sm:p-12 border border-[#00e676]/40 relative overflow-hidden">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 glass-pill px-4 py-1.5 text-xs font-body font-bold text-[#00e676] border border-[#00e676]/30 uppercase tracking-widest mb-3">
                <Sliders className="w-3.5 h-3.5" /> ИИ-Эко Аналитика
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                Рассчитайте Свой <span className="green-accent-text">Углеродный След</span>
              </h2>
              <p className="font-body text-sm text-white/80 mt-2">
                Используйте калькулятор для оценки ежемесячных выбросов CO₂ и потенциальной экономии ресурсов.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm font-body">
                <span className="text-white/90 font-semibold">Электроэнергия (кВт⋅ч / месяц)</span>
                <span className="text-[#00e676] font-bold">{electricity} кВт⋅ч</span>
              </div>
              <input 
                type="range" 
                min="50" 
                max="1000" 
                value={electricity}
                onChange={(e) => setElectricity(Number(e.target.value))}
                className="w-full accent-[#00e676] bg-white/10 h-2 rounded-lg cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm font-body">
                <span className="text-white/90 font-semibold">Ежедневный транспорт (км / день)</span>
                <span className="text-[#00e676] font-bold">{transport} км</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="150" 
                value={transport}
                onChange={(e) => setTransport(Number(e.target.value))}
                className="w-full accent-[#00e676] bg-white/10 h-2 rounded-lg cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm font-body">
                <span className="text-white/90 font-semibold">Сортировка отходов (%)</span>
                <span className="text-[#00e676] font-bold">{recyclingRate}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={recyclingRate}
                onChange={(e) => setRecyclingRate(Number(e.target.value))}
                className="w-full accent-[#00e676] bg-white/10 h-2 rounded-lg cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm font-body">
                <span className="text-white/90 font-semibold">Солнечные панели & Возобновляемая энергия (%)</span>
                <span className="text-[#00e676] font-bold">{solarUsage}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={solarUsage}
                onChange={(e) => setSolarUsage(Number(e.target.value))}
                className="w-full accent-[#00e676] bg-white/10 h-2 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center justify-center text-center p-8 rounded-3xl bg-white/5 border border-white/15 shadow-2xl">
            <div className="w-16 h-16 rounded-2xl bg-[#00e676]/20 border border-[#00e676]/40 flex items-center justify-center text-[#00e676] mb-4">
              <BarChart3 className="w-8 h-8" />
            </div>
            <span className="font-body text-xs font-bold uppercase tracking-widest text-white/70">
              Расчетный Выброс CO₂
            </span>
            <div className="font-display text-5xl font-extrabold text-white my-3 tracking-tight">
              {netCarbon} <span className="font-body text-2xl text-[#00e676] font-bold">кг / мес</span>
            </div>

            <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden my-4">
              <div 
                className="bg-gradient-to-r from-[#00e676] to-[#00ff87] h-full transition-all duration-500 rounded-full"
                style={{ width: `${Math.min(100, (netCarbon / 300) * 100)}%` }}
              />
            </div>

            <p className="font-body text-xs text-white/80 leading-relaxed mb-6">
              Внедрение решений EcoTec в Узбекистане позволит снизить ваши выбросы на 
              <span className="text-[#00e676] font-bold"> {Math.round(netCarbon * 0.42)} кг CO₂ </span> 
              ежемесячно.
            </p>

            <button 
              onClick={onOpenContact}
              className="btn-primary w-full justify-center"
            >
              <span>Получить Персональный План</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </section>
    </div>
  );
}

import React, { useState } from 'react';
import { 
  Sparkles, 
  MapPin, 
  ArrowRight, 
  TreePine, 
  Wind, 
  Sun, 
  Droplets, 
  CheckCircle2 
} from 'lucide-react';

export default function UzbekistanEcology() {
  const [activeUzbRegion, setActiveUzbRegion] = useState('tashkent');

  const uzbekRegions = {
    tashkent: {
      title: "Ташкент и Столичный Регион",
      badge: "Проект «Yashil Makon»",
      photo: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1000&auto=format&fit=crop",
      desc: "Формирование «Зеленого пояса» вокруг столицы, высадка более 2 миллионов деревьев и установка станций мониторинга воздуха PM2.5.",
      metrics: [
        { label: "Высажено деревьев", value: "2.4 млн" },
        { label: "Зеленые зоны", value: "+38%" },
        { label: "Станций PM2.5", value: "42 объекта" }
      ]
    },
    aral: {
      title: "Приаралье и Каракалпакстан (Муйнак)",
      badge: "Лес Саксаула",
      photo: "https://images.unsplash.com/photo-1509391365360-2e959784a276?q=80&w=1000&auto=format&fit=crop",
      desc: "Экологический проект по созданию лесных защитных полос саксаула на осушенном дне Аральского моря (более 1.7 млн га) для сдерживания солевых бурь.",
      metrics: [
        { label: "Площадь посадок", value: "1.7 млн га" },
        { label: "Подавление пыли", value: "-65%" },
        { label: "Эко-патрули", value: "120 единиц" }
      ]
    },
    navoi: {
      title: "Навои, Самарканд & Бухара",
      badge: "«Солнечный Узбекистан»",
      photo: "https://images.unsplash.com/photo-1509391365360-2e959784a276?q=80&w=1000&auto=format&fit=crop",
      desc: "Использование 300+ солнечных дней в году. Запуск мощнейших фотоэлектрических станций (ФЭС) общей мощностью свыше 3 ГВт.",
      metrics: [
        { label: "Мощность ФЭС", value: "3.2 ГВт" },
        { label: "Солнечные дни", value: "320 дней/год" },
        { label: "Чистая энергия", value: "4.5 млрд кВт⋅ч" }
      ]
    },
    fergana: {
      title: "Ферганская Долина",
      badge: "Умное Водосбережение",
      photo: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1000&auto=format&fit=crop",
      desc: "Модернизация оросительных систем рек Сырдарья и Амударья, капельное орошение и Zero-Waste переработка агроотходов.",
      metrics: [
        { label: "Экономия воды", value: "450 млн м³" },
        { label: "Капельное орошение", value: "140 тыс га" },
        { label: "Переработка агро", value: "88%" }
      ]
    }
  };

  const uzbekInitiatives = [
    {
      id: "i1",
      title: "Национальный Проект «Yashil Makon»",
      tag: "Узбекистан 2030",
      icon: <TreePine className="w-7 h-7 text-[#00e676]" />,
      desc: "Масштабная государственная программа высадки 200 миллионов деревьев и кустарников ежегодно по всему Узбекистану.",
      impact: "Увеличение площади зеленых насаждений в городах до 30%."
    },
    {
      id: "i2",
      title: "Зеленый Щит Аральского Моря",
      tag: "Экология Приаралья",
      icon: <Wind className="w-7 h-7 text-teal-400" />,
      desc: "Посадка засухоустойчивых растений (саксаул, черкез, кандым) для превращения солончака в устойчивый биоценоз.",
      impact: "Защита регионов Центральной Азии от токсичных солевых аэрозолей."
    },
    {
      id: "i3",
      title: "Солнечные Электростанции ФЭС",
      tag: "Green Energy UZ",
      icon: <Sun className="w-7 h-7 text-yellow-400" />,
      desc: "Строительство гигантских солнечных парков в Навои, Самарканде, Бухаре, Джизаке и Сурхандарье.",
      impact: "Сокращение выбросов CO₂ на 5.8 млн тонн в год."
    },
    {
      id: "i4",
      title: "Цифровой Учет Водных Ресурсов",
      tag: "Smart Water UZ",
      icon: <Droplets className="w-7 h-7 text-cyan-400" />,
      desc: "Установка ультразвуковых датчиков Smart Water на каналах и магистралях бассейнов Амударьи и Сырдарьи.",
      impact: "Сокращение потерь поливной воды на 35%."
    }
  ];

  return (
    <section id="uzbekistan" className="uzb-section-wrapper py-24 px-6 relative">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 glass-pill px-4 py-2 text-xs font-body font-bold text-[#00e676] border border-[#00e676]/40 uppercase tracking-widest">
            <span className="text-sm">🇺🇿</span> Экологическая Стратегия Узбекистана
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Зеленая Трансформация <span className="green-accent-text">Узбекистана</span>
          </h2>
          <p className="font-body text-base text-white/80 leading-relaxed">
            От восстановления биосферы Аральского моря до высадки 200 миллионов деревьев в рамках 
            проекта «Yashil Makon» и создания крупнейших солнечных парков Центральной Азии.
          </p>
        </div>

        {/* Region Selector Tabs & Display Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-center">
          
          <div className="lg:col-span-5 space-y-3">
            {Object.keys(uzbekRegions).map((key) => {
              const isSelected = activeUzbRegion === key;
              return (
                <div
                  key={key}
                  onClick={() => setActiveUzbRegion(key)}
                  className={`glass-panel p-5 cursor-pointer flex items-center justify-between border transition-all duration-300 ${
                    isSelected 
                      ? 'border-[#00e676] bg-[#0e2c1a]/90 shadow-xl shadow-[#00e676]/20 scale-[1.02]' 
                      : 'border-white/10 hover:border-white/30'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${
                      isSelected ? 'bg-[#00e676] text-black' : 'bg-white/10 text-white'
                    }`}>
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-base text-white">{uzbekRegions[key].title}</h4>
                      <span className="font-body text-xs text-[#00e676]">{uzbekRegions[key].badge}</span>
                    </div>
                  </div>
                  <ArrowRight className={`w-5 h-5 transition-transform ${isSelected ? 'text-[#00e676] translate-x-1' : 'text-white/40'}`} />
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <div className="glass-panel p-8 border border-[#00e676]/40 relative overflow-hidden min-h-[380px] flex flex-col justify-between group">
              
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-30 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700 pointer-events-none"
                style={{ backgroundImage: `url(${uzbekRegions[activeUzbRegion].photo})` }}
              />

              <div className="relative z-10 space-y-4">
                <div className="inline-flex items-center gap-2 glass-pill px-3 py-1 text-xs font-body font-bold text-[#00e676] border border-[#00e676]/40">
                  <Sparkles className="w-3.5 h-3.5" />
                  {uzbekRegions[activeUzbRegion].badge}
                </div>
                
                <h3 className="font-heading text-3xl font-extrabold text-white">
                  {uzbekRegions[activeUzbRegion].title}
                </h3>
                
                <p className="font-body text-sm sm:text-base text-white/90 leading-relaxed">
                  {uzbekRegions[activeUzbRegion].desc}
                </p>
              </div>

              <div className="relative z-10 grid grid-cols-3 gap-4 pt-6 border-t border-white/15 mt-6">
                {uzbekRegions[activeUzbRegion].metrics.map((m, i) => (
                  <div key={i} className="p-3 rounded-2xl bg-black/40 backdrop-blur-md border border-white/10 text-center">
                    <div className="font-display text-xl font-extrabold text-[#00e676]">{m.value}</div>
                    <div className="font-body text-[11px] text-white/75 mt-0.5">{m.label}</div>
                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>

        {/* 4 Initiatives Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {uzbekInitiatives.map((item) => (
            <div 
              key={item.id}
              className="glass-panel p-6 border border-white/10 hover:border-[#00e676]/50 flex flex-col justify-between group hover:-translate-y-2 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <span className="font-body text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#00e676]/10 text-[#00e676] border border-[#00e676]/30">
                    {item.tag}
                  </span>
                </div>
                <h4 className="font-heading text-lg font-bold text-white mb-2 group-hover:text-[#00e676] transition-colors">
                  {item.title}
                </h4>
                <p className="font-body text-xs text-white/75 leading-relaxed mb-4">
                  {item.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-white/10">
                <span className="font-body text-[11px] text-[#00e676] font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  {item.impact}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

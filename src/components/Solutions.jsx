import React from 'react';
import { 
  Sparkles, 
  Sun, 
  Wind, 
  Recycle, 
  TreePine, 
  Waves, 
  Cpu, 
  ArrowUpRight 
} from 'lucide-react';

export default function Solutions({ onSelectSolution }) {
  const solutions = [
    {
      id: 1,
      title: "Интеллектуальные Солнечные Сети",
      category: "Солнечная Энергия",
      icon: <Sun className="w-8 h-8 text-emerald-400" />,
      tag: "Solar Tech",
      desc: "Умные панели с двусторонним улавливанием света и трекингом солнца под управлением ИИ.",
      impact: "До +35% к эффективности по сравнению с традиционными панелями.",
      details: "Система автоматически поворачивается по траектории наивысшей инсоляции и оптимизирует распределение электроэнергии в накопительные батареи."
    },
    {
      id: 2,
      title: "Ветрогенерация Нового Поколения",
      category: "Ветроэнергетика",
      icon: <Wind className="w-8 h-8 text-teal-400" />,
      tag: "Wind Innovation",
      desc: "Бесшумные вертикальные турбины для городских условий и прибрежных территорий.",
      impact: "Работают даже при минимальном ветре от 1.5 м/с.",
      details: "Аэродинамический дизайн лопастей минимизирует трение воздуха и полностью безопасен для птиц и городской экосистемы."
    },
    {
      id: 3,
      title: "Циркулярная Переработка Отходов",
      category: "Zero-Waste",
      icon: <Recycle className="w-8 h-8 text-green-400" />,
      tag: "Circular Tech",
      desc: "Автоматизированные комплексы сортировки вторсырья с нейросетями оптического распознавания.",
      impact: "Точность сортировки пластика и металла до 99.4%.",
      details: "Сканеры мгновенно определяют марку полимера и отправляют отходы в соответствующие контейнеры вторичной переработки."
    },
    {
      id: 4,
      title: "Автономное Лесовосстановление",
      category: "Экология",
      icon: <TreePine className="w-8 h-8 text-emerald-300" />,
      tag: "AI Reforestation",
      desc: "Флот дронов для высадки семенных капсул на труднодоступных и выгоревших территориях.",
      impact: "До 40,000 деревьев в день силами одной операторской группы.",
      details: "Капсулы содержат питательный биогель и защитный слой, обеспечивающий приживаемость семян свыше 85%."
    },
    {
      id: 5,
      title: "Очистка Океанических Акваторий",
      category: "Гидрология",
      icon: <Waves className="w-8 h-8 text-cyan-400" />,
      tag: "Ocean Cleanup",
      desc: "Плавучие автономные барьеры с солнечными батареями для сбора микропластика.",
      impact: "Улавливание до 5 тонн пластика ежесуточно.",
      details: "Система использует морские течения для естественного сбора мусора без вреда для морской фауны."
    },
    {
      id: 6,
      title: "Умный Энергомониторинг EcoGrid",
      category: "Smart Grid",
      icon: <Cpu className="w-8 h-8 text-emerald-400" />,
      tag: "AI Analytics",
      desc: "Платформа для мониторинга энергобаланса зданий и предотвращения утечек тепла.",
      impact: "Снижение энергопотребления на 25-40%.",
      details: "ИИ в реальном времени регулирует освещение, вентиляцию и микроклимат в зависимости от загрузки помещений."
    }
  ];

  return (
    <div className="solutions-section-wrapper">
    <section id="solutions" className="py-24 px-6 max-w-7xl mx-auto relative z-10">
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <div className="inline-flex items-center gap-2 glass-pill px-4 py-2 text-xs font-body font-bold text-[#00e676] border border-[#00e676]/30 uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5" /> Направление Технологий
        </div>
        <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
          Глобальные Эко-Решения <span className="green-accent-text">EcoTec</span>
        </h2>
        <p className="font-body text-base text-white/80 leading-relaxed">
          Мы проектируем и внедряем программные и аппаратные решения, 
          которые меняют стандарты потребления ресурсов.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {solutions.map((item) => (
          <div 
            key={item.id}
            onClick={() => onSelectSolution(item)}
            className="glass-panel p-8 cursor-pointer flex flex-col justify-between group hover:-translate-y-2 transition-all duration-300 border border-white/10 hover:border-[#00e676]/50 shadow-xl"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <span className="font-body text-xs font-semibold px-3 py-1 rounded-full bg-[#00e676]/10 text-[#00e676] border border-[#00e676]/30">
                  {item.tag}
                </span>
              </div>
              
              <h3 className="font-heading text-xl font-bold text-white mb-2 group-hover:text-[#00e676] transition-colors">
                {item.title}
              </h3>
              
              <p className="font-body text-sm text-white/75 mb-4 leading-relaxed">
                {item.desc}
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="font-body text-xs text-[#00e676] font-semibold">{item.impact}</span>
              <div className="w-8 h-8 rounded-full bg-white/5 group-hover:bg-[#00e676] group-hover:text-black flex items-center justify-center transition-colors">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
    </div>
  );
}

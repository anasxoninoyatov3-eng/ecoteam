import React from 'react';
import { Leaf, Send } from 'lucide-react';

export default function Footer({ onOpenContact }) {
  return (
    <footer className="border-t border-white/10 bg-[#020904]/90 backdrop-blur-sm py-16 px-6 relative z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        
        <div className="space-y-4 md:col-span-1">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#00e676] to-[#00a843] flex items-center justify-center text-black font-bold">
              <Leaf className="w-5 h-5" />
            </div>
            <span className="font-display text-xl font-extrabold tracking-tight text-white">
              Eco<span className="text-[#00e676]">Tec</span> UZ
            </span>
          </div>
          <p className="font-body text-xs text-white/65 leading-relaxed">
            Инновационные эко-технологии, программа «Yashil Makon» и солнечные микросети в Узбекистане.
          </p>
        </div>

        <div>
          <h4 className="font-body text-sm font-bold text-white mb-4 uppercase tracking-wider">Навигация</h4>
          <ul className="font-body space-y-2.5 text-xs text-white/75">
            <li><a href="#home" className="hover:text-[#00e676] transition-colors">Главная</a></li>
            <li><a href="#uzbekistan" className="hover:text-[#00e676] transition-colors">Экология Узбекистана</a></li>
            <li><a href="#solutions" className="hover:text-[#00e676] transition-colors">Эко-Решения</a></li>
            <li><a href="#calculator" className="hover:text-[#00e676] transition-colors">Калькулятор CO₂</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-body text-sm font-bold text-white mb-4 uppercase tracking-wider">Инициативы UZ</h4>
          <ul className="font-body space-y-2.5 text-xs text-white/75">
            <li><span className="hover:text-[#00e676] cursor-pointer">Проект «Yashil Makon»</span></li>
            <li><span className="hover:text-[#00e676] cursor-pointer">Леса Саксаула в Приаралье</span></li>
            <li><span className="hover:text-[#00e676] cursor-pointer">Солнечные ФЭС в Навои</span></li>
            <li><span className="hover:text-[#00e676] cursor-pointer">Умное Водосбережение</span></li>
          </ul>
        </div>

        <div>
          <h4 className="font-body text-sm font-bold text-white mb-4 uppercase tracking-wider">Связаться</h4>
          <p className="font-body text-xs text-white/75 mb-4">
            Подпишитесь на рассылку экологических инициатив в Узбекистане.
          </p>
          <button 
            onClick={onOpenContact}
            className="btn-primary py-2.5 px-5 text-xs w-full justify-center"
          >
            <span>Присоединиться</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

      <div className="max-w-7xl mx-auto pt-12 mt-12 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4 font-body">
        <p>© 2026 EcoTec Uzbekistan. Все права защищены.</p>
        <div className="flex items-center gap-6">
          <span className="hover:text-white cursor-pointer">Политика конфиденциальности</span>
          <span className="hover:text-white cursor-pointer">Условия использования</span>
        </div>
      </div>
    </footer>
  );
}

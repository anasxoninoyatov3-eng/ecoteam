import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Faq() {
  const [activeFaq, setActiveFaq] = useState(null);

  const faqList = [
    {
      q: "Каковы особенности экологических проектов в Узбекистане?",
      a: "Узбекистан обладает уникальными климатическими условиями: более 300 солнечных дней в году для солнечной энергетики и важной задачей по озеленению высохшего дна Аральского моря (программа «Yashil Makon»)."
    },
    {
      q: "Как технологии EcoTec помогают компании сократить углеродный след?",
      a: "Мы объединяем датчики IoT, алгоритмы машинного обучения и экологичные материалы для оптимизации энергоресурсов, автоматизации вторичной переработки и мониторинга выбросов CO₂ в реальном времени."
    },
    {
      q: "Каким образом волонтеры и жители могут присоединиться к Yashil Makon?",
      a: "Через нашу платформу вы можете зарегистрировать участие в сезонах посадки деревьев в Ташкенте, Самарканде, Бухаре или получить саженцы для высадки в своем махаллинском сходе."
    },
    {
      q: "Какая окупаемость у внедрения солнечных ФЭС в Узбекистане?",
      a: "За счет высокого уровня инсоляции окупаемость солнечных панелей для коммерческих и частных объектов составляет от 2.5 до 4 лет с гарантированной службой оборудования более 25 лет."
    }
  ];

  return (
    <div className="faq-footer-wrapper">
    <section id="faq" className="py-20 px-6 max-w-5xl mx-auto relative z-10">
      <div className="text-center mb-16 space-y-3">
        <div className="inline-flex items-center gap-2 glass-pill px-4 py-1.5 text-xs font-body font-bold text-[#00e676] border border-[#00e676]/30 uppercase tracking-widest">
          Часто Задаваемые Вопросы
        </div>
        <h2 className="font-display text-4xl font-extrabold text-white">Вопросы и Ответы</h2>
      </div>

      <div className="space-y-4">
        {faqList.map((item, idx) => (
          <div 
            key={idx}
            className="glass-panel overflow-hidden border border-white/10 transition-colors"
          >
            <button
              onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
              className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
            >
              <span className="font-heading font-bold text-lg text-white hover:text-[#00e676] transition-colors">
                {item.q}
              </span>
              <div className={`w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0 transition-transform ${activeFaq === idx ? 'rotate-180 bg-[#00e676] text-black' : 'text-white'}`}>
                <ChevronDown className="w-5 h-5" />
              </div>
            </button>
            
            {activeFaq === idx && (
              <div className="px-6 pb-6 pt-2 font-body text-sm text-white/80 leading-relaxed border-t border-white/5">
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
    </div>
  );
}

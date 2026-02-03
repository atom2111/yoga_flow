"use client";

import { Meteors } from "@/components/ui/meteors"; // Проверь путь
import { TextAnimate } from "@/components/ui/text-animate"; // Используем твой существующий компонент
import { motion } from "framer-motion";

export default function Philosophy() {
  return (
    <section className="py-20 px-4 bg-stone-50">
      <div className="max-w-6xl mx-auto">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Левая часть: Текст */}
          <div className="space-y-6">
            <h2 className="text-4xl font-light text-stone-800 tracking-wide uppercase">
              Путь к себе
            </h2>
            
            <div className="text-stone-600 text-lg leading-relaxed space-y-4">
              <p>
                В суете большого города мы часто теряем связь с собственным "Я". 
                Наша студия — это убежище, где время замедляется.
              </p>
              <p>
                Мы верим, что йога — это не просто упражнения, а способ вернуть 
                ясность ума и легкость тела.
              </p>
            </div>

            {/* Простая статистика с анимацией появления */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-stone-200">
              {[
                { label: "Учеников", val: "500+" },
                { label: "Мастеров", val: "12" },
                { label: "Лет опыта", val: "8" },
              ].map((stat, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.2, duration: 0.5 }}
                >
                  <div className="text-2xl font-bold text-stone-900">{stat.val}</div>
                  <div className="text-sm text-stone-500">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Правая часть: Атмосферная карточка с Метеорами */}
          <div className="relative h-[400px] w-full overflow-hidden rounded-[2rem] bg-stone-900 shadow-2xl flex flex-col items-center justify-center text-center p-8 border border-stone-800">
            
            {/* Компонент Метеоров (на заднем плане) */}
            <Meteors number={20} />
            
            {/* Контент поверх метеоров */}
            <div className="relative z-10 space-y-4 max-w-sm">
              <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌙</span>
              </div>
              
              <h3 className="text-2xl font-bold text-white tracking-wide">
                Вечерняя медитация
              </h3>
              
              <p className="text-stone-300 text-sm leading-relaxed">
                Погрузись в атмосферу полного покоя. 
                Практики под звездным небом, помогающие 
                отпустить мысли уходящего дня.
              </p>

              <button className="mt-6 px-6 py-2 rounded-full border border-white/20 text-white text-sm hover:bg-white/10 transition-colors cursor-none">
                Узнать подробнее
              </button>
            </div>

            {/* Декоративный градиент снизу */}
            <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-stone-900 to-transparent pointer-events-none" />
          </div>

        </div>
      </div>
    </section>
  );
}
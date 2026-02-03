"use client";

import { NeonGradientCard } from "@/components/ui/neon-gradient-card";
import { motion, Variants } from "framer-motion";
import Image from "next/image";
// 1. Импортируем Метеоры
import { Meteors } from "@/components/ui/meteors"; // Проверь путь

const classes = [
  {
    title: "Утренняя Хатха",
    time: "08:00 - 09:30",
    desc: "Мягкое пробуждение тела и духа. Идеальный старт дня.",
    color1: "#fbbf24",
    color2: "#f87171",
    imageSrc: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Vinyasa Flow",
    time: "18:00 - 19:30",
    desc: "Динамичная практика. Почувствуй поток энергии.",
    color1: "#c084fc",
    color2: "#818cf8",
    imageSrc: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Sound Healing",
    time: "20:00 - 21:00",
    desc: "Глубокая медитация под звуки тибетских чаш.",
    color1: "#34d399",
    color2: "#2dd4bf",
    imageSrc: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
        duration: 0.5,
        ease: "easeOut" 
    } 
  },
};

export default function Classes() {
  return (
    // 2. Меняем фон секции на темный и добавляем relative для метеоров
    <section className="py-24 px-4 bg-stone-950 relative overflow-hidden">
      
      {/* 3. Добавляем Метеоры на фон */}
      <div className="absolute inset-0 h-full w-full top-0 left-0 pointer-events-none">
          <Meteors number={20} />
      </div>

      {/* Добавляем z-10, чтобы контент был поверх метеоров */}
      <div className="max-w-6xl mx-auto relative z-10">
        
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          // 4. Меняем цвет заголовка на белый (text-white)
          className="text-4xl font-light text-center mb-16 uppercase tracking-[0.2em] text-white"
        >
          Расписание Практик
        </motion.h2>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {classes.map((item, index) => (
            <motion.div key={index} variants={cardVariants}>
              
              <div
                // Добавили bg-stone-900/50 для подложки на мобилках
                className="h-[420px] rounded-[var(--radius)] transform-gpu transition-transform duration-300 ease-out will-change-transform backface-invisible md:hover:-translate-y-2 bg-stone-900/50"
              >
                <NeonGradientCard
                  // 5. Заменили bg-white на bg-stone-900, чтобы сама карточка была темной
                  className="max-w-sm h-full items-center justify-center text-center overflow-hidden rounded-[var(--radius)] bg-stone-900"
                  borderSize={3}
                  neonColors={{ firstColor: item.color1, secondColor: item.color2 }}
                >
                  
                  <div className="relative h-full w-full p-8 rounded-[var(--radius)] flex flex-col justify-between group/card">
                    
                    <Image 
                      src={item.imageSrc} 
                      alt={item.title}
                      fill
                      className="object-cover z-0 transition-transform duration-700 group-hover/card:scale-110"
                    />
                    
                    {/* Оверлей сделали чуть темнее для контраста */}
                    <div className="absolute inset-0 bg-black/70 z-10 transition-opacity duration-300 group-hover/card:bg-black/80" />

                    <div className="relative z-20 flex flex-col h-full justify-between">
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-2 tracking-wide drop-shadow-sm">{item.title}</h3>
                        <div className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-semibold text-white mb-6 border border-white/10">
                          {item.time}
                        </div>
                        <p className="text-stone-200 leading-relaxed mb-8 font-medium drop-shadow-sm">
                          {item.desc}
                        </p>
                      </div>
                      
                      <button className="group relative w-full overflow-hidden rounded-xl bg-white/90 backdrop-blur-sm px-4 py-3 text-stone-900 transition-all hover:bg-white active:scale-95">
                        <div className="flex items-center justify-center gap-2 transition-transform duration-300 group-hover:scale-105">
                          <span className="font-medium tracking-wide">Записаться</span>
                          <svg 
                            xmlns="http://www.w3.org/2000/svg" 
                            width="16" 
                            height="16" 
                            viewBox="0 0 24 24" 
                            fill="none" 
                            stroke="currentColor" 
                            strokeWidth="2" 
                            strokeLinecap="round" 
                            strokeLinejoin="round"
                            className="transition-transform duration-300 group-hover:translate-x-1"
                          >
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </div>
                      </button>
                    </div>
                    
                  </div>

                </NeonGradientCard>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
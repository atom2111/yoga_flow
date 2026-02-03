"use client";

import { VideoText } from "@/components/ui/video-text"; // Проверь путь к файлу
import { TextAnimate } from "@/components/ui/text-animate"; // Проверь путь к файлу
import { ShinyButton } from "@/components/ui/shiny-button";
import { CoolMode } from "@/components/ui/cool-mode";

export default function Hero() {
    return (
        <section className="flex min-h-screen flex-col items-center justify-center gap-8 py-20 text-center bg-stone-50">

            {/* 1. Исправленный VideoText 
         - Используем 'src' вместо 'videoSrc'
         - Текст пишем внутри тегов
         - Размер шрифта регулируем через fontSize (15-20 это ~15vw, очень крупно)
      */}
            <div className="relative w-full h-64 flex items-center justify-center overflow-hidden">
                <VideoText
                    src="https://assets.mixkit.co/videos/43737/43737-720.mp4"
                    className="font-black uppercase"
                    fontSize={15}
                >
                    YOGA FLOW
                </VideoText>
            </div>

            <div className="max-w-md text-stone-600 px-4">
                {/* 2. Исправленный TextAnimate
           Скорее всего, он тоже ждет текст внутри тегов, а не как prop.
           Если будет ошибка, скинь код text-animate.tsx.
        */}
                <TextAnimate className="text-lg">
                    Найди баланс между телом и разумом. Присоединяйся к нашим утренним практикам.
                </TextAnimate>
            </div>

            <CoolMode>
  <ShinyButton 
    className="bg-orange-400 text-white hover:bg-orange-500 px-8 py-4 rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(251,146,60,0.3)] hover:shadow-[0_0_30px_rgba(251,146,60,0.5)] border-none"
  >
    <span className="font-medium tracking-wide">Записаться на урок</span>
  </ShinyButton>
</CoolMode>
        </section>
    );
}
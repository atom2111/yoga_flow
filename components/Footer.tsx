"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-400 border-t border-stone-800">
      <div className="max-w-6xl mx-auto px-4 py-16">
        
        {/* Основная сетка: 4 колонки на ПК, 1 на телефоне */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* 1. Логотип и Описание */}
          <div className="space-y-4">
            <h3 className="text-2xl font-light text-white tracking-widest uppercase">
              Yoga Flow
            </h3>
            <p className="text-sm leading-relaxed max-w-xs">
              Пространство для восстановления баланса души и тела. 
              Присоединяйтесь к нашему сообществу осознанных людей.
            </p>
          </div>

          {/* 2. Навигация */}
          <div>
            <h4 className="text-white font-medium mb-6">Студия</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="#" className="hover:text-emerald-400 transition-colors">Расписание</Link>
              </li>
              <li>
                <Link href="#" className="hover:text-emerald-400 transition-colors">Наши мастера</Link>
              </li>
              <li>
                <Link href="#" className="hover:text-emerald-400 transition-colors">Цены и абонементы</Link>
              </li>
              <li>
                <Link href="#" className="hover:text-emerald-400 transition-colors">Ретриты</Link>
              </li>
            </ul>
          </div>

          {/* 3. Контакты */}
          <div>
            <h4 className="text-white font-medium mb-6">Контакты</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-stone-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                <span>Москва, ул. Тишины, д. 12<br/>БЦ "Harmony", 3 этаж</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-stone-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                <span>+7 (999) 000-00-00</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-stone-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                <span>hello@yogaflow.com</span>
              </li>
            </ul>
          </div>

          {/* 4. Рассылка и Соцсети */}
          <div>
            <h4 className="text-white font-medium mb-6">Будьте в курсе</h4>
            <p className="text-xs mb-4">Подпишитесь на новости и анонсы ретритов.</p>
            
            <form className="flex gap-2 mb-8">
              <input 
                type="email" 
                placeholder="Ваш email" 
                className="w-full bg-stone-900 border border-stone-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-stone-600 transition-colors"
              />
              <button type="button" className="bg-white text-stone-950 px-4 py-2 rounded-lg text-sm font-medium hover:bg-stone-200 transition-colors">
                OK
              </button>
            </form>

            <div className="flex gap-4">
              {/* Instagram */}
              <a href="#" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center hover:bg-stone-800 hover:text-white transition-all group">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" strokeWidth="2"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" strokeWidth="2"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeWidth="2"></line></svg>
              </a>
              {/* Telegram */}
              <a href="#" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center hover:bg-stone-800 hover:text-white transition-all">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
              </a>
              {/* YouTube */}
              <a href="#" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center hover:bg-stone-800 hover:text-white transition-all">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              </a>
            </div>
          </div>

        </div>

        {/* Нижняя полоска с копирайтом */}
        <div className="pt-8 border-t border-stone-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© 2026 Yoga Flow Studio. Все права защищены.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-stone-200">Политика конфиденциальности</Link>
            <Link href="#" className="hover:text-stone-200">Договор оферты</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
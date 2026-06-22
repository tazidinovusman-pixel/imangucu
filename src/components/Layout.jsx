import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, BookOpen, CheckSquare, User, Settings, Sun, Moon, X } from 'lucide-react';

export default function Layout() {
  const [isOpenMenu, setIsOpenMenu] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const location = useLocation();

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const navItems = [
    { path: '/', icon: Home, label: 'Дом' },
    { path: '/quiz', icon: CheckSquare, label: 'Тест' },
    { path: '/knowledge', icon: BookOpen, label: 'Знания' },
    { path: '/profile', icon: User, label: 'Профиль' },
  ];

  return (
    <div className={`min-h-screen flex justify-center ${isDarkMode ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-900'}`}>
      
      {/* Контейнер-оболочка (h-screen и overflow-hidden, чтобы приложение не скроллилось целиком, как нативка) */}
      <div className={`w-full max-w-md h-screen flex flex-col relative shadow-2xl ${isDarkMode ? 'bg-slate-800' : 'bg-white'}`}>
        
        {/* ВЕРХНЯЯ ШАПКА */}
        <header className="p-4 flex justify-between items-center border-b border-opacity-10 border-gray-500 bg-inherit z-40">
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg tracking-wide text-emerald-600">IMANGUCU</span>
          </div>
          
          <button 
            onClick={() => setIsOpenMenu(true)}
            className="p-2 rounded-full bg-amber-400 hover:bg-amber-500 text-slate-900 transition-all shadow-md active:scale-95"
          >
            <Settings size={22} />
          </button>
        </header>

        {/* БУРГЕР-МЕНЮ (Боковая шторка) */}
        {isOpenMenu && (
          <div className="absolute inset-0 bg-black/50 z-50 transition-opacity" onClick={() => setIsOpenMenu(false)}>
            <div 
              className={`absolute top-0 right-0 w-64 h-full p-5 flex flex-col gap-6 shadow-xl ${isDarkMode ? 'bg-slate-800 text-white' : 'bg-white text-slate-900'}`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center border-b pb-3">
                <h3 className="font-bold text-lg">Настройки</h3>
                <button onClick={() => setIsOpenMenu(false)} className="p-1 rounded-md hover:bg-gray-200/50">
                  <X size={24} />
                </button>
              </div>

              {/* Переключатель День / Ночь */}
              <div className="flex justify-between items-center p-3 rounded-xl bg-gray-500/10">
                <span className="font-medium">Режим: {isDarkMode ? 'Ночь' : 'День'}</span>
                <button 
                  onClick={toggleTheme}
                  className={`p-2 rounded-lg transition-all ${isDarkMode ? 'bg-slate-700 text-yellow-400' : 'bg-slate-200 text-slate-900'}`}
                >
                  {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
                </button>
              </div>

              <nav className="flex flex-col gap-3 mt-4">
                <Link to="/admin" onClick={() => setIsOpenMenu(false)} className="p-3 rounded-lg hover:bg-gray-500/10 font-medium text-emerald-500">
                  👨‍💻 Админ панель
                </Link>
                <div className="p-3 text-xs text-gray-400 border-t mt-auto">
                  Версия приложения: 1.0.0
                </div>
              </nav>
            </div>
          </div>
        )}

        {/* ОСНОВНОЙ КОНТЕНТ СТРАНИЦ (Скроллится только эта область) */}
        <main className="flex-1 p-4 overflow-y-auto">
          <Outlet />
        </main>

        {/* НИЖНЯЯ НАВИГАЦИЯ (Идеально зафиксирована внизу контейнера) */}
        <nav className={`w-full h-16 border-t flex justify-around items-center z-40 rounded-t-2xl shadow-lg shrink-0 ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-gray-200'}`}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center justify-center w-16 h-full transition-all ${
                  isActive 
                    ? 'text-emerald-600 scale-110 font-bold' 
                    : 'text-gray-400 hover:text-gray-500'
                }`}
              >
                <Icon size={22} className={isActive ? 'stroke-[2.5px]' : 'stroke-[1.8px]'} />
                <span className="text-[10px] mt-1 tracking-tight">{item.label}</span>
              </Link>
            );
          })}
        </nav>

      </div>
    </div>
  );
}
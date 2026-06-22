import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, BookOpen, CheckSquare, User, Settings, Sun, Moon, X, LogOut } from 'lucide-react';

export default function Layout() {
  const [isOpenMenu, setIsOpenMenu] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const location = useLocation();

  // Получаем данные из localStorage (так как мы их там сохранили)
  const displayEmail = localStorage.getItem('imangucu_display_email');
  const isAdmin = localStorage.getItem('imangucu_is_admin') === 'true';

  const handleSignOut = () => {
    localStorage.clear();
    window.location.href = '/';
  };

  const navItems = [
    { path: '/', label: 'Башкы', icon: Home },
    { path: '/quiz', label: 'Тест', icon: CheckSquare },
    { path: '/knowledge', label: 'Билим', icon: BookOpen },
    { path: '/profile', label: 'Профиль', icon: User },
  ];

  return (
    <div className={`min-h-screen flex justify-center ${isDarkMode ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-900'}`}>
      <div className={`w-full max-w-md h-screen flex flex-col relative shadow-2xl ${isDarkMode ? 'bg-slate-800' : 'bg-white'}`}>
        
        <header className="p-4 flex justify-between items-center border-b border-gray-200 bg-inherit z-40">
          <span className="font-bold text-lg tracking-wide text-emerald-600">IMANGUCU</span>
          <button onClick={() => setIsOpenMenu(true)} className="p-2 rounded-full bg-amber-400 text-slate-900 shadow-md">
            <Settings size={22} />
          </button>
        </header>

        {/* МЕНЮ */}
        {isOpenMenu && (
          <div className="absolute inset-0 bg-black/50 z-50" onClick={() => setIsOpenMenu(false)}>
            <div className={`absolute top-0 right-0 w-64 h-full p-5 flex flex-col gap-6 ${isDarkMode ? 'bg-slate-800' : 'bg-white'}`} onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-between items-center border-b pb-3">
                <h3 className="font-bold">Настройки</h3>
                <button onClick={() => setIsOpenMenu(false)}><X size={24} /></button>
              </div>
              
              <nav className="flex flex-col gap-3">
                {isAdmin && (
                  <Link to="/admin" onClick={() => setIsOpenMenu(false)} className="p-3 rounded-lg text-emerald-500 font-bold">
                    👨‍💻 Админ панель
                  </Link>
                )}
                <button onClick={handleSignOut} className="p-3 flex items-center gap-2 text-red-500 font-medium">
                  <LogOut size={18} /> Выйти
                </button>
              </nav>
            </div>
          </div>
        )}

        <main className="flex-1 p-4 overflow-y-auto">
          <Outlet /> 
        </main>

        <nav className={`w-full h-16 border-t flex justify-around items-center ${isDarkMode ? 'bg-slate-900' : 'bg-white'}`}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path} className={`flex flex-col items-center ${isActive ? 'text-emerald-600' : 'text-gray-400'}`}>
                <Icon size={22} />
                <span className="text-[10px]">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
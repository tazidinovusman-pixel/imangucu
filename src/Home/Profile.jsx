import React, { useEffect, useState } from 'react';
import { Trophy, Heart, Play, Timer } from 'lucide-react'; // Trophy бул жерде болушу шарт!
export default function Profile() {
  const [results, setResults] = useState([]);
const hasWonTournament = localStorage.getItem('imangucu_tournament_won') === 'true';
  // Читаем данные напрямую из localStorage
  const displayEmail = localStorage.getItem('imangucu_display_email') || 'Колдонуучу';
  const isAdmin = localStorage.getItem('imangucu_is_admin') === 'true';

  useEffect(() => {
    // Берем результаты, которые мы сохранили в Quiz.jsx
    const savedResults = JSON.parse(localStorage.getItem('imangucu_results') || '[]');
    setResults(savedResults);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <div className="space-y-6 text-center pt-4 max-w-md mx-auto px-4">
      <div className="w-20 h-20 bg-emerald-600 text-white rounded-full mx-auto flex items-center justify-center text-2xl font-bold relative">
        {displayEmail[0]}
        {hasWonTournament && (
          <div className="absolute -bottom-1 -right-1 bg-yellow-400 p-1 rounded-full border-2 border-white">
            <Trophy size={16} className="text-white" />
          </div>
        )}
      </div>

      {/* Имейл */}
      <div>
        <h2 className="text-lg font-bold text-slate-800">{displayEmail}</h2>
        {isAdmin && <span className="bg-amber-500/20 text-amber-600 text-[10px] font-bold px-2 py-0.5 rounded-md uppercase">Админ</span>}
      </div>

      {/* Админ панель */}
      {isAdmin && (
        <button
          onClick={() => window.location.href = '/admin'}
          className="w-full bg-slate-900 text-white py-4 font-bold rounded-lg text-[10px] uppercase tracking-widest"
        >
          ⚙️ Панель управления
        </button>
      )}

      {/* Результаты тестов */}
      <div className="bg-slate-50 p-4 rounded-xl text-left">
        <h3 className="text-emerald-600 font-bold mb-3 text-center">🏆 Жыйынтыктарыңыз:</h3>
        {results.length === 0 ? (
          <p className="text-sm text-gray-400 text-center">Азырынча жыйынтыктар жок.</p>
        ) : (
          results.map((res, i) => (
            <div key={i} className="flex justify-between border-b py-2 text-sm">
              <span className="font-medium">{res.title || "Тест"}</span>
              <span className="font-bold text-emerald-600">{res.score} балл</span>
            </div>
          ))
        )}
      </div>

      {/* Выход */}
      <button
        onClick={handleLogout}
        className="text-[10px] font-bold text-red-500 uppercase tracking-widest hover:underline"
      >
        Чыгуу
      </button>
    </div>
  );
}
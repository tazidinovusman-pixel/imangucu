import React from 'react';
export default function Home() {
  return (
    <div className="space-y-4">
      {/* Карточка баннера, похожая на верхний блок из image_64bb24.png */}
      <div className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white p-5 rounded-2xl shadow-md">
        <h2 className="text-xl font-bold mb-1">Ассаламу Алейкум!</h2>
        <p className="text-sm opacity-90">Добро пожаловать в приложение получения исламских знаний и проверки тестов.</p>
      </div>

      <div className="p-4 bg-gray-500/5 rounded-xl border border-gray-500/10">
        <h3 className="font-semibold mb-2">Сегодняшнее чтение</h3>
        <p className="text-sm text-gray-400">Пройдите сегодняшние тесты в меню ниже, чтобы закрепить свои знания и сохранить прогресс в профиле.</p>
      </div>
    </div>
  );
}
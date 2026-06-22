import React from 'react';
export default function Quiz() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Доступные Тесты</h2>
      <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex justify-between items-center">
        <div>
          <h3 className="font-semibold">Тест 1: Основы Ислама</h3>
          <p className="text-xs text-gray-400">Вопросов: 10</p>
        </div>
        <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium">Начать</button>
      </div>
    </div>
  );
}
import { useState } from 'react';

export default function Admin() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-emerald-600">Панель Администратора</h2>
      <p className="text-sm text-gray-400">
        Здесь вы (как админ) сможете добавлять новые тесты и вопросы, которые будут сохраняться в Supabase.
      </p>

      {/* Простая заглушка формы */}
      <div className="p-4 bg-gray-500/5 border border-gray-500/10 rounded-xl space-y-3">
        <h3 className="font-semibold text-sm">Создать новый тест</h3>
        <input 
          type="text" 
          placeholder="Название теста (например: Сира Пророка)" 
          className="w-full p-2.5 text-sm rounded-lg bg-transparent border border-gray-500/30 focus:outline-none focus:border-emerald-500"
        />
        <button className="w-full py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors">
          Добавить тест в базу
        </button>
      </div>
    </div>
  );
}
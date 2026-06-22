import React from 'react';
export default function Profile() {
  return (
    <div className="space-y-6 text-center pt-4">
      <div className="w-24 h-24 bg-emerald-600 text-white rounded-full mx-auto flex items-center justify-center text-3xl font-bold shadow-md">
        У
      </div>
      <div>
        <h2 className="text-xl font-bold">Имя Пользователя</h2>
        <p className="text-sm text-gray-400">id: client_user_777</p>
      </div>

      {/* Блок пройденных тестов */}
      <div className="text-left bg-gray-500/5 p-4 rounded-xl border border-gray-500/10">
        <h3 className="font-semibold mb-3">Мои достижения (Пройденные тесты):</h3>
        <div className="text-sm space-y-2">
          <div className="flex justify-between border-b pb-1">
            <span>Тест 1: Основы Ислама</span>
            <span className="text-emerald-500 font-bold">Пройдено (100%)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
import React, { useState, useEffect } from 'react'; 
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './Home/Home';
import Quiz from './Home/Quiz';
import Knowledge from './Home/Knowledge';
import Profile from './Home/Profile';
import Admin from './Home/Admin';
import Auth from './Home/Auth'; // Импортируем нашу обходную авторизацию

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 🛠️ Проверяем наш локальный вход в обход зависшего сервера Supabase
    const localEmail = localStorage.getItem('imangucu_display_email');
    const localId = localStorage.getItem('imangucu_user_id');

    if (localEmail && localId) {
      // Если в памяти браузера есть данные — принудительно авторизуем
      setUser({ id: localId, email: localEmail });
    } else {
      setUser(null);
    }
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <p className="text-[10px] uppercase tracking-widest text-emerald-600 animate-pulse">Жүктөлүүдө...</p>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        {/* 🚪 Если пользователь НЕ залогинен — на ПУБЛИЧНЫХ роутах показываем ТОЛЬКО Auth */}
        {!user ? (
          <Route path="*" element={<Auth />} />
        ) : (
          /* 🔓 Если пользователь залогинен — открываем полноценный доступ к сайту */
          <>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="quiz" element={<Quiz />} />
              <Route path="knowledge" element={<Knowledge />} />
              <Route path="profile" element={<Profile />} />
              <Route path="admin" element={<Admin />} />
            </Route>
            {/* Перенаправление на главную, если адрес не найден */}
            <Route path="*" element={<Navigate to="/" />} />
          </>
        )}
      </Routes>
    </Router>
  );
}

export default App;
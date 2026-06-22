import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Auth = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Генерируем валидный UUID, чтобы таблицы результатов тестов ILIMGUCU не выдавали ошибку типов
  const generateValidUUID = () => {
    return '00000000-0000-4000-a000-' + Math.random().toString(16).substr(2, 12).padEnd(12, '0');
  };

  // Имитируем внутреннюю структуру токена Supabase под проект ILIMGUCU
  const saveFakeSupabaseSession = (id, userEmail) => {
    const fakeSession = {
      currentSession: {
        access_token: "fake_token_" + btoa(id),
        token_type: "bearer",
        expires_in: 3600,
        refresh_token: "fake_refresh_" + btoa(id),
        user: { id: id, email: userEmail, role: "authenticated" }
      },
      expiresAt: Date.now() + 3600000
    };
    
    // Записываем ключи сессии в localStorage именно для проекта ILIMGUCU
    localStorage.setItem('sb-sjqjezmzrpvcfpnnhdzk-auth-token', JSON.stringify(fakeSession));
    localStorage.setItem('supabase.auth.token', JSON.stringify({ user: { id: id, email: userEmail } }));
  };

  // 1. КИРҮҮ (Вход)
  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) return alert("Почта жана пароль жазыңыз!");
    
    setLoading(true);
    const inputEmail = email.trim().toLowerCase();

    // 👑 Эгерде Админ кирсе
    if (inputEmail === 'admin@gmail.com' && password === '788608') {
      const adminId = '99999999-9999-9999-9999-999999999999';
      
      localStorage.setItem('imangucu_is_admin', 'true');
      localStorage.setItem('imangucu_display_email', 'admin@gmail.com');
      localStorage.setItem('imangucu_user_id', adminId);
      saveFakeSupabaseSession(adminId, 'admin@gmail.com');
      
      alert('Кош келиңиз, Админ!');
      
      // Перенаправляем на главную или в профиль и жестко обновляем, чтобы Layout убрал форму
      navigate('/');
      window.location.reload();
      setLoading(false);
      return;
    }

    // 👤 Жөнөкөй колдонуучу киргенде
    const existingId = localStorage.getItem('imangucu_user_id') || generateValidUUID();
    
    localStorage.setItem('imangucu_display_email', inputEmail);
    localStorage.setItem('imangucu_user_id', existingId);
    localStorage.removeItem('imangucu_is_admin');
    saveFakeSupabaseSession(existingId, inputEmail);

    alert('Кош келиңиз!');
    
    navigate('/'); 
    window.location.reload();
    setLoading(false);
  };

  // 2. ЖАҢЫ АККАУНТ АЧУУ (Регистрация)
  const handleSignUp = () => {
    if (!email || !password) return alert("Катталуу үчүн почта жана пароль жазыңыз!");
    
    setLoading(true);
    const inputEmail = email.trim().toLowerCase();
    const newId = generateValidUUID();

    localStorage.setItem('imangucu_display_email', inputEmail);
    localStorage.setItem('imangucu_user_id', newId);
    localStorage.removeItem('imangucu_is_admin');
    
    saveFakeSupabaseSession(newId, inputEmail);

    alert('Каттоо ийгиликтүү өттү! Кош келиңиз!');
    
    navigate('/');
    window.location.reload();
    setLoading(false);
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-white px-4">
      <div className="max-w-md w-full border border-slate-100 p-8 md:p-12 shadow-sm text-center">
        <h2 className="text-[10px] uppercase tracking-[0.4em] text-emerald-600 mb-10 font-bold">
          ILIMGUCU Авторизация
        </h2>
        
        <form onSubmit={handleLogin} className="space-y-5">
          <input 
            type="text" 
            placeholder="Электрондук почта" 
            className="w-full border-b border-slate-200 py-3 text-sm outline-none focus:border-emerald-500 transition-all text-slate-800 bg-transparent"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input 
            type="password" 
            placeholder="Пароль" 
            className="w-full border-b border-slate-200 py-3 text-sm outline-none focus:border-emerald-500 transition-all text-slate-800 bg-transparent"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          
          <div className="flex flex-col gap-3 pt-6">
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-slate-900 text-white py-4 text-[10px] uppercase font-bold tracking-[0.2em] hover:bg-slate-800 active:scale-95 transition-all"
            >
              Кирүү
            </button>

            <button 
              type="button" 
              onClick={handleSignUp}
              disabled={loading}
              className="w-full border border-slate-900 text-slate-900 py-4 text-[10px] uppercase font-bold tracking-[0.2em] hover:bg-slate-50 active:scale-95 transition-all"
            >
              Жаңы аккаунт ачуу
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Auth;
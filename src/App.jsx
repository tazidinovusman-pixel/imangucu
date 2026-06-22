import React from 'react'; // <- ДОБАВЬ ЭТУ СТРОКУ НА САМЫЙ ВЕРХ
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './Home/Home';
import Quiz from './Home/Quiz';
import Knowledge from './Home/Knowledge';
import Profile from './Home/Profile';
import Admin from './Home/Admin';

function App() {
  return (
    <Router>
      <Routes>
        {/* Оворачиваем все страницы в наш Layout */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="quiz" element={<Quiz />} />
          <Route path="knowledge" element={<Knowledge />} />
          <Route path="profile" element={<Profile />} />
          <Route path="admin" element={<Admin />} />
        </Route>
        {/* Если ввели непонятный адрес — перенаправляем на главную */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
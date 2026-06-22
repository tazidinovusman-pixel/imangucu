import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { PlusCircle, BookOpen, HelpCircle, Check } from 'lucide-react';

export default function Admin() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(false);

  // Состояния формы создания ТЕСТА
  const [quizTitle, setQuizTitle] = useState('');
  const [quizDesc, setQuizDesc] = useState('');

  // Состояния формы создания ВОПРОСА
  const [selectedQuizId, setSelectedQuizId] = useState('');
  const [questionText, setQuestionText] = useState('');
  const [options, setOptions] = useState(['', '', '', '']); // По умолчанию 4 варианта
  const [correctIndex, setCorrectIndex] = useState(0);

  useEffect(() => {
    fetchQuizzes();
  }, []);

  // Загрузка тем тестов для выпадающего списка
  const fetchQuizzes = async () => {
    const { data } = await supabase.from('quizzes').select('*').order('created_at', { ascending: false });
    if (data) {
      setQuizzes(data);
      if (data.length > 0) setSelectedQuizId(data[0].id);
    }
  };

  // 1. Создание новой темы теста
  const handleCreateQuiz = async (e) => {
    e.preventDefault();
    if (!quizTitle.trim()) return;
    setLoading(true);

    const { data, error } = await supabase
      .from('quizzes')
      .insert([{ title: quizTitle, description: quizDesc }])
      .select();

    if (error) {
      alert('Ошибка при создании теста: ' + error.message);
    } else {
      alert('Тест успешно создан!');
      setQuizTitle('');
      setQuizDesc('');
      fetchQuizzes(); // Обновляем список
    }
    setLoading(false);
  };

  // Изменение конкретного варианта ответа
  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  // 2. Добавление вопроса в выбранный тест
  const handleCreateQuestion = async (e) => {
    e.preventDefault();
    if (!selectedQuizId || !questionText.trim()) {
      alert('Заполните текст вопроса и выберите тест!');
      return;
    }

    // Проверяем, чтобы все варианты были заполнены
    if (options.some(opt => !opt.trim())) {
      alert('Заполните все варианты ответов!');
      return;
    }

    setLoading(true);

    const { error } = await supabase.from('questions').insert([
      {
        quiz_id: selectedQuizId,
        question_text: questionText,
        options: options,
        correct_option_index: parseInt(correctIndex)
      }
    ]);

    if (error) {
      alert('Ошибка добавления вопроса: ' + error.message);
    } else {
      alert('Вопрос успешно добавлен в тест!');
      setQuestionText('');
      setOptions(['', '', '', '']);
      setCorrectIndex(0);
    }
    setLoading(false);
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="border-b pb-2">
        <h2 className="text-xl font-bold text-emerald-600 flex items-center gap-2">
          👨‍💻 Панель Администратора
        </h2>
        <p className="text-xs text-gray-400 mt-0.5">Управление контентом приложения IMANGUCU</p>
      </div>

      {/* ФОРМА 1: СОЗДАНИЕ ТЕСТА */}
      <form onSubmit={handleCreateQuiz} className="p-4 bg-gray-500/5 border border-gray-500/10 rounded-2xl space-y-3">
        <h3 className="text-sm font-bold text-amber-500 flex items-center gap-1.5">
          <PlusCircle size={16} /> Шаг 1: Создать новую тему теста
        </h3>
        
        <div>
          <label className="text-[11px] text-gray-400 pl-1">Название темы</label>
          <input 
            type="text" 
            value={quizTitle}
            onChange={(e) => setQuizTitle(e.target.value)}
            placeholder="Например: Сира Пророка (ﷺ)" 
            className="w-full p-2.5 text-sm rounded-xl bg-gray-500/5 border border-gray-500/20 focus:outline-none focus:border-emerald-500"
            required
          />
        </div>

        <div>
          <label className="text-[11px] text-gray-400 pl-1">Краткое описание (необязательно)</label>
          <input 
            type="text" 
            value={quizDesc}
            onChange={(e) => setQuizDesc(e.target.value)}
            placeholder="Например: Вопросы про жизнь и переселение" 
            className="w-full p-2.5 text-sm rounded-xl bg-gray-500/5 border border-gray-500/20 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="w-full py-2.5 bg-amber-500 text-slate-900 font-semibold rounded-xl text-xs hover:bg-amber-600 transition-colors active:scale-95 disabled:opacity-50"
        >
          {loading ? 'Создание...' : 'Добавить тему в базу данных'}
        </button>
      </form>

      {/* ФОРМА 2: ДОБАВЛЕНИЕ ВОПРОСОВ */}
      <form onSubmit={handleCreateQuestion} className="p-4 bg-gray-500/5 border border-gray-500/10 rounded-2xl space-y-3">
        <h3 className="text-sm font-bold text-emerald-500 flex items-center gap-1.5">
          <HelpCircle size={16} /> Шаг 2: Добавить вопрос к тесту
        </h3>

        <div>
          <label className="text-[11px] text-gray-400 pl-1">Выберите тест</label>
          <select 
            value={selectedQuizId} 
            onChange={(e) => setSelectedQuizId(e.target.value)}
            className="w-full p-2.5 text-sm rounded-xl bg-slate-700 text-white border border-gray-500/20 focus:outline-none focus:border-emerald-500"
          >
            {quizzes.map(q => (
              <option key={q.id} value={q.id} className="text-white">{q.title}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-[11px] text-gray-400 pl-1">Текст вопроса</label>
          <textarea 
            rows="2"
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
            placeholder="В каком году произошло переселение (Хиджра)?" 
            className="w-full p-2.5 text-sm rounded-xl bg-gray-500/5 border border-gray-500/20 focus:outline-none focus:border-emerald-500 resize-none"
            required
          />
        </div>

        {/* Варианты ответов */}
        <div className="space-y-2">
          <label className="text-[11px] text-gray-400 pl-1">Варианты ответов и выбор правильного:</label>
          {options.map((option, index) => (
            <div key={index} className="flex items-center gap-2">
              <input 
                type="radio" 
                name="correct_answer" 
                checked={correctIndex === index}
                onChange={() => setCorrectIndex(index)}
                className="w-4 h-4 accent-emerald-600 shrink-0 cursor-pointer"
              />
              <input 
                type="text" 
                value={option}
                onChange={(e) => handleOptionChange(index, e.target.value)}
                placeholder={`Вариант ${index + 1}`} 
                className="w-full p-2 text-xs rounded-lg bg-gray-500/5 border border-gray-500/20 focus:outline-none focus:border-emerald-500"
                required
              />
            </div>
          ))}
        </div>

        <button 
          type="submit" 
          disabled={loading || quizzes.length === 0}
          className="w-full py-2.5 bg-emerald-600 text-white font-semibold rounded-xl text-xs hover:bg-emerald-700 transition-colors active:scale-95 disabled:opacity-50"
        >
          {loading ? 'Сохранение...' : 'Загрузить вопрос в тест'}
        </button>
      </form>
    </div>
  );
}
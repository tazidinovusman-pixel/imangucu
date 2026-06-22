import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

const allQuizzesData = [
  {
    id: 1,
    title: "Ислам тарыхы",
    questions: [
      { question_text: "Пайгамбарыбыз (САВ) кайсы жерге токтоп, мечит курган?", options: ["Бадр", "Куба", "Ухуд", "Таиф"], correct_option_index: 1 },
      { question_text: "Мусулман календары кайсы окуядан башталат?", options: ["Төрөлүшү", "Вахий", "Хижрат", "Мираж"], correct_option_index: 2 },
      { question_text: "Келимуллах (Аллах менен сүйлөшкөн) ким?", options: ["Ибрахим", "Муса", "Иса", "Нух"], correct_option_index: 1 },
      { question_text: "Абу Бакр (РА) - бул...", options: ["Биринчи халиф", "Экинчи халиф", "Үчүнчү халиф", "Төртүнчү халиф"], correct_option_index: 0 },
      { question_text: "632-жыл эмнеси менен белгилүү?", options: ["Хижрат", "Ухуд", "Кайгы жылы", "Фатх"], correct_option_index: 2 },
      { question_text: "Ухуд согушунда эмне себеп болгон?", options: ["Жаачылар", "Курал", "Сан", "Чыккынчылык"], correct_option_index: 0 },
      { question_text: "Алгачкы азанчы ким?", options: ["Абдуллах", "Билал", "Салман", "Халид"], correct_option_index: 1 },
      { question_text: "Маккий сүрөлөр кайсы убакытка таандык?", options: ["Хижратка чейин", "Хижраттан кийин", "Бардык убакыт", "Акыркы жылдар"], correct_option_index: 0 },
      { question_text: "Биринчи келишим?", options: ["Худайбия", "Акаба", "Мадина", "Видаа"], correct_option_index: 2 },
      { question_text: "Пайгамбардын уруусу?", options: ["Хазраж", "Аус", "Курайш", "Гассан"], correct_option_index: 2 }
    ]
  },
  {
    id: 2,
    title: "Фикх жана Ибадат",
    questions: [
      { question_text: "Намаздын ичиндеги 6 парз?", options: ["Шаррт", "Рукн", "Важип", "Сүннөт"], correct_option_index: 1 },
      { question_text: "Ташаххудда унутуп калса эмне кылат?", options: ["Намаз бузулат", "Саждаи Сахв", "Эч нерсе", "Кайра окуйт"], correct_option_index: 1 },
      { question_text: "Нисаб деген эмне?", options: ["Хараж", "Зекет өлчөмү", "Фидя", "Каффарат"], correct_option_index: 1 },
      { question_text: "Гусулда сүннөт бирок маанилүү амал?", options: ["Ооз чайкоо", "Ниет", "Дене жуу", "Чач өрүү"], correct_option_index: 1 },
      { question_text: "Тайаммум качан алынат?", options: ["Суу жок болсо", "Шашып жатса", "Кечиксе", "Кышында"], correct_option_index: 0 },
      { question_text: "Сатри аврат?", options: ["Тазалык", "Авратты жабуу", "Мезгил", "Кыбыла"], correct_option_index: 1 },
      { question_text: "Ифтар жана Сахур?", options: ["Орозо кармоо", "Ооз ачуу/бекитүү", "Намаз", "Зекет"], correct_option_index: 1 },
      { question_text: "Арафат тоосундагы туруу?", options: ["Сүннөт", "Парз", "Важип", "Мустахаб"], correct_option_index: 1 },
      { question_text: "Мурас кайсы сүрөдө?", options: ["Ниса", "Хадистер", "Адаттар", "Тарых"], correct_option_index: 0 },
      { question_text: "Унутуп жеп алуу?", options: ["Бузулат", "Бузулбайт", "Каза", "Каффарат"], correct_option_index: 1 }
    ]
  }
];

export default function Quiz() {
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const startQuiz = (quiz) => {
    setSelectedQuiz(quiz);
    setCurrentQuestionIndex(0);
    setScore(0);
    setQuizFinished(false);
  };

  const handleNextQuestion = () => {
    const isCorrect = selectedAnswer === selectedQuiz.questions[currentQuestionIndex].correct_option_index;
    const newScore = isCorrect ? score + 1 : score;
    setScore(newScore);

    if (currentQuestionIndex + 1 < selectedQuiz.questions.length) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
    } else {
      setQuizFinished(true);
      const results = JSON.parse(localStorage.getItem('imangucu_results') || '[]');
      localStorage.setItem('imangucu_results', JSON.stringify([...results, { title: selectedQuiz.title, score: newScore, date: new Date().toLocaleDateString() }]));
    }
  };

  if (!selectedQuiz) return (
    <div className="p-4 space-y-4">
      <h2 className="font-bold text-emerald-600 text-xl">Тесттер</h2>
      {allQuizzesData.map(q => (
        <div key={q.id} className="p-4 bg-emerald-50 rounded-xl flex justify-between items-center">
            <span className="font-semibold">{q.title}</span>
            <button onClick={() => startQuiz(q)} className="bg-emerald-600 text-white px-4 py-2 rounded-lg">Баштоо</button>
        </div>
      ))}
    </div>
  );

  if (quizFinished) return <div className="p-4 text-center space-y-4"><CheckCircle2 className="mx-auto text-emerald-500" size={50}/><h2>Тест аяктады!</h2><p>Упайыңыз: {score} / 10</p><button onClick={() => setSelectedQuiz(null)} className="bg-gray-200 p-2 rounded-lg">Артка</button></div>;

  const q = selectedQuiz.questions[currentQuestionIndex];
  return (
    <div className="p-4 space-y-4">
      <h3 className="font-bold text-lg">{q.question_text}</h3>
      {q.options.map((opt, i) => (
        <button key={i} onClick={() => setSelectedAnswer(i)} className={`w-full p-3 rounded-lg border ${selectedAnswer === i ? 'bg-emerald-600 text-white' : 'bg-gray-50'}`}>{opt}</button>
      ))}
      <button onClick={handleNextQuestion} disabled={selectedAnswer === null} className="w-full bg-emerald-600 text-white p-3 rounded-xl mt-4 disabled:opacity-50">Кийинки</button>
    </div>
  );
}
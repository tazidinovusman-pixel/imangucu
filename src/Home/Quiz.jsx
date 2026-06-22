import React, { useState } from 'react';
import { CheckCircle2, Play } from 'lucide-react';
// import { CheckCircle2, Play, ChevronLeft } from 'lucide-react';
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
  },
  {
    id: 3,
    title: "Куран илимдери (Тафсир)",
    questions: [
      { question_text: "Курандын алгачкы түшүрүлгөн аяты кайсы?", options: ["Аль-Муддассир", "Аль-Алак", "Аль-Калам", "Аль-Муззаммил"], correct_option_index: 1 },
      { question_text: "Аяттардын түшүү себеби эмне деп аталат?", options: ["Асбабун-нузул", "Насх", "Мансух", "Мухкам"], correct_option_index: 0 },
      { question_text: "Курандагы 'Мухкам' аяттар эмнени билдирет?", options: ["Окшош маанидегилер", "Так жана ачык аяттар", "Сырсөз аяттар", "Кыска сүрөлөр"], correct_option_index: 1 },
      { question_text: "Курандын канча паря (жүз) бар?", options: ["20", "25", "30", "40"], correct_option_index: 2 },
      { question_text: "Аяттын өкүмүнүн башка аят менен алмаштырылышы эмне деп аталат?", options: ["Тафсир", "Насх", "Ижтихад", "Кияс"], correct_option_index: 1 },
      { question_text: "Эң кыска сүрө кайсы?", options: ["Аль-Ихлас", "Аль-Каусар", "Ан-Наср", "Аль-Аср"], correct_option_index: 1 },
      { question_text: "Аяттарды туура окуу илими?", options: ["Тафсир", "Тажвид", "Фикх", "Акида"], correct_option_index: 1 },
      { question_text: "Куранды биринчи жолу китеп түрүндө чогулткан ким?", options: ["Абу Бакр", "Осман", "Али", "Омар"], correct_option_index: 0 },
      { question_text: "Куранда канча сүрө бар?", options: ["110", "114", "120", "130"], correct_option_index: 1 },
      { question_text: "Аллах Тааланын сөзүнүн өзгөчөлүгү кандай?", options: ["Жаралган", "Жаралбаган", "Адамдын сөзү", "Убактылуу"], correct_option_index: 1 }
    ]
  },
  {
    id: 4,
    title: "Хадис илими",
    questions: [
      { question_text: "Эң ишенимдүү хадистер жыйнагы?", options: ["Муснад", "Сахих Бухари", "Сунан Тирмизи", "Муватта"], correct_option_index: 1 },
      { question_text: "Хадистин 'Матн' бөлүгү эмнени билдирет?", options: ["Равилер чынжыры", "Хадистин тексти", "Хадис окуясы", "Өкүмү"], correct_option_index: 1 },
      { question_text: "Иснадында бир да үзүк жок хадис?", options: ["Муттасил", "Мункоти", "Мурсал", "Заиф"], correct_option_index: 0 },
      { question_text: "Эгер хадисти айтып жаткан кишилерде кемчилик болсо?", options: ["Сахих", "Хасан", "Заиф", "Муватта"], correct_option_index: 2 },
      { question_text: "Пайгамбарыбыздын (САВ) сөздөрү, иштери, тастыктоолору?", options: ["Сүннөт", "Бидаат", "Фикх", "Ижма"], correct_option_index: 0 },
      { question_text: "Хадисти илимий үйрөнүү илими?", options: ["Мусталахул-хадис", "Тафсир", "Акида", "Сира"], correct_option_index: 0 },
      { question_text: "Пайгамбарыбызга таандык болбой калган хадис?", options: ["Мауду (ойдон чыгарылган)", "Сахих", "Хасан", "Муттасил"], correct_option_index: 0 },
      { question_text: "Сахабалардын сөзү?", options: ["Марфу", "Маукуф", "Макту", "Муттасил"], correct_option_index: 1 },
      { question_text: "Табииндердин сөзү?", options: ["Марфу", "Маукуф", "Макту", "Сахих"], correct_option_index: 2 },
      { question_text: "Хадис жыйнактарынын 'Кутубу Ситта' (Алты китеп) ичине кирбегени?", options: ["Бухари", "Муслим", "Малик", "Тирмизи"], correct_option_index: 2 }
    ]
  },
  {
    id: 5,
    title: "Акида (Ишеним)",
    questions: [
      { question_text: "Исламда ишенимдин негизги өбөлгөсү?", options: ["Ыйман", "Ислам", "Ихсан", "Тагдыр"], correct_option_index: 0 },
      { question_text: "Аллахка ишенүүнүн биринчи шарты?", options: ["Тавхид (жалгыздык)", "Сыпаты", "Элчилер", "Китептер"], correct_option_index: 0 },
      { question_text: "Периштелер эмнеден жаратылган?", options: ["От", "Топурак", "Нур", "Суу"], correct_option_index: 2 },
      { question_text: "Тагдырга ишенүү бул?", options: ["Ыймандын шарты", "Намаздын шарты", "Зекеттин шарты", "Орозонун шарты"], correct_option_index: 0 },
      { question_text: "Кыямат күнүнө ишенүү эмнени билдирет?", options: ["Жашоо бүтөт", "Эсеп-кысап", "Дүйнө өзгөрөт", "Баары жок болот"], correct_option_index: 1 },
      { question_text: "Аллахтын 20 негизги сыпаты?", options: ["Сифатуз-затия", "Сифатус-субутия", "Жалпы сыпат", "Чектелген сыпат"], correct_option_index: 1 },
      { question_text: "Ыймандын канча шарты бар?", options: ["5", "6", "7", "4"], correct_option_index: 1 },
      { question_text: "Куранды 'Аллахтын сөзү эмес' деген ишеним?", options: ["Мусулмандык", "Куфр", "Ыйман", "Адашуу"], correct_option_index: 1 },
      { question_text: "Аллах Тааланын сыпаты эмес?", options: ["Илим", "Кудрет", "Чарчоо", "Тирилүү"], correct_option_index: 2 },
      { question_text: "Эң чоң күнөө эмне?", options: ["Ширк", "Уурулук", "Жалган айтуу", "Ушак"], correct_option_index: 0 }
    ]
  },
  {
    id: 6,
    title: "Ислам адеп-ахлагы",
    questions: [
      { question_text: "Ата-энеге жакшылык кылуу?", options: ["Сүннөт", "Парз", "Важип", "Мустахаб"], correct_option_index: 1 },
      { question_text: "Мусулмандын мусулманга болгон акысы?", options: ["Салам берүү", "Байлык берүү", "Магтоо", "Тынчтык"], correct_option_index: 0 },
      { question_text: "Ушак айтуунун өкүмү?", options: ["Харам", "Халал", "Макрух", "Мүбах"], correct_option_index: 0 },
      { question_text: "Аманатты сактоо?", options: ["Ыймандын белгиси", "Адат", "Байлык", "Сүннөт"], correct_option_index: 0 },
      { question_text: "Ихсан эмне?", options: ["Аллахты көрүп тургандай ибадат", "Намаз", "Орозо", "Билим"], correct_option_index: 0 },
      { question_text: "Жалган айтуу...", options: ["Мусулманга жат", "Норма", "Сүннөт", "Макрух"], correct_option_index: 0 },
      { question_text: "Коңшу акысы?", options: ["Улуу", "Кичине", "Жок", "Сүннөт"], correct_option_index: 0 },
      { question_text: "Сабырдуулук?", options: ["Ийгиликтин ачкычы", "Алсыздык", "Кыйынчылык", "Оюн"], correct_option_index: 0 },
      { question_text: "Шүгүр кылуу?", options: ["Нээматтын көбөйүшү", "Байлык", "Оюн", "Намаз"], correct_option_index: 0 },
      { question_text: "Өзүмчүлдүк?", options: ["Макрух", "Жакшылык", "Сүннөт", "Парз"], correct_option_index: 0 }
    ]
  },
  {
    id: 7,
    title: "Исламдагы маанилүү даталар жана окуялар",
    questions: [
      { question_text: "Мираж окуясы?", options: ["Асмандарга сапар", "Мединага көчүү", "Согуш", "Туулган күн"], correct_option_index: 0 },
      { question_text: "Худайбия келишими?", options: ["Тынчтык келишими", "Согуш", "Сауда", "Окуу"], correct_option_index: 0 },
      { question_text: "Меккенин ачылышы?", options: ["630-жыл", "622-жыл", "632-жыл", "624-жыл"], correct_option_index: 0 },
      { question_text: "Бадр согушу?", options: ["Биринчи ири согуш", "Акыркы согуш", "Тынчтык", "Соода"], correct_option_index: 0 },
      { question_text: "Акыркы ажылык (Видаа ажылыгы)?", options: ["632-жыл", "630-жыл", "622-жыл", "624-жыл"], correct_option_index: 0 },
      { question_text: "Сахабалардын мекени?", options: ["Мекке/Медина", "Европа", "Азия", "Америка"], correct_option_index: 0 },
      { question_text: "Хижранын мааниси?", options: ["Көчүү", "Согушуу", "Окуу", "Эс алуу"], correct_option_index: 0 },
      { question_text: "Ашаратул-Мубашшара?", options: ["Бейиш менен сүйүнчүлөнгөн 10 адам", "Халифтер", "Аалымдар", "Сахабалар"], correct_option_index: 0 },
      { question_text: "Биринчи халиф?", options: ["Абу Бакр", "Омар", "Осман", "Али"], correct_option_index: 0 },
      { question_text: "Акыркы халиф?", options: ["Али", "Осман", "Омар", "Абу Бакр"], correct_option_index: 0 }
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
      const newResult = { title: selectedQuiz.title, score: newScore, date: new Date().toLocaleDateString() };
      localStorage.setItem('imangucu_results', JSON.stringify([...results, newResult]));
    }
  };

  // 1. Экран выбора теста
  if (!selectedQuiz) return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold text-emerald-900">Тесттер</h2>
      <div className="grid gap-4">
        {allQuizzesData.map(q => (
          <div key={q.id} className="group p-5 bg-white border border-emerald-100 rounded-2xl shadow-sm hover:shadow-md transition-all flex justify-between items-center">
            <span className="font-semibold text-emerald-800">{q.title}</span>
            <button onClick={() => startQuiz(q)} className="bg-emerald-600 text-white p-3 rounded-xl hover:bg-emerald-700">
              <Play size={18} fill="white" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  // 2. Экран завершения теста (вот это у тебя отсутствовало)
  if (quizFinished) return (
    <div className="p-6 text-center space-y-6">
      <CheckCircle2 className="mx-auto text-emerald-500" size={64} />
      <h2 className="text-2xl font-bold text-slate-800">Тест аяктады!</h2>
      <p className="text-lg">Упайыңыз: <span className="font-bold text-emerald-600">{score} / 10</span></p>
      <button 
        onClick={() => setSelectedQuiz(null)} 
        className="w-full bg-slate-100 text-slate-600 py-3 rounded-xl font-bold hover:bg-slate-200"
      >
        Артка кайтуу
      </button>
    </div>
  );

  // 3. Экран самого вопроса
  const q = selectedQuiz.questions[currentQuestionIndex];
  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center text-emerald-600 text-sm font-medium">
        <span>{selectedQuiz.title}</span>
        <span>{currentQuestionIndex + 1} / {selectedQuiz.questions.length}</span>
      </div>
      <h3 className="text-xl font-bold text-slate-800 leading-tight">{q.question_text}</h3>
      <div className="space-y-3">
        {q.options.map((opt, i) => (
          <button 
            key={i} 
            onClick={() => setSelectedAnswer(i)} 
            className={`w-full p-4 text-left rounded-xl border-2 transition-all ${selectedAnswer === i ? 'border-emerald-500 bg-emerald-50' : 'border-slate-100 hover:border-emerald-200'}`}
          >
            {opt}
          </button>
        ))}
      </div>
      <button 
        onClick={handleNextQuestion} 
        disabled={selectedAnswer === null} 
        className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold hover:bg-emerald-700 disabled:opacity-50"
      >
        Кийинки
      </button>
    </div>
  );
}
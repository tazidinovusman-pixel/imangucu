import React, { useState, useEffect } from 'react';
import { allQuestionsPol } from '../data/quizData';
import { Trophy, Heart, Play, Timer } from 'lucide-react';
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
const allQuestionsPool = [

  { question_text: "Пайгамбардын (САВ) эң улуу кызы ким?", options: ["Фатима", "Зейнеп", "Рукая", "Умму Гулсум"], correct_option_index: 1 },
  { question_text: "Исламдагы биринчи муэдзин ким?", options: ["Билал", "Абдуллах ибн Зейд", "Саад ибн Аби Ваккас", "Абу Хурайра"], correct_option_index: 0 },
  { question_text: "Худайбия келишиминде мусулман тараптан кол койгон сахаба?", options: ["Али", "Осман", "Омар", "Абу Бакр"], correct_option_index: 0 },
  { question_text: "Бейиш менен сүйүнчүлөнгөн аял сахабалар барбы?", options: ["Жок", "Ооба, бирөө", "Ооба, бар", "Белгисиз"], correct_option_index: 2 },
  { question_text: "Намаздагы 'Ат-тахият' эмне деп аталат?", options: ["Ташаххуд", "Дуба", "Сүннөт", "Парз"], correct_option_index: 0 },
  { question_text: "Имам Абу Ханифанын чыныгы аты?", options: ["Нуман ибн Сабит", "Мухаммад ибн Идрис", "Малик ибн Анас", "Ахмад ибн Ханбал"], correct_option_index: 0 },
  { question_text: "Зекет канча түргө бөлүнөт?", options: ["2", "3", "4", "5"], correct_option_index: 0 },
  { question_text: "Ажылыктын негизги үч түрү кайсы?", options: ["Ифрад, Таматту, Кыран", "Парз, Важип, Сүннөт", "Хамра, Сафа, Марва", "Ниет, Ихрам, Таваф"], correct_option_index: 0 },
  { question_text: "Ыйык Куран канча жылда түшүрүлгөн?", options: ["20", "23", "25", "30"], correct_option_index: 1 },
  { question_text: "Сахабалардын эң көп хадис риваят кылганы ким?", options: ["Абу Хурайра", "Айша энебиз", "Омар", "Али"], correct_option_index: 0 },
  { question_text: "Исламда эң биринчи болуп өлтүрүлгөн шейит аял?", options: ["Сумайя", "Фатима", "Хадича", "Сафия"], correct_option_index: 0 },
  { question_text: "Кайсы сүрө Курандын жүрөгү деп аталат?", options: ["Ясин", "Аль-Бакара", "Аль-Фатиха", "Аль-Мульк"], correct_option_index: 0 },
  { question_text: "Пайгамбарыбыздын (САВ) сүт эмүүчү энеси ким?", options: ["Халима", "Сафия", "Амина", "Умму Айман"], correct_option_index: 0 },
  { question_text: "Бадр согушунда мусулмандардын саны канча болгон?", options: ["313", "1000", "500", "200"], correct_option_index: 0 },
  { question_text: "Исламдагы төртүнчү халиф?", options: ["Али", "Осман", "Омар", "Абу Бакр"], correct_option_index: 0 }
];
// const allQuestionsPool = allQuizzesData.flatMap(quiz => quiz.questions);

export default function Home() {
  const [inTournament, setInTournament] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lives, setLives] = useState(3);
  const [finished, setFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(120);
const startAlphabetQuiz = () => {
    // allQuestionsPol массивин колдонобуз
    setQuestions(allQuestionsPol); 
    setLives(3);
    setCurrentIndex(0);
    setTimeLeft(120);
    setFinished(false);
    setInTournament(true);
  };
  useEffect(() => {
    if (inTournament && timeLeft > 0 && !finished) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && inTournament) {
      setFinished(true);
    }
  }, [timeLeft, inTournament, finished]);

  const startTournament = () => {
    const shuffled = [...allQuestionsPool].sort(() => Math.random() - 0.5);
    setQuestions(shuffled.slice(0, 100));
    setLives(3);
    setCurrentIndex(0);
    setTimeLeft(120);
    setFinished(false);
    setInTournament(true);
  };

  const handleAnswer = (index) => {
    const isCorrect = index === questions[currentIndex].correct_option_index;
    if (!isCorrect) {
      const newLives = lives - 1;
      setLives(newLives);
      if (newLives === 0) {
        setFinished(true);
        return;
      }
    }
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
      setTimeLeft(120);
    } else {
      setFinished(true);
      localStorage.setItem('imangucu_tournament_won', 'true');
    }
  };

  // Эгер турнир жүрүп жатса
  if (inTournament) {
    if (finished) return (
      <div className="p-6 text-center space-y-4">
        <h2 className="text-2xl font-bold">{lives > 0 ? "Жеңиш! Кубок сиздики 🏆" : "Тилекке каршы, убакыт же өмүр бүттү"}</h2>
        <button onClick={() => setInTournament(false)} className="bg-emerald-600 text-white px-6 py-2 rounded-xl">Башкы бет</button>
      </div>
    );

    const currentQ = questions[currentIndex];

    return (
      <div className="p-4 space-y-4">
        <div className="flex justify-between items-center">
          <div className="flex gap-1 text-red-500">
            {[...Array(lives)].map((_, i) => <Heart key={i} fill="currentColor" size={24} />)}
          </div>
          <div className="flex items-center gap-2 text-emerald-600 font-bold">
            <Timer size={20} /> {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
          </div>
          <span className="font-bold text-emerald-600">{currentIndex + 1} / {questions.length}</span>
        </div>

        {currentQ && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-800 leading-tight">
              {currentQ.question_text}
            </h2>
            <div className="space-y-3">
              {currentQ.options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(i)}
                  className="w-full p-4 bg-white border border-emerald-100 rounded-xl text-left hover:bg-emerald-50 transition-colors shadow-sm"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Башкы экран
  return (
    <div>
      <div className="space-y-4 p-4">
        <div className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white p-5 rounded-2xl shadow-md">
          <h2 className="text-xl font-bold mb-1">Ислам Турнири</h2>
          <p className="text-sm opacity-90 mb-4">100 суроо, ар бирине 2 мүнөт, 3 өмүр.</p>
          <button onClick={startTournament} className="bg-white text-emerald-700 px-6 py-2 rounded-full font-bold flex items-center gap-2">
            <Play size={18} /> Турнирди баштоо
          </button>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-slate-700 mb-3">Араб алфавитин үйрөнүү</h3>
        <div 
          onClick={startAlphabetQuiz} // Бул жерге функцияны койдук
          className="bg-white p-4 rounded-2xl border border-emerald-100 shadow-sm flex items-center justify-between cursor-pointer hover:bg-emerald-50 transition-all"
        >
          <div className="flex items-center gap-4">
            <div className="bg-orange-100 p-3 rounded-xl text-orange-600 font-bold text-lg">ا</div>
            <div>
              <h4 className="font-bold text-slate-800">Тамгаларды жаттоо</h4>
              <p className="text-xs text-slate-500">Араб тамгаларын таануу</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
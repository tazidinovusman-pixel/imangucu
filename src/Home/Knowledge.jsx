import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp } from 'lucide-react';

const mazhabs = [
  { name: "Ханафи", info: "Эң кеңири тараган мазхаб. Имам Абу Ханифа тарабынан негизделген." },
  { name: "Шафи", info: "Имам Мухаммад ибн Идрис аш-Шафи тарабынан түзүлгөн." },
  { name: "Малики", info: "Имам Малик ибн Анас тарабынан Мединада негизделген." },
  { name: "Ханбали", info: "Имам Ахмад ибн Ханбал тарабынан негизделген эң акыркы мазхаб." }
];

export default function Knowledge() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold text-emerald-900">Билим базасы</h2>
      
      {/* Секция Мазхабов */}
      <div className="space-y-3">
        <h3 className="font-bold text-slate-700 mb-2">Төрт мазхаб</h3>
        {mazhabs.map((m, i) => (
          <div key={i} className="border border-emerald-100 rounded-2xl overflow-hidden bg-white">
            <button 
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full p-4 flex justify-between items-center font-semibold text-emerald-800"
            >
              {m.name}
              {openIndex === i ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
            {openIndex === i && (
              <div className="p-4 pt-0 text-sm text-slate-600 border-t border-emerald-50 bg-emerald-50/50">
                {m.info}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Статьи */}
      <div className="grid gap-4">
        {[1,2,3,4,5].map((item) => (
          <div key={item} className="p-4 bg-emerald-600/5 rounded-2xl border border-emerald-100">
            <BookOpen className="text-emerald-600 mb-2" size={24} />
            <h4 className="font-bold text-slate-800">Исламдагы билимдин орду №{item}</h4>
            <p className="text-xs text-slate-500 mt-1">Окуу үчүн 5 мүнөт талап кылынат...</p>
          </div>
        ))}
      </div>
    </div>
  );
}
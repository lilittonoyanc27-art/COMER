import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  Trophy, 
  Star, 
  Sparkles,
  Brain,
  MessageSquare,
  Utensils,
  Home,
  Lightbulb
} from 'lucide-react';

// --- Types ---
interface Exercise {
  id: number;
  sentence: string;
  verb: string;
  person: string;
  correct: string;
  options: string[];
  hyTranslation: string;
  type: 'hablar' | 'comer' | 'vivir';
}

// --- Data ---
const EXERCISES: Exercise[] = [
  { id: 1, sentence: "Yo ___ español.", verb: "hablar", person: "Yo", correct: "hablo", options: ["hablo", "hablas", "habla"], hyTranslation: "Ես խոսում եմ իսպաներեն:", type: 'hablar' },
  { id: 2, sentence: "Tú ___ una manzana.", verb: "comer", person: "Tú", correct: "comes", options: ["como", "comes", "come"], hyTranslation: "Դու խնձոր ես ուտում:", type: 'comer' },
  { id: 3, sentence: "Nosotros ___ en Madrid.", verb: "vivir", person: "Nosotros", correct: "vivimos", options: ["vivimos", "vivís", "viven"], hyTranslation: "Մենք ապրում ենք Մադրիդում:", type: 'vivir' },
  { id: 4, sentence: "Ellos ___ mucho.", verb: "hablar", person: "Ellos", correct: "hablan", options: ["hablamos", "habláis", "hablan"], hyTranslation: "Նրանք շատ են խոսում:", type: 'hablar' },
  { id: 5, sentence: "Ella ___ pizza.", verb: "comer", person: "Ella", correct: "come", options: ["como", "comes", "come"], hyTranslation: "Նա պիցցա է ուտում:", type: 'comer' },
  { id: 6, sentence: "Vosotros ___ en Armenia.", verb: "vivir", person: "Vosotros", correct: "vivís", options: ["vivimos", "vivís", "viven"], hyTranslation: "Դուք ապրում եք Հայաստանում:", type: 'vivir' },
  { id: 7, sentence: "Usted ___ inglés.", verb: "hablar", person: "Usted", correct: "habla", options: ["hablo", "hablas", "habla"], hyTranslation: "Դուք խոսում եք անգլերեն:", type: 'hablar' },
  { id: 8, sentence: "Yo ___ ensalada.", verb: "comer", person: "Yo", correct: "como", options: ["como", "comes", "come"], hyTranslation: "Ես աղցան եմ ուտում:", type: 'comer' },
  { id: 9, sentence: "Tú ___ en una casa.", verb: "vivir", person: "Tú", correct: "vives", options: ["vivo", "vives", "vive"], hyTranslation: "Դու ապրում ես տան մեջ:", type: 'vivir' },
  { id: 10, sentence: "Nosotros ___ con el profesor.", verb: "hablar", person: "Nosotros", correct: "hablamos", options: ["hablamos", "habláis", "hablan"], hyTranslation: "Մենք խոսում ենք ուսուցչի հետ:", type: 'hablar' },
  { id: 11, sentence: "Ellas ___ helado.", verb: "comer", person: "Ellas", correct: "comen", options: ["comemos", "coméis", "comen"], hyTranslation: "Նրանք պաղպաղակ են ուտում:", type: 'comer' },
  { id: 12, sentence: "Él ___ en Barcelona.", verb: "vivir", person: "Él", correct: "vive", options: ["vivo", "vives", "vive"], hyTranslation: "Նա ապրում է Բարսելոնայում:", type: 'vivir' },
  { id: 13, sentence: "Vosotros ___ francés.", verb: "hablar", person: "Vosotros", correct: "habláis", options: ["hablamos", "habláis", "hablan"], hyTranslation: "Դուք խոսում եք ֆրանսերեն:", type: 'hablar' },
  { id: 14, sentence: "Yo ___ solo.", verb: "vivir", person: "Yo", correct: "vivo", options: ["vivo", "vives", "vive"], hyTranslation: "Ես ապրում եմ մենակ:", type: 'vivir' },
  { id: 15, sentence: "Tú ___ por teléfono.", verb: "hablar", person: "Tú", correct: "hablas", options: ["hablo", "hablas", "habla"], hyTranslation: "Դու խոսում ես հեռախոսով:", type: 'hablar' },
  { id: 16, sentence: "Nosotros ___ juntos.", verb: "comer", person: "Nosotros", correct: "comemos", options: ["comemos", "coméis", "comen"], hyTranslation: "Մենք միասին ենք ուտում:", type: 'comer' },
  { id: 17, sentence: "Ustedes ___ aquí.", verb: "vivir", person: "Ustedes", correct: "viven", options: ["vivimos", "vivís", "viven"], hyTranslation: "Դուք ապրում եք այստեղ:", type: 'vivir' },
  { id: 18, sentence: "Ella ___ despacio.", verb: "hablar", person: "Ella", correct: "habla", options: ["hablo", "hablas", "habla"], hyTranslation: "Նա դանդաղ է խոսում:", type: 'hablar' },
  { id: 19, sentence: "Él ___ mucho pan.", verb: "comer", person: "Él", correct: "come", options: ["como", "comes", "come"], hyTranslation: "Նա շատ հաց է ուտում:", type: 'comer' },
  { id: 20, sentence: "Vosotros ___ en el restaurante.", verb: "comer", person: "Vosotros", correct: "coméis", options: ["comemos", "coméis", "comen"], hyTranslation: "Դուք ուտում եք ռեստորանում:", type: 'comer' }
];

export default function SpanishVerbsExercises() {
  const [step, setStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [isFinished, setIsFinished] = useState(false);

  const currentEx = EXERCISES[step];

  const handleAnswer = (option: string) => {
    if (feedback) return;
    
    setSelectedOption(option);
    const isCorrect = option === currentEx.correct;
    if (isCorrect) {
      setFeedback('correct');
      setScore(s => s + 1);
    } else {
      setFeedback('wrong');
    }

    setTimeout(() => {
      if (step < EXERCISES.length - 1) {
        setStep(s => s + 1);
        setSelectedOption(null);
        setFeedback(null);
      } else {
        setIsFinished(true);
      }
    }, 2000);
  };

  const restart = () => {
    setStep(0);
    setSelectedOption(null);
    setScore(0);
    setFeedback(null);
    setIsFinished(false);
  };

  const getVerbIcon = (type: string) => {
    switch (type) {
      case 'hablar': return <MessageSquare className="w-8 h-8 text-blue-600" />;
      case 'comer': return <Utensils className="w-8 h-8 text-cyan-500" />;
      case 'vivir': return <Home className="w-8 h-8 text-yellow-500" />;
      default: return <Star className="w-8 h-8 text-zinc-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans p-4 md:p-8 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-blue-500/5 to-transparent" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-4xl w-full relative z-10">
        {!isFinished ? (
          <motion.div 
            key="playing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Header / Progress */}
            <div className="flex justify-between items-center bg-white/80 backdrop-blur-md p-6 rounded-[2.5rem] border-2 border-zinc-100 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg border-2 border-yellow-400">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-black text-[10px] text-zinc-400 uppercase tracking-widest leading-none mb-1">ՄԻԱՎՈՐ</p>
                  <p className="text-2xl font-black text-blue-600">{score}</p>
                </div>
              </div>
              <div className="flex flex-col items-center">
                <div className="bg-cyan-500/10 px-6 py-2 rounded-full font-black text-cyan-600 text-[10px] uppercase tracking-[0.2em] border border-cyan-500/20 mb-2">
                  ՎԱՐԺՈՒԹՅՈՒՆ {step + 1} / {EXERCISES.length}
                </div>
                <div className="w-48 h-2 bg-zinc-100 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${((step + 1) / EXERCISES.length) * 100}%` }}
                  />
                </div>
              </div>
              <div className="w-12 h-12 bg-zinc-50 rounded-2xl flex items-center justify-center border border-zinc-100">
                <Lightbulb className="w-6 h-6 text-yellow-400" />
              </div>
            </div>

            {/* Exercise Arena */}
            <div className="bg-white/80 backdrop-blur-2xl rounded-[4rem] p-12 shadow-2xl border-4 border-zinc-50 text-center min-h-[500px] flex flex-col justify-center relative">
              <div className="absolute top-6 left-1/2 -translate-x-1/2 flex items-center gap-3">
                <div className="p-3 bg-zinc-50 rounded-2xl border border-zinc-100">
                  {getVerbIcon(currentEx.type)}
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">VERBO</p>
                  <p className="text-xl font-black text-zinc-800 uppercase">{currentEx.verb}</p>
                </div>
              </div>

              <div className="mt-12">
                <h3 className="text-5xl md:text-6xl font-black text-zinc-800 mb-6 leading-tight tracking-tight italic">
                  {currentEx.sentence.replace("___", selectedOption || "___")}
                </h3>
                <p className="text-2xl text-zinc-400 font-bold italic mb-12">
                  {currentEx.hyTranslation}
                </p>
              </div>

              {/* Options Area */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
                {currentEx.options.map((option, i) => (
                  <button
                    key={i}
                    disabled={!!feedback}
                    onClick={() => handleAnswer(option)}
                    className={`py-8 px-6 rounded-[2.5rem] border-4 transition-all text-3xl font-black shadow-xl ${
                      selectedOption === option
                        ? feedback === 'correct'
                          ? 'bg-emerald-500 border-white text-white scale-105'
                          : 'bg-red-500 border-white text-white scale-105'
                        : feedback && option === currentEx.correct
                        ? 'bg-emerald-100 border-emerald-500 text-emerald-700'
                        : 'bg-white border-zinc-100 text-zinc-800 hover:border-blue-500 hover:text-blue-600'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>

              {/* Feedback Overlay */}
              <AnimatePresence>
                {feedback && (
                  <motion.div 
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
                  >
                    <div className={`p-12 rounded-full shadow-2xl border-8 border-white ${feedback === 'correct' ? 'bg-emerald-500' : 'bg-red-500'}`}>
                      {feedback === 'correct' ? <CheckCircle2 className="w-24 h-24 text-white" /> : <XCircle className="w-24 h-24 text-white" />}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="finish"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center bg-white/80 backdrop-blur-2xl p-16 rounded-[5rem] border-4 border-zinc-100 shadow-2xl max-w-3xl mx-auto relative"
          >
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 bg-yellow-400 p-12 rounded-[3.5rem] border-8 border-white shadow-2xl rotate-12">
              <Trophy className="w-24 h-24 text-white" />
            </div>

            <h2 className="text-7xl font-black uppercase italic mb-12 mt-16 tracking-tighter text-blue-600 drop-shadow-sm">
              ԱՐԴՅՈՒՆՔ
            </h2>

            <div className="bg-zinc-50 p-16 rounded-[4rem] border-4 border-blue-600/10 shadow-inner mb-16">
              <p className="text-blue-600 font-black text-3xl mb-4 uppercase italic tracking-widest">ՎԵՐՋՆԱԿԱՆ ՄԻԱՎՈՐ</p>
              <p className="text-9xl font-black text-zinc-800 drop-shadow-sm">{score} / {EXERCISES.length}</p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-12"
              >
                {score >= 15 ? (
                  <div className="space-y-4">
                    <p className="text-6xl font-black text-emerald-500 uppercase italic tracking-tighter">МОЛОДЕЦ!</p>
                    <p className="text-xl font-bold text-zinc-400 italic">Դու հիանալի տիրապետում ես բայերին:</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <p className="text-6xl font-black text-red-500 uppercase italic tracking-tighter">ԱՓՏ ԲԱՑ</p>
                    <p className="text-xl font-bold text-zinc-400 italic">Պետք է ավելի շատ մարզվել:</p>
                  </div>
                )}
              </motion.div>
            </div>

            <button 
              onClick={restart}
              className="w-full py-10 bg-blue-600 text-white rounded-full font-black text-4xl uppercase tracking-widest hover:bg-blue-500 transition-all shadow-[0_20px_40px_rgba(37,99,235,0.3)] border-4 border-yellow-400 flex items-center justify-center gap-6"
            >
              <RotateCcw className="w-12 h-12" />
              ՆՈՐԻՑ ՓՈՐՁԵԼ
            </button>
            
            <div className="mt-16 flex justify-center gap-8">
              <Sparkles className="text-yellow-400 w-12 h-12" />
              <Star className="text-blue-500 w-12 h-12 fill-current" />
              <Sparkles className="text-cyan-500 w-12 h-12" />
            </div>
          </motion.div>
        )}
      </div>

      {/* Progress Indicator */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-white/80 backdrop-blur-md px-8 py-3 rounded-full border border-zinc-100 shadow-sm">
        <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400">
          CONJUGATION MASTER v2.0
        </span>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&display=swap');
        body { 
          font-family: 'Inter', sans-serif; 
          background: #ffffff;
          overflow-x: hidden;
        }
      `}} />
    </div>
  );
}

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, Award, RotateCcw, Check, X } from 'lucide-react';
import { PRAGATI_QUIZ } from './data';

export default function PragatiQuiz() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQ = PRAGATI_QUIZ[currentIdx];

  const handleSelectOption = (optIdx) => {
    if (selectedOption !== null) return;
    setSelectedOption(optIdx);
    setShowResult(true);
    if (optIdx === currentQ.correct) {
      setScore((prev) => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentIdx < PRAGATI_QUIZ.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
      setShowResult(false);
    } else {
      setQuizFinished(true);
    }
  };

  const restartQuiz = () => {
    setCurrentIdx(0);
    setScore(0);
    setSelectedOption(null);
    setShowResult(false);
    setQuizFinished(false);
  };

  const scorePercent = Math.round((score / PRAGATI_QUIZ.length) * 100);

  return (
    <div className="w-full max-w-3xl bg-slate-900/90 backdrop-blur-2xl p-6 sm:p-8 rounded-3xl border-2 border-emerald-500/40 shadow-2xl space-y-6 text-center">
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold uppercase">
          <Gamepad2 className="w-4 h-4 text-emerald-400" />
          <span>Interactive Quiz 🎮</span>
        </div>
        <h3 className="text-2xl font-serif font-black text-white">How Well Do You Know Pragati?</h3>
      </div>

      {!quizFinished ? (
        <div className="space-y-5 text-left bg-slate-950 p-6 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between font-mono text-xs text-slate-400 border-b border-slate-800 pb-3">
            <span>Question {currentIdx + 1} of {PRAGATI_QUIZ.length}</span>
            <span className="text-emerald-400 font-bold">Score: {score}</span>
          </div>

          <h4 className="text-lg font-serif font-bold text-white">{currentQ.question}</h4>

          <div className="space-y-2.5">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === currentQ.correct;

              return (
                <button
                  key={opt}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full p-3.5 rounded-xl font-mono text-xs text-left transition-all flex items-center justify-between border cursor-pointer ${
                    showResult
                      ? isCorrect
                        ? 'bg-emerald-950 text-emerald-200 border-emerald-500 font-bold'
                        : isSelected
                          ? 'bg-rose-950 text-rose-200 border-rose-500'
                          : 'bg-slate-900 text-slate-500 border-slate-800'
                      : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-800'
                  }`}
                >
                  <span>{opt}</span>
                  {showResult && isCorrect && <Check className="w-4 h-4 text-emerald-400" />}
                  {showResult && isSelected && !isCorrect && <X className="w-4 h-4 text-rose-400" />}
                </button>
              );
            })}
          </div>

          {showResult && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-xl bg-slate-900 border border-emerald-500/40 text-xs font-mono space-y-3"
            >
              <p className="text-emerald-300 italic">🧸 Teddy Says: "{currentQ.teddyReaction}"</p>
              <button
                onClick={nextQuestion}
                className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold font-mono text-xs cursor-pointer transition-transform active:scale-95"
              >
                {currentIdx < PRAGATI_QUIZ.length - 1 ? 'Next Question →' : 'See Final Score 🏆'}
              </button>
            </motion.div>
          )}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-6 rounded-2xl bg-gradient-to-br from-emerald-950 to-slate-950 border-2 border-emerald-400 space-y-4 text-center shadow-2xl"
        >
          <div className="w-16 h-16 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center mx-auto shadow-lg animate-bounce">
            <Award className="w-9 h-9" />
          </div>

          <h4 className="text-3xl font-serif font-black text-white">QUIZ COMPLETED! 🎉</h4>
          <p className="text-lg font-mono font-bold text-emerald-300">
            You know Pragati {scorePercent}% ❤️
          </p>
          <p className="text-xs font-sans text-slate-300 italic bg-slate-950 p-4 rounded-xl border border-slate-800">
            {scorePercent >= 80 
              ? "SUPERHUMAN BOND! You know Pragati inside out! 🏆❤️" 
              : "GREAT SCORE! Pragati approves your friendship expertise! 🌸✨"}
          </p>

          <button
            onClick={restartQuiz}
            className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono text-xs font-black shadow-lg cursor-pointer transition-transform active:scale-95 flex items-center gap-2 mx-auto"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Play Quiz Again</span>
          </button>
        </motion.div>
      )}
    </div>
  );
}

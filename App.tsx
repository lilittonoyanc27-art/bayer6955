/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gamepad2, 
  Trophy, 
  ArrowRight, 
  BookOpen, 
  Clock, 
  Zap, 
  Star, 
  HelpCircle, 
  Shuffle, 
  ChevronRight, 
  CheckCircle, 
  XCircle, 
  RotateCcw, 
  Sparkles, 
  UserCheck, 
  Smile, 
  Volume2, 
  VolumeX, 
  Award, 
  Hourglass, 
  AlertCircle, 
  Info, 
  Sliders, 
  User, 
  Users, 
  Bookmark,
  Sparkle
} from 'lucide-react';
import { 
  verbsData, 
  pastTensesQuestions, 
  simonSaysQuestions, 
  VerbTimeLine, 
  QuizQuestion, 
  SimonSaysQuestion 
} from './gameData';

// AVATARS FOR KIDS TO CHOOSE
const AVATARS = [
  { id: 'fox', label: '🦊 El Zorro (Աղվես)', color: 'bg-orange-100 border-orange-400 text-orange-600' },
  { id: 'llama', label: '🦙 La Llama (Լամա)', color: 'bg-amber-100 border-amber-400 text-amber-600' },
  { id: 'parrot', label: '🦜 El Loro (Թութակ)', color: 'bg-emerald-100 border-emerald-400 text-emerald-600' },
  { id: 'jaguar', label: '🐆 El Jaguar (Հովազ)', color: 'bg-yellow-100 border-yellow-400 text-yellow-600' },
  { id: 'penguin', label: '🐧 El Pingüino (Պինգվին)', color: 'bg-sky-100 border-sky-400 text-sky-600' },
  { id: 'koala', label: '🐨 El Koala (Կոալա)', color: 'bg-slate-100 border-slate-400 text-slate-600' },
];

function getTenseLabel(correctAnswer: string): { spanish: string; armenian: string } {
  const perfectForms = ["he ", "has ", "ha ", "hemos ", "habéis ", "han "];
  if (perfectForms.some(form => correctAnswer.startsWith(form))) {
    return { spanish: "Pretérito Perfecto", armenian: "Անցյալ կատարյալ" };
  }
  
  if (
    correctAnswer === "era / tenía" || 
    correctAnswer.endsWith("aba") || 
    correctAnswer.endsWith("abas") || 
    correctAnswer.endsWith("ábamos") || 
    correctAnswer.endsWith("abais") || 
    correctAnswer.endsWith("aban") ||
    correctAnswer.endsWith("ía") || 
    correctAnswer.endsWith("ías") || 
    correctAnswer.endsWith("íamos") || 
    correctAnswer.endsWith("íais") || 
    correctAnswer.endsWith("ían") ||
    correctAnswer === "era" ||
    correctAnswer === "eras" ||
    correctAnswer === "éramos" ||
    correctAnswer === "erais" ||
    correctAnswer === "eran" ||
    correctAnswer === "iba" ||
    correctAnswer === "ibas" ||
    correctAnswer === "íbamos" ||
    correctAnswer === "ibais" ||
    correctAnswer === "iban"
  ) {
    return { spanish: "Pretérito Imperfecto", armenian: "Անցյալ անկատար" };
  }
  
  return { spanish: "Pretérito Indefinido", armenian: "Անցյալ միակատար" };
}

export default function App() {
  // Sound configuration
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Sound synthesis helper using Web Audio API
  const playSynthSound = (type: 'correct' | 'incorrect' | 'buzz' | 'click' | 'victory') => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      if (type === 'correct') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1); // E5
        osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.2); // G5
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
        osc.start();
        osc.stop(ctx.currentTime + 0.4);
      } else if (type === 'incorrect') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(140, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(70, ctx.currentTime + 0.3);
        gain.gain.setValueAtTime(0.18, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
        osc.start();
        osc.stop(ctx.currentTime + 0.35);
      } else if (type === 'buzz') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(240, ctx.currentTime);
        osc.frequency.setValueAtTime(200, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.22, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      } else if (type === 'victory') {
        osc.type = 'triangle';
        const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50];
        notes.forEach((freq, idx) => {
          osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.07);
        });
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.7);
        osc.start();
        osc.stop(ctx.currentTime + 0.7);
      } else {
        // click
        osc.type = 'sine';
        osc.frequency.setValueAtTime(580, ctx.currentTime);
        gain.gain.setValueAtTime(0.06, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);
        osc.start();
        osc.stop(ctx.currentTime + 0.05);
      }
    } catch (e) {
      console.warn("Audio Synthesis context was blocked or not initialized by the browser yet.", e);
    }
  };

  // 1. GAME STATES
  // Screens: 'welcome' | 'setup' | 'theme_select' | 'playing' | 'game_over'
  const [screen, setScreen] = useState<'welcome' | 'setup' | 'theme_select' | 'playing' | 'game_over'>('welcome');
  
  // Game mode: 'timeline' (Máquina / Rutina) | 'past_quiz' (Quiz de Pasados) | 'simon_says' (Simón Dice - Imperativo) | 'blitz_duel' (Բլից Բրդուց-Դուել)
  const [gameMode, setGameMode] = useState<'timeline' | 'past_quiz' | 'simon_says' | 'blitz_duel'>('past_quiz');
  
  // Difficulty levels: 'easy' | 'medium' | 'hard' (Հեշտ, Միջին, Դժվար)
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');

  // Players data
  const [player1, setPlayer1] = useState({ name: 'Խաղացող 1', avatar: 'fox', score: 0 });
  const [player2, setPlayer2] = useState({ name: 'Խաղացող 2', avatar: 'llama', score: 0 });
  const [activePlayerTurn, setActivePlayerTurn] = useState<1 | 2>(1); // 1 = Player 1, 2 = Player 2

  // Current indices and answers
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // Time machine explorer helper state
  const [activeExplorerVerb, setActiveExplorerVerb] = useState<VerbTimeLine>(verbsData[0]);
  const [activeExplorerTense, setActiveExplorerTense] = useState<'presente' | 'perfecto' | 'indefinido' | 'imperfecto'>('presente');

  // Sparkles animations for particles effect
  const [particleTrigger, setParticleTrigger] = useState(false);

  // Blitz Duel buzzer states
  const [blitzBuzzedPlayer, setBlitzBuzzedPlayer] = useState<1 | 2 | null>(null);
  const [blitzTimer, setBlitzTimer] = useState<number>(0);
  const [blitzDuelAnswered, setBlitzDuelAnswered] = useState<boolean>(false);
  const [blitzSelectedOption, setBlitzSelectedOption] = useState<string | null>(null);
  const blitzIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Questions pools based on difficulty
  const filteredPastQuestions = useMemo(() => {
    return pastTensesQuestions.filter(q => {
      if (difficulty === 'easy') return q.difficulty === 'easy';
      if (difficulty === 'medium') return q.difficulty === 'easy' || q.difficulty === 'medium';
      return true; // hard includes all
    });
  }, [difficulty]);

  const filteredSimonQuestions = useMemo(() => {
    return simonSaysQuestions.filter(q => {
      if (difficulty === 'easy') return q.difficulty === 'easy';
      if (difficulty === 'medium') return q.difficulty === 'easy' || q.difficulty === 'medium';
      return true;
    });
  }, [difficulty]);

  // Mixed questions pool for Blitz Duel (both past and simon says)
  const mixedBlitzQuestions = useMemo(() => {
    const formattedPast = filteredPastQuestions.map(q => ({
      ...q,
      type: 'past' as const,
      prompt: `Ո՞ր անցյալ ժամանակն է ճիշտ:\n${q.sentence}`,
      meaningPrompt: q.translation,
    }));
    
    const formattedSimon = filteredSimonQuestions.map(q => ({
      ...q,
      type: 'simon' as const,
      prompt: `Ի՞նչ դեմքով է տրված հրամանը:\n"${q.command}"`,
      meaningPrompt: q.meaning,
      // override options to be pronoun tags
    }));

    // shuffle them
    return [...formattedPast, ...formattedSimon].sort(() => 0.5 - Math.random());
  }, [filteredPastQuestions, filteredSimonQuestions]);

  // Current Question accessor
  const currentPastQuestion: QuizQuestion = useMemo(() => {
    if (!filteredPastQuestions || filteredPastQuestions.length === 0) {
      return pastTensesQuestions[0];
    }
    return filteredPastQuestions[currentQuestionIndex % filteredPastQuestions.length] || pastTensesQuestions[0];
  }, [filteredPastQuestions, currentQuestionIndex]);

  const currentSimonQuestion: SimonSaysQuestion = useMemo(() => {
    if (!filteredSimonQuestions || filteredSimonQuestions.length === 0) {
      return simonSaysQuestions[0];
    }
    return filteredSimonQuestions[currentQuestionIndex % filteredSimonQuestions.length] || simonSaysQuestions[0];
  }, [filteredSimonQuestions, currentQuestionIndex]);

  const currentBlitzQuestion = useMemo(() => {
    if (!mixedBlitzQuestions || mixedBlitzQuestions.length === 0) {
      return { ...pastTensesQuestions[0], type: 'past' as const, prompt: '', meaningPrompt: '' };
    }
    return mixedBlitzQuestions[currentQuestionIndex % mixedBlitzQuestions.length] || { ...pastTensesQuestions[0], type: 'past' as const, prompt: '', meaningPrompt: '' };
  }, [mixedBlitzQuestions, currentQuestionIndex]);

  // Particle bursts logic
  useEffect(() => {
    if (particleTrigger) {
      const timer = setTimeout(() => setParticleTrigger(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [particleTrigger]);

  // Blitz Timer logic
  useEffect(() => {
    if (blitzBuzzedPlayer !== null && blitzTimer > 0 && !blitzDuelAnswered) {
      blitzIntervalRef.current = setTimeout(() => {
        setBlitzTimer(prev => {
          if (prev <= 1) {
            // Time is out! Automatically incorrect
            playSynthSound('incorrect');
            handleBlitzAnswerCheck(null); // wrong
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (blitzIntervalRef.current) clearTimeout(blitzIntervalRef.current);
    };
  }, [blitzBuzzedPlayer, blitzTimer, blitzDuelAnswered]);

  // Handle keyboard buzzers in Blitz Mode
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (screen !== 'playing' || gameMode !== 'blitz_duel') return;
      if (blitzBuzzedPlayer !== null) return; // already buzzed

      if (e.key.toLowerCase() === 'a') {
        // Player 1 buzzes
        triggerBlitzBuzz(1);
      } else if (e.key.toLowerCase() === 'l') {
        // Player 2 buzzes
        triggerBlitzBuzz(2);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [screen, gameMode, blitzBuzzedPlayer]);

  const triggerBlitzBuzz = (playerNum: 1 | 2) => {
    playSynthSound('buzz');
    setBlitzBuzzedPlayer(playerNum);
    setBlitzTimer(20); // 20 seconds to answer
    setBlitzDuelAnswered(false);
    setBlitzSelectedOption(null);
  };

  // Setup / reset helper
  const handleStartSetup = () => {
    playSynthSound('click');
    setScreen('setup');
  };

  const handleApplySetup = () => {
    playSynthSound('click');
    setScreen('theme_select');
  };

  const handleStartGame = (mode: 'timeline' | 'past_quiz' | 'simon_says' | 'blitz_duel') => {
    playSynthSound('click');
    setGameMode(mode);
    setCurrentQuestionIndex(0);
    setPlayer1(p => ({ ...p, score: 0 }));
    setPlayer2(p => ({ ...p, score: 0 }));
    setActivePlayerTurn(1);
    resetQuestionState();
    setScreen('playing');
  };

  const resetQuestionState = () => {
    setSelectedOption(null);
    setIsAnswerChecked(false);
    setIsAnswerCorrect(false);
    setShowHint(false);
    
    // reset blitz state too
    setBlitzBuzzedPlayer(null);
    setBlitzTimer(0);
    setBlitzDuelAnswered(false);
    setBlitzSelectedOption(null);
  };

  // CHECK ANSWER (Normal Modes)
  const handleCheckAnswer = () => {
    if (screen !== 'playing') return;
    if (!selectedOption) return;

    let correct = false;
    let answerString = "";

    if (gameMode === 'past_quiz') {
      correct = selectedOption === currentPastQuestion.correctAnswer;
      answerString = currentPastQuestion.correctAnswer;
    } else if (gameMode === 'simon_says') {
      correct = selectedOption === currentSimonQuestion.correctAnswer;
      answerString = currentSimonQuestion.correctAnswer;
    }

    setIsAnswerCorrect(correct);
    setIsAnswerChecked(true);

    if (correct) {
      playSynthSound('correct');
      setParticleTrigger(true);
      // Give points to the current active player
      if (activePlayerTurn === 1) {
        setPlayer1(p => ({ ...p, score: p.score + 10 }));
      } else {
        setPlayer2(p => ({ ...p, score: p.score + 10 }));
      }
    } else {
      playSynthSound('incorrect');
    }
  };

  // CHECK ANSWER (Blitz Duel Mode)
  const handleBlitzAnswerCheck = (opt: string | null) => {
    if (blitzDuelAnswered || blitzBuzzedPlayer === null) return;
    setBlitzSelectedOption(opt);
    setBlitzDuelAnswered(true);

    const isCorrect = opt === currentBlitzQuestion.correctAnswer;

    if (isCorrect) {
      playSynthSound('correct');
      setParticleTrigger(true);
      // Award points (Double score in blitz for tension! +20 points)
      if (blitzBuzzedPlayer === 1) {
        setPlayer1(p => ({ ...p, score: p.score + 20 }));
      } else {
        setPlayer2(p => ({ ...p, score: p.score + 20 }));
      }
    } else {
      playSynthSound('incorrect');
      // Penalize bad guess (-10 points)
      if (blitzBuzzedPlayer === 1) {
        setPlayer1(p => ({ ...p, score: Math.max(0, p.score - 10) }));
      } else {
        setPlayer2(p => ({ ...p, score: Math.max(0, p.score - 10) }));
      }
    }
  };

  // ADVANCE TO NEXT QUESTION
  const handleNextQuestion = () => {
    playSynthSound('click');
    
    // Check if we reached the end of round
    // Typically 6 questions per game is a sweet spot for kid attention span
    const maxQuestions = gameMode === 'blitz_duel' ? 8 : 6;
    
    if (currentQuestionIndex >= maxQuestions - 1) {
      playSynthSound('victory');
      setScreen('game_over');
    } else {
      setCurrentQuestionIndex(prev => prev + 1);
      // Alternate active player in turn-based mode
      setActivePlayerTurn(activePlayerTurn === 1 ? 2 : 1);
      resetQuestionState();
    }
  };

  const handleRestartAll = () => {
    playSynthSound('click');
    setPlayer1({ name: 'Խաղացող 1', avatar: 'fox', score: 0 });
    setPlayer2({ name: 'Խաղացող 2', avatar: 'llama', score: 0 });
    setScreen('welcome');
  };

  const getAvatarLabel = (avatarId: string) => {
    const found = AVATARS.find(a => a.id === avatarId);
    return found ? found.label.split(' ')[0] : '🦊';
  };

  const getAvatarBgClass = (avatarId: string) => {
    const found = AVATARS.find(a => a.id === avatarId);
    return found ? found.color : 'bg-amber-100 text-amber-600 border-amber-300';
  };

  return (
    <div className="min-h-screen artistic-bg border-8 border-[#3B82F6] text-stone-800 font-sans p-3 md:p-6 transition-colors duration-300 relative overflow-x-hidden">
      
      {/* Decorative Floating Shapes */}
      <div className="absolute top-10 left-5 w-24 h-24 bg-rose-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-bounce pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-pulse pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-28 h-28 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 pointer-events-none" />

      {/* Header Utilities */}
      <header className="max-w-6xl mx-auto flex justify-between items-center mb-6 z-10 relative">
        <div className="flex items-center gap-3">
          <span className="text-4xl">🇪🇸</span>
          <div>
            <h1 className="text-xl md:text-2xl font-black text-amber-600 tracking-tight flex items-center gap-1">
              ¡Divertido! <span className="text-xs md:text-sm bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full border border-amber-200 ml-1">Ակտիվ Իսպաներեն</span>
            </h1>
            <p className="text-xs text-stone-500 font-medium">Երկխաղացող ինտերակտիվ ուսուցողական հարթակ</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Sound Toggle */}
          <button 
            id="sound-toggle-btn"
            onClick={() => {
              setSoundEnabled(!soundEnabled);
              playSynthSound('click');
            }}
            className="p-2.5 bg-white hover:bg-amber-50 rounded-full shadow-xs border border-stone-200 text-stone-600 transition-colors cursor-pointer"
            aria-label="Ձայնի միացում/անջատում"
            title="Միացնել / Անջատել ձայնային էֆեկտները"
          >
            {soundEnabled ? <Volume2 size={20} className="text-amber-500" /> : <VolumeX size={20} className="text-stone-400" />}
          </button>

          {screen !== 'welcome' && (
            <button 
              id="header-back-to-menu-btn"
              onClick={handleRestartAll}
              className="px-3.5 py-1.5 md:py-2 bg-white hover:bg-stone-100 rounded-full shadow-xs border border-stone-200 text-xs md:text-sm font-bold text-stone-600 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw size={14} />
              Գլխավոր Մենյու
            </button>
          )}
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-5xl mx-auto z-10 relative">
        <AnimatePresence mode="wait">
          
          {/* WELCOME SCREEN */}
          {screen === 'welcome' && (
            <motion.div 
              id="screen-welcome"
              key="welcome"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="card-main p-6 md:p-12 text-center max-w-2xl mx-auto relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-3 bg-emerald-500 text-white text-xs font-bold rounded-bl-3xl">
                A1 - A2 Level
              </div>

              <div className="flex justify-center mb-6">
                <div className="relative">
                  <span className="text-8xl block animate-bounce">🏰</span>
                  <span className="absolute bottom-0 right-[-10px] text-4xl">⚔️</span>
                </div>
              </div>

              <h2 className="text-3xl md:text-5xl font-black text-stone-900 mb-4 tracking-tight leading-tight">
                Բարի գալուստ <br />
                <span className="text-[#F59E0B] bg-amber-50 px-4 py-1 rounded-2xl border-2 border-dashed border-[#F59E0B] inline-block mt-1">Իսպաներենի Աշխարհ</span>
              </h2>

              <p className="text-stone-600 text-sm md:text-base leading-relaxed mb-8 max-w-lg mx-auto">
                Ուրախ և աշխույժ խաղ պատանի իսպանախոսների համար։ 
                Կրկնի՛ր անցյալ ժամանակաձևերը (<strong>Pretérito</strong>) և հրամայական եղանակը (<strong>Imperativo</strong>) ընկերոջդ հետ զվարճալի մենամարտերում։
              </p>

              {/* Decorative Features tags */}
              <div className="grid grid-cols-2 gap-3 max-w-md mx-auto mb-8 bg-stone-50 p-4 rounded-2xl border border-stone-100 text-left text-xs text-stone-600">
                <div className="flex items-center gap-1.5 font-semibold">
                  <span className="text-[#F59E0B] text-lg">⏳</span> Մեքենա դեպի անցյալ
                </div>
                <div className="flex items-center gap-1.5 font-semibold">
                  <span className="text-[#F59E0B] text-lg">👑</span> Սիմոնն ասում է
                </div>
                <div className="flex items-center gap-1.5 font-semibold">
                  <span className="text-[#F59E0B] text-lg">⚡</span> Բլից Դուել
                </div>
                <div className="flex items-center gap-1.5 font-semibold">
                  <span className="text-[#F59E0B] text-lg">🏆</span> Միավորների հաշվառում
                </div>
              </div>

              <button
                id="btn-goto-setup"
                onClick={handleStartSetup}
                className="px-8 py-4 text-white font-black text-lg md:text-xl rounded-2xl shadow-lg transition-all hover:scale-105 active:scale-95 flex items-center gap-3 mx-auto cursor-pointer btn-primary-artistic"
              >
                Սկսել խաղը
                <ArrowRight size={22} className="stroke-[3]" />
              </button>
            </motion.div>
          )}

          {/* SETUP SCREEN */}
          {screen === 'setup' && (
            <motion.div 
              id="screen-setup"
              key="setup"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="card-main p-6 md:p-10 max-w-3xl mx-auto relative overflow-hidden"
            >
              <h2 className="text-2xl md:text-3xl font-black text-stone-900 mb-6 flex items-center gap-2">
                <Sliders className="text-emerald-500" />
                Խաղացողների Կարգավորում
              </h2>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {/* PLAYER 1 BOX */}
                <div className="p-5 rounded-2xl border-2 border-dashed border-sky-300 bg-sky-50/40">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs bg-sky-500 text-white font-bold px-2.5 py-1 rounded-full">ԽԱՂԱՑՈՂ 1</span>
                    <span className="text-2xl">{getAvatarLabel(player1.avatar)}</span>
                  </div>

                  <div className="mb-4">
                    <label className="block text-xs font-bold text-stone-600 mb-1.5">Անուն կամ Մականուն</label>
                    <input 
                      id="input-p1-name"
                      type="text"
                      value={player1.name}
                      onChange={(e) => setPlayer1({ ...player1, name: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-stone-300 rounded-xl focus:ring-2 focus:ring-sky-400 focus:outline-hidden font-semibold text-stone-800"
                      maxLength={15}
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-bold text-stone-600 mb-2">Ընտրիր Ավատարը</span>
                    <div className="grid grid-cols-3 gap-2">
                      {AVATARS.map(av => (
                        <button
                          key={`p1-av-${av.id}`}
                          onClick={() => {
                            playSynthSound('click');
                            setPlayer1({ ...player1, avatar: av.id });
                          }}
                          className={`p-2 border text-left text-xs rounded-xl transition-all cursor-pointer ${
                            player1.avatar === av.id ? 'ring-3 ring-sky-500 bg-white font-extrabold border-sky-500' : 'bg-white hover:bg-stone-50 border-stone-200'
                          }`}
                        >
                          <span className="text-xl block text-center">{av.label.split(' ')[0]}</span>
                          <span className="block text-center text-[10px] text-stone-500 truncate">{av.label.split(' ')[1]}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* PLAYER 2 BOX */}
                <div className="p-5 rounded-2xl border-2 border-dashed border-rose-300 bg-rose-50/40">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs bg-rose-500 text-white font-bold px-2.5 py-1 rounded-full">ԽԱՂԱՑՈՂ 2</span>
                    <span className="text-2xl">{getAvatarLabel(player2.avatar)}</span>
                  </div>

                  <div className="mb-4">
                    <label className="block text-xs font-bold text-stone-600 mb-1.5">Անուն կամ Մականուն</label>
                    <input 
                      id="input-p2-name"
                      type="text"
                      value={player2.name}
                      onChange={(e) => setPlayer2({ ...player2, name: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-stone-300 rounded-xl focus:ring-2 focus:ring-rose-400 focus:outline-hidden font-semibold text-stone-800"
                      maxLength={15}
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-bold text-stone-600 mb-2">Ընտրիր Ավատարը</span>
                    <div className="grid grid-cols-3 gap-2">
                      {AVATARS.map(av => (
                        <button
                          key={`p2-av-${av.id}`}
                          onClick={() => {
                            playSynthSound('click');
                            setPlayer2({ ...player2, avatar: av.id });
                          }}
                          className={`p-2 border text-left text-xs rounded-xl transition-all cursor-pointer ${
                            player2.avatar === av.id ? 'ring-3 ring-rose-500 bg-white font-extrabold border-rose-500' : 'bg-white hover:bg-stone-50 border-stone-200'
                          }`}
                        >
                          <span className="text-xl block text-center">{av.label.split(' ')[0]}</span>
                          <span className="block text-center text-[10px] text-stone-500 truncate">{av.label.split(' ')[1]}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* DIFFICULTY SELECT */}
              <div className="p-5 bg-stone-50 rounded-2xl border border-stone-200 mb-8">
                <span className="block text-sm font-black text-stone-700 mb-3 flex items-center gap-1.5">
                  <Sliders size={16} /> Բարդության Աստիճան (Nivel de Dificultad)
                </span>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    id="difficulty-easy-btn"
                    onClick={() => {
                      playSynthSound('click');
                      setDifficulty('easy');
                    }}
                    className={`p-3 rounded-xl border-2 text-center text-sm font-bold transition-all cursor-pointer ${
                      difficulty === 'easy' ? 'bg-emerald-500 text-white border-emerald-600' : 'bg-white border-stone-200 hover:bg-stone-50 text-stone-600'
                    }`}
                  >
                    Հեշտ (Fácil)
                  </button>
                  <button
                    id="difficulty-medium-btn"
                    onClick={() => {
                      playSynthSound('click');
                      setDifficulty('medium');
                    }}
                    className={`p-3 rounded-xl border-2 text-center text-sm font-bold transition-all cursor-pointer ${
                      difficulty === 'medium' ? 'bg-amber-500 text-white border-amber-600' : 'bg-white border-stone-200 hover:bg-stone-50 text-stone-600'
                    }`}
                  >
                    Միջին (Medio)
                  </button>
                  <button
                    id="difficulty-hard-btn"
                    onClick={() => {
                      playSynthSound('click');
                      setDifficulty('hard');
                    }}
                    className={`p-3 rounded-xl border-2 text-center text-sm font-bold transition-all cursor-pointer ${
                      difficulty === 'hard' ? 'bg-rose-500 text-white border-rose-600' : 'bg-white border-stone-200 hover:bg-stone-50 text-stone-600'
                    }`}
                  >
                    Դժվար (Difícil)
                  </button>
                </div>
                <p className="text-[11px] text-stone-500 mt-2 text-center">
                  * Ըստ ընտրված աստիճանի՝ կառաջադրվեն համապատասխան բարդության իսպաներեն հարցեր:
                </p>
              </div>

              <div className="flex justify-between items-center">
                <button
                  id="btn-back-to-welcome"
                  onClick={() => {
                    playSynthSound('click');
                    setScreen('welcome');
                  }}
                  className="px-5 py-3 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold rounded-xl text-sm transition-colors cursor-pointer"
                >
                  Հետ
                </button>

                <button
                  id="btn-apply-setup"
                  onClick={handleApplySetup}
                  className="px-8 py-3 text-white font-black rounded-xl text-sm md:text-base flex items-center gap-2 btn-check-artistic cursor-pointer"
                >
                  Ընդունել & Ընտրել Թեման
                  <ChevronRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {/* THEME SELECT SCREEN */}
          {screen === 'theme_select' && (
            <motion.div 
              id="screen-theme-select"
              key="theme_select"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="card-main p-6 md:p-10 max-w-4xl mx-auto relative overflow-hidden"
            >
              <div className="text-center mb-8">
                <span className="text-xs bg-indigo-100 text-[#3B82F6] font-black px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block border border-blue-200">
                  Թեմայի Ընտրություն
                </span>
                <h2 className="text-2xl md:text-4xl font-black text-stone-900 leading-tight">
                  Ի՞նչ ենք խաղալու այսօր
                </h2>
                <p className="text-stone-500 text-xs md:text-sm mt-1">Ընտրիր խաղային ռեժիմներից մեկը՝ սկսելու համար</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
                
                {/* MODE 1: TIMELINE INTERACTIVE */}
                <div className="border-2 border-stone-200 hover:border-[#F59E0B] rounded-2xl p-5 bg-amber-50/10 transition-all flex flex-col justify-between group">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-4xl">⏳</span>
                      <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full border border-amber-200">
                        Պրակտիկա + Ուսում
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-stone-900 group-hover:text-[#F59E0B] transition-colors mb-2">
                      Ժամանակի մեքենա / Օրակարգ
                    </h3>
                    <p className="text-xs text-stone-600 leading-relaxed mb-4">
                      Մանրամասն ինտերակտիվ ուսումնասիրություն։ Տես ինչպես են ամենօրյա բայերը փոխվում <strong>ներկա</strong>, <strong>խոսակցական անցյալ</strong>, <strong>միանվագ</strong> և <strong>տևական անցյալ</strong> ժամանակներով։
                    </p>
                  </div>
                  <button
                    id="theme-select-timeline"
                    onClick={() => handleStartGame('timeline')}
                    className="w-full py-2.5 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer btn-primary-artistic"
                  >
                    Բացել Մեքենան
                    <ChevronRight size={14} />
                  </button>
                </div>

                {/* MODE 2: PAST QUIZ */}
                <div className="border-2 border-stone-200 hover:border-blue-400 rounded-2xl p-5 bg-blue-50/10 transition-all flex flex-col justify-between group">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-4xl">🔮</span>
                      <span className="text-[10px] bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded-full border border-blue-200">
                        Մրցակցային
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-stone-900 group-hover:text-blue-600 transition-colors mb-2">
                      Անցյալ Ժամանակներ
                    </h3>
                    <p className="text-xs text-stone-600 leading-relaxed mb-4">
                      Turn-based վիկտորինա: Ընտրիր ճիշտ տարբերակը՝ <strong>pretérito perfecto</strong>, <strong>indefinido</strong> կամ <strong>imperfecto</strong>: Յուրաքանչյուր ճիշտ պատասխան տալիս է միավոր:
                    </p>
                  </div>
                  <button
                    id="theme-select-past-quiz"
                    onClick={() => handleStartGame('past_quiz')}
                    className="w-full py-2.5 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer btn-hint-artistic"
                  >
                    Սկսել Մրցույթը
                    <ChevronRight size={14} />
                  </button>
                </div>

                {/* MODE 3: SIMON SAYS */}
                <div className="border-2 border-stone-200 hover:border-purple-400 rounded-2xl p-5 bg-purple-50/10 transition-all flex flex-col justify-between group md:col-span-2 lg:col-span-1">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-4xl">👑</span>
                      <span className="text-[10px] bg-purple-100 text-purple-800 font-bold px-2 py-0.5 rounded-full border border-purple-200">
                        Հրամայական
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-stone-900 group-hover:text-purple-600 transition-colors mb-2">
                      Սիմոնն ասում է (Imperativo)
                    </h3>
                    <p className="text-xs text-stone-600 leading-relaxed mb-4">
                      Սիմոնը տալիս է տարբեր հրամաններ։ Ճանաչի՛ր, թե ում է ուղղված հրամանը՝ <strong>tú</strong>, <strong>usted</strong>, <strong>vosotros</strong>, թե <strong>ustedes</strong>:
                    </p>
                  </div>
                  <button
                    id="theme-select-simon-says"
                    onClick={() => handleStartGame('simon_says')}
                    className="w-full py-2.5 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer btn-next-artistic"
                  >
                    Խաղալ Սիմոնի Հետ
                    <ChevronRight size={14} />
                  </button>
                </div>

                {/* MULTIPLAYER BLITZ DUEL BUZZER */}
                <div className="col-span-1 md:col-span-2 lg:col-span-3 border-4 border-dashed border-rose-300 rounded-2xl p-5 md:p-6 bg-rose-50/30 flex flex-col md:flex-row items-center justify-between gap-4 mt-2">
                  <div className="text-left">
                    <span className="text-xs bg-rose-500 text-white font-bold px-2.5 py-0.5 rounded-full mr-2 inline-block">
                      ԱՄԵՆԱԱԿՏԻՎԸ
                    </span>
                    <h3 className="text-xl font-extrabold text-stone-900 mt-1">
                      Բախում Բլից Դուելում (Buzzer Duel) ⚡
                    </h3>
                    <p className="text-xs text-stone-600 max-w-2xl mt-1 leading-relaxed">
                      Երկու խաղացողները կռվում են կողք կողքի ստեղնաշարով կամ էկրանով։ Հարցը հայտնվելուն պես խաղացողները պետք է շտապ սեղմեն իրենց կոճակը (Խաղացող 1՝ <kbd className="bg-sky-100 border border-sky-300 px-1 py-0.5 rounded text-[10px] font-bold">A</kbd>, Խաղացող 2՝ <kbd className="bg-rose-100 border border-rose-300 px-1 py-0.5 rounded text-[10px] font-bold">L</kbd>) և 20 վայրկյանում տան ճիշտ պատասխանը։
                    </p>
                  </div>
                  <button
                    id="theme-select-blitz-duel"
                    onClick={() => handleStartGame('blitz_duel')}
                    className="py-3 px-6 text-white rounded-xl font-black text-sm whitespace-nowrap cursor-pointer inline-flex items-center gap-1.5 self-stretch md:self-auto justify-center btn-primary-artistic"
                  >
                    Սկսել Դուելը
                    <Zap size={16} />
                  </button>
                </div>

              </div>

              <div className="flex justify-start">
                <button
                  id="theme-select-back-to-setup"
                  onClick={() => {
                    playSynthSound('click');
                    setScreen('setup');
                  }}
                  className="px-5 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold rounded-xl text-xs transition-colors cursor-pointer"
                >
                  Հետ
                </button>
              </div>
            </motion.div>
          )}

          {/* PLAYING SCREEN */}
          {screen === 'playing' && (
            <motion.div 
              id="screen-playing"
              key="playing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              
              {/* Scoreboard Widget */}
              <div className="grid grid-cols-2 gap-4 bg-transparent p-0 border-0">
                {/* Player 1 Badge */}
                <div className={`p-3 transition-all score-bubble duration-200 flex items-center justify-between ${
                  activePlayerTurn === 1 && gameMode !== 'blitz_duel' 
                  ? 'ring-3 ring-sky-450 scale-[1.03]' 
                  : 'opacity-85'
                }`}>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{getAvatarLabel(player1.avatar)}</span>
                    <div>
                      <span className="font-extrabold text-sm text-stone-800 block truncate max-w-[100px] md:max-w-[150px]">{player1.name}</span>
                      <span className="text-[10px] bg-sky-100 text-[#3B82F6] font-bold px-1.5 py-0.2 rounded-full border border-blue-200">Խաղացող 1</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-stone-500 block">Միավոր</span>
                    <span className="text-xl font-black text-[#3B82F6]">{player1.score}</span>
                  </div>
                </div>

                {/* Player 2 Badge */}
                <div className={`p-3 transition-all score-bubble-red duration-200 flex items-center justify-between ${
                  activePlayerTurn === 2 && gameMode !== 'blitz_duel' 
                  ? 'ring-3 ring-rose-455 scale-[1.03]' 
                  : 'opacity-85'
                }`}>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{getAvatarLabel(player2.avatar)}</span>
                    <div>
                      <span className="font-extrabold text-sm text-stone-800 block truncate max-w-[100px] md:max-w-[150px]">{player2.name}</span>
                      <span className="text-[10px] bg-rose-100 text-rose-800 font-bold px-1.5 py-0.2 rounded-full border border-rose-200">Խաղացող 2</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-stone-500 block">Միավոր</span>
                    <span className="text-xl font-black text-rose-600">{player2.score}</span>
                  </div>
                </div>
              </div>

              {/* ACTIVE TURN HUD TYPE (Not for Blitz) */}
              {gameMode !== 'blitz_duel' && gameMode !== 'timeline' && (
                <div className={`p-2 rounded-xl text-center text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1 bg-white border border-stone-200 shadow-sm ${
                  activePlayerTurn === 1 ? 'text-sky-600' : 'text-rose-600'
                }`}>
                  <UserCheck size={14} />
                  Հերթը պատկանում է՝ {activePlayerTurn === 1 ? player1.name : player2.name}-ին
                </div>
              )}

              {/* GAME VIEWPORT */}

              {/* ----------------- MODE 1: TIMELINE INTERACTIVE ----------------- */}
              {gameMode === 'timeline' && (
                <div className="grid lg:grid-cols-12 gap-6">
                  {/* Left Side: Verbs list */}
                  <div className="lg:col-span-4 bg-white rounded-2xl p-4 shadow-sm border border-stone-200">
                    <h3 className="text-stone-700 font-bold text-xs uppercase tracking-wider mb-3 flex items-center gap-1">
                      <Bookmark size={14} className="text-amber-500" />
                      Ընտրի՛ր ամենօրյա բայ
                    </h3>
                    <div className="space-y-2">
                      {verbsData.map((v) => (
                        <button
                          key={`verb-item-${v.verb}`}
                          onClick={() => {
                            playSynthSound('click');
                            setActiveExplorerVerb(v);
                          }}
                          className={`w-full p-3 rounded-xl border text-left font-bold transition-all text-sm flex items-center justify-between cursor-pointer ${
                            activeExplorerVerb.verb === v.verb 
                            ? 'bg-amber-100 text-amber-900 border-amber-300 ring-2 ring-amber-200' 
                            : 'bg-stone-50 text-stone-700 hover:bg-stone-100 border-stone-200'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span>{v.emoji}</span>
                            <span>{v.verb}</span>
                          </span>
                          <span className="text-xs text-stone-500 font-medium">{v.meaning}</span>
                        </button>
                      ))}
                    </div>

                    <div className="mt-6 bg-amber-50 rounded-xl p-3 text-stone-700 border border-amber-200">
                      <span className="text-xs font-bold text-amber-800 flex items-center gap-1 mb-1">
                        <Info size={12} /> Instructions / Ցուցում
                      </span>
                      <p className="text-[10.5px] leading-relaxed text-amber-900">
                        Ընտրիր բայը, այնուհետև աջ կողմում սեղմիր յուրաքանչյուր ժամանակային փուլի վրա՝ տեսնելու համար համապատասխան նախադասությունն ու օգտագործման կանոնը։
                      </p>
                    </div>
                  </div>

                  {/* Right Side: Timeline Visualization */}
                  <div className="lg:col-span-8 card-main p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-2">
                          <span className="text-3xl">{activeExplorerVerb.emoji}</span>
                          <div>
                            <h3 className="text-xl font-black text-stone-900">{activeExplorerVerb.verb}</h3>
                            <p className="text-xs text-stone-500">{activeExplorerVerb.meaning}</p>
                          </div>
                        </div>
                        <span className="text-2xl font-bold bg-amber-100 border border-amber-300 py-1 px-3 rounded-full text-amber-800">
                          ⏳ Ժամանակացույց
                        </span>
                      </div>

                      {/* Interactive Era selector */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6 border-b border-stone-100 pb-4">
                        <button
                          onClick={() => {
                            playSynthSound('click');
                            setActiveExplorerTense('presente');
                          }}
                          className={`p-2.5 rounded-lg border text-xs font-bold transition-all text-center cursor-pointer ${
                            activeExplorerTense === 'presente'
                            ? 'bg-emerald-500 text-white border-emerald-600'
                            : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                          }`}
                        >
                          Presente
                          <span className="block text-[8.5px] opacity-80 font-normal">Սովորաբար օրակարգ</span>
                        </button>

                        <button
                          onClick={() => {
                            playSynthSound('click');
                            setActiveExplorerTense('perfecto');
                          }}
                          className={`p-2.5 rounded-lg border text-xs font-bold transition-all text-center cursor-pointer ${
                            activeExplorerTense === 'perfecto'
                            ? 'bg-blue-500 text-white border-blue-600'
                            : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                          }`}
                        >
                          Pretérito Perfecto
                          <span className="block text-[8.5px] opacity-80 font-normal">Այսօր / Խոսակցական</span>
                        </button>

                        <button
                          onClick={() => {
                            playSynthSound('click');
                            setActiveExplorerTense('indefinido');
                          }}
                          className={`p-2.5 rounded-lg border text-xs font-bold transition-all text-center cursor-pointer ${
                            activeExplorerTense === 'indefinido'
                            ? 'bg-orange-500 text-white border-orange-600'
                            : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                          }`}
                        >
                          Pretérito Indefinido
                          <span className="block text-[8.5px] opacity-80 font-normal">Միանվագ / Կոնկրետ</span>
                        </button>

                        <button
                          onClick={() => {
                            playSynthSound('click');
                            setActiveExplorerTense('imperfecto');
                          }}
                          className={`p-2.5 rounded-lg border text-xs font-bold transition-all text-center cursor-pointer ${
                            activeExplorerTense === 'imperfecto'
                            ? 'bg-indigo-500 text-white border-indigo-600'
                            : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                          }`}
                        >
                          Pretérito Imperfecto
                          <span className="block text-[8.5px] opacity-80 font-normal">Տևական / Սովորություն</span>
                        </button>
                      </div>

                      {/* Display active card content */}
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`${activeExplorerVerb.verb}-${activeExplorerTense}`}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          className="bg-stone-50/50 rounded-xl p-4 md:p-6 border border-stone-200 space-y-4 shadow-xs"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold uppercase tracking-widest text-stone-500">
                              Ժամանակաձև՝ {activeExplorerTense.toUpperCase()}
                            </span>
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider text-white ${
                              activeExplorerTense === 'presente' ? 'bg-emerald-500' :
                              activeExplorerTense === 'perfecto' ? 'bg-blue-500' :
                              activeExplorerTense === 'indefinido' ? 'bg-orange-500' : 'bg-indigo-500'
                            }`}>
                              {activeExplorerTense === 'presente' ? 'Ներկա' :
                               activeExplorerTense === 'perfecto' ? 'Կիսակատար' :
                               activeExplorerTense === 'indefinido' ? 'Միանվագ' : 'Անկատար'}
                            </span>
                          </div>

                          <div className="py-2">
                            <h4 className="text-xl md:text-2xl font-black text-indigo-950 border-l-4 border-indigo-500 pl-3 leading-tight select-all">
                              {activeExplorerVerb.timeline[activeExplorerTense].sentence}
                            </h4>
                            <p className="text-sm text-stone-600 mt-2 font-semibold">
                              🇦🇲 {activeExplorerVerb.timeline[activeExplorerTense].translation}
                            </p>
                          </div>

                          <div className="bg-white p-3.5 rounded-lg border border-stone-200/80 text-xs text-stone-700 leading-relaxed">
                            <strong className="text-indigo-950 block mb-1">Բացատրություն և Կանոն․</strong>
                            {activeExplorerVerb.timeline[activeExplorerTense].desc}
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    <div className="mt-8 pt-4 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="text-left text-xs text-stone-500">
                        * Այս ռեժիմը նախատեսված է ուսուցման համար:
                      </div>
                      <div className="flex gap-2 w-full sm:w-auto">
                        <button
                          id="timeline-to-themes-btn"
                          onClick={() => {
                            playSynthSound('click');
                            setScreen('theme_select');
                          }}
                          className="w-full sm:w-auto px-6 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold rounded-xl text-xs transition-colors cursor-pointer text-center"
                        >
                          Ընտրել այլ թեմա
                        </button>
                        <button
                          id="timeline-to-quiz-btn"
                          onClick={() => handleStartGame('past_quiz')}
                          className="w-full sm:w-auto px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer text-center flex items-center justify-center gap-1 shadow-md"
                        >
                          Անցնել Թեստին
                          <Sparkles size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ----------------- MODE 2: PAST QUIZ & MODE 3: SIMON SAYS ----------------- */}
              {(gameMode === 'past_quiz' || gameMode === 'simon_says') && (
                <div className="max-w-3xl mx-auto">
                  <div className="card-main p-5 md:p-8 relative">
                    
                    {/* Header bar */}
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-xs bg-stone-100 border border-stone-200 text-stone-600 font-black px-2.5 py-1 rounded-full uppercase">
                        Հարց {currentQuestionIndex + 1} / {gameMode === 'past_quiz' ? '6' : '6'}
                      </span>
                      
                      <div className="flex items-center gap-1.5 text-xs text-stone-500 font-bold bg-amber-50 px-2 py-1 rounded-lg border border-amber-200 text-amber-800">
                        <Star size={13} fill="currentColor" />
                        <span>Բարդություն`</span>
                        <span className="capitalize">{
                          (gameMode === 'past_quiz' ? currentPastQuestion.difficulty : currentSimonQuestion.difficulty) === 'easy' ? 'Հեշտ' :
                          (gameMode === 'past_quiz' ? currentPastQuestion.difficulty : currentSimonQuestion.difficulty) === 'medium' ? 'Միջին' : 'Դժվար'
                        }</span>
                      </div>
                    </div>

                    {/* Question Card */}
                    <div className="bg-linear-to-r from-amber-500/10 to-indigo-500/5 border-2 border-dashed border-stone-200 rounded-2xl p-6 mb-6 text-center relative overflow-hidden">
                      {gameMode === 'simon_says' && (
                        <div className="mb-2">
                          <span className="text-4xl block animate-pulse">👑</span>
                          <span className="text-[11px] bg-purple-100 text-purple-800 font-black px-2 py-0.5 rounded-md uppercase tracking-wide">
                            Simón dice! (Սիմոնն ասում է)
                          </span>
                        </div>
                      )}

                      {gameMode === 'past_quiz' && (
                        <div className="mb-3 flex justify-center">
                          <span className="text-[10px] md:text-xs bg-indigo-50 text-indigo-700 font-black px-3 py-1 rounded-full border border-indigo-200 uppercase tracking-wide inline-flex items-center gap-1.5 shadow-xs">
                            <span>⏳ Ժամանակաձև`</span>
                            <span className="font-bold text-stone-900 bg-white px-2 py-0.5 rounded-md shadow-2xs border border-indigo-100 font-mono">
                              {getTenseLabel(currentPastQuestion.correctAnswer).spanish}
                            </span>
                            <span className="text-stone-300">|</span>
                            <span className="text-indigo-600 font-medium">
                              {getTenseLabel(currentPastQuestion.correctAnswer).armenian}
                            </span>
                          </span>
                        </div>
                      )}

                      <h3 className="text-xl md:text-2xl font-black text-indigo-950 mb-2 leading-relaxed tracking-tight select-all">
                        {gameMode === 'past_quiz' ? currentPastQuestion.sentence : currentSimonQuestion.command}
                      </h3>
                      <p className="text-xs md:text-sm text-stone-500 italic">
                        🇦🇲 {gameMode === 'past_quiz' ? currentPastQuestion.translation : currentSimonQuestion.meaning}
                      </p>

                      {/* Sparkle animations placeholder */}
                      {particleTrigger && (
                        <div className="absolute inset-0 bg-emerald-500/10 flex items-center justify-center animate-ping pointer-events-none">
                          <Sparkle size={48} className="text-emerald-500 animate-spin" />
                        </div>
                      )}
                    </div>

                    {/* Options selection */}
                    <div className="grid sm:grid-cols-2 gap-3 mb-6">
                      {(gameMode === 'past_quiz' ? currentPastQuestion.options : currentSimonQuestion.options).map((opt) => {
                        const isSelected = selectedOption === opt;
                        const isCorrectAnswer = opt === (gameMode === 'past_quiz' ? currentPastQuestion.correctAnswer : currentSimonQuestion.correctAnswer);
                        
                        let optStyleClass = "bg-white hover:bg-stone-50 border-stone-300 text-stone-800";
                        if (isSelected && !isAnswerChecked) {
                          optStyleClass = "bg-amber-50 border-amber-500 ring-3 ring-amber-300 text-amber-900 font-extrabold scale-101";
                        } else if (isAnswerChecked) {
                          if (isCorrectAnswer) {
                            optStyleClass = "bg-emerald-100 border-emerald-500 ring-2 ring-emerald-300 text-emerald-900 font-black";
                          } else if (isSelected) {
                            optStyleClass = "bg-rose-100 border-rose-500 ring-2 ring-rose-300 text-rose-900 line-through";
                          } else {
                            optStyleClass = "bg-stone-50 border-stone-200 text-stone-400 opacity-60";
                          }
                        }

                        return (
                          <button
                            key={`option-${opt}`}
                            onClick={() => {
                              if (isAnswerChecked) return;
                              playSynthSound('click');
                              setSelectedOption(opt);
                            }}
                            disabled={isAnswerChecked}
                            className={`p-4 rounded-xl border-2 text-left text-sm md:text-base transition-all font-bold flex items-center justify-between cursor-pointer ${optStyleClass}`}
                          >
                            <span>{opt}</span>
                            {isAnswerChecked && isCorrectAnswer && <CheckCircle size={18} className="text-emerald-600 shrink-0" />}
                            {isAnswerChecked && isSelected && !isCorrectAnswer && <XCircle size={18} className="text-rose-600 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>

                    {/* Hint Box (if visible) */}
                    <AnimatePresence>
                      {showHint && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="bg-amber-50 border border-amber-300 rounded-xl p-4 text-xs md:text-sm text-amber-900 mb-6 overflow-hidden flex items-start gap-2"
                        >
                          <HelpCircle className="text-amber-500 shrink-0 mt-0.5" size={16} />
                          <div>
                            <strong className="block mb-0.5">🇦🇲 Հուշում (Pista):</strong>
                            {gameMode === 'past_quiz' ? currentPastQuestion.hint : currentSimonQuestion.hint}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Explanation Box (Visible after check) */}
                    <AnimatePresence>
                      {isAnswerChecked && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`rounded-xl p-4 text-xs md:text-sm border mb-6 ${
                            isAnswerCorrect 
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-900' 
                            : 'bg-rose-50 border-rose-200 text-rose-900'
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-1.5">
                            {isAnswerCorrect ? (
                              <Smile className="text-emerald-500" size={18} />
                            ) : (
                              <AlertCircle className="text-rose-500" size={18} />
                            )}
                            <strong className="text-base">
                              {isAnswerCorrect ? 'Ճիշտ է՛ (¡Excelente!)' : 'Սխալ վերջավորություն (¡Cuidado!)'}
                            </strong>
                          </div>
                          <p className="leading-relaxed">
                            {gameMode === 'past_quiz' ? currentPastQuestion.explanation : currentSimonQuestion.explanation}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Controller Buttons */}
                    <div className="pt-4 border-t border-stone-100 flex flex-wrap gap-2 justify-between items-center">
                      <div>
                        <button
                          id="btn-hint"
                          onClick={() => {
                            playSynthSound('click');
                            setShowHint(!showHint);
                          }}
                          disabled={isAnswerChecked}
                          className="px-4 py-2.5 rounded-xl text-white text-xs font-bold transition-transform disabled:opacity-40 select-none cursor-pointer inline-flex items-center gap-1.5 btn-hint-artistic font-montserrat"
                        >
                          <HelpCircle size={14} />
                          Հուշում
                        </button>
                      </div>

                      <div className="flex gap-2">
                        {!isAnswerChecked ? (
                          <button
                            id="btn-check"
                            onClick={handleCheckAnswer}
                            disabled={!selectedOption}
                            className={`px-6 py-2.5 rounded-xl font-black text-xs md:text-sm select-none cursor-pointer font-montserrat ${
                              selectedOption 
                              ? 'text-white hover:scale-102 btn-check-artistic' 
                              : 'bg-stone-100 text-stone-400 border border-stone-200 cursor-not-allowed'
                            }`}
                          >
                            Ստուգել
                          </button>
                        ) : (
                          <button
                            id="btn-next-question"
                            onClick={handleNextQuestion}
                            className="px-6 py-2.5 text-white font-black text-xs md:text-sm rounded-xl transition-all hover:scale-102 select-none cursor-pointer flex items-center gap-1 btn-next-artistic font-montserrat"
                          >
                            Հաջորդ հարցը
                            <ArrowRight size={14} />
                          </button>
                        )}
                        
                        <button
                          id="btn-select-theme-playing"
                          onClick={() => {
                            playSynthSound('click');
                            setScreen('theme_select');
                          }}
                          className="px-4 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold rounded-xl text-xs transition-colors select-none cursor-pointer font-montserrat"
                        >
                          Ընտրել թեման
                        </button>
                      </div>

                    </div>

                  </div>
                </div>
              )}

              {/* ----------------- MODE 4: BLITZ DUEL BUZZER GAME ----------------- */}
              {gameMode === 'blitz_duel' && (
                <div className="max-w-4xl mx-auto space-y-6">
                  
                  {/* Instructions banner */}
                  <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 text-center text-xs text-rose-900 flex items-center justify-center gap-2">
                    <Zap className="text-rose-500 animate-bounce shrink-0" size={16} />
                    <span>
                      <strong>Ինչպե՞ս խաղալ․</strong> Հենց հարցը հայտնվի, առաջինը սեղմեք ձեր Buzzer կոճակը։ 
                      Խաղացող 1-ը սեղմում է <strong className="bg-sky-100 border border-sky-300 px-1.5 py-0.5 rounded text-sky-800">A</strong> ստեղնը, 
                      Խաղացող 2-ը՝ <strong className="bg-rose-100 border border-rose-300 px-1.5 py-0.5 rounded text-rose-800">L</strong> ստեղնը։
                    </span>
                  </div>

                  {/* Active Question Panel */}
                  <div className="card-main p-6 md:p-8 relative">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-xs bg-rose-100 text-rose-800 font-black px-2.5 py-1 rounded-full uppercase">
                        ԴՈՒԵԼ ՀԱՐՑ {currentQuestionIndex + 1} / 8
                      </span>
                      <span className="text-xs text-stone-500 font-extrabold flex items-center gap-1">
                        <Star size={12} className="text-yellow-500" />
                        Բլից Խառը Ռեժիմ
                      </span>
                    </div>

                    <div className="bg-stone-900 text-white rounded-2xl p-6 mb-6 text-center relative min-h-[140px] flex flex-col justify-center">
                      <p className="text-[10px] text-zinc-400 font-black tracking-widest uppercase mb-1">
                        ԻՍՊԱՆԵՐԵՆ ԱՌԱՋԱԴՐԱՆՔ
                      </p>
                      
                      {/* Render prompt */}
                      <p className="text-xs text-amber-400 mb-2 font-bold leading-relaxed">
                        {currentBlitzQuestion.type === 'past' ? 'Ընտրի՛ր ճիշտ անցյալ ժամանակաձևը' : 'Ի՞նչ դեմքով է տրված հրամանը'}
                      </p>

                      {currentBlitzQuestion.type === 'past' && (
                        <div className="mb-3 flex justify-center">
                          <span className="text-[10px] bg-stone-800 text-stone-200 font-black px-3 py-1 rounded-full border border-stone-700 uppercase tracking-wide inline-flex items-center gap-1.5 shadow-sm">
                            <span>⏳ Ժամանակաձև`</span>
                            <span className="font-bold text-amber-400 bg-stone-950 px-2 py-0.5 rounded-md border border-stone-800 font-mono">
                              {getTenseLabel((currentBlitzQuestion as QuizQuestion).correctAnswer).spanish}
                            </span>
                            <span className="text-stone-600">|</span>
                            <span className="text-zinc-300 font-medium">
                              {getTenseLabel((currentBlitzQuestion as QuizQuestion).correctAnswer).armenian}
                            </span>
                          </span>
                        </div>
                      )}

                      <h3 className="text-lg md:text-2xl font-black mb-3 text-stone-100 leading-relaxed max-w-xl mx-auto select-all">
                        {currentBlitzQuestion.type === 'past' 
                          ? (currentBlitzQuestion as QuizQuestion).sentence 
                          : (currentBlitzQuestion as SimonSaysQuestion).command
                        }
                      </h3>

                      <p className="text-xs text-stone-400 italic">
                        🇦🇲 {currentBlitzQuestion.type === 'past' 
                          ? (currentBlitzQuestion as QuizQuestion).translation 
                          : (currentBlitzQuestion as SimonSaysQuestion).meaning
                        }
                      </p>
                    </div>

                    {/* TWO INTERACTIVE PHONE / TOUCH BUZZERS */}
                    {blitzBuzzedPlayer === null && (
                      <div className="space-y-4 mb-6">
                        {/* Notice for players */}
                        <div className="text-center">
                          <span className="bg-amber-400 text-stone-950 font-black px-4 py-2 rounded-xl text-xs tracking-wider uppercase inline-flex items-center gap-1.5 animate-pulse shadow-md">
                            <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping" />
                            🚨 ՍՊԱՍՈՒՄ Է ԲԱԶԵՐԻՆ (A / L) 🚨
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <button
                            onClick={() => triggerBlitzBuzz(1)}
                            className="py-8 bg-sky-500 hover:bg-sky-600 active:scale-95 text-white font-black text-sm md:text-base border-b-6 border-sky-700 rounded-2xl shadow-lg transition-all flex flex-col items-center justify-center gap-2 cursor-pointer animate-pulse ring-4 ring-sky-300"
                          >
                            <Gamepad2 size={28} className="animate-bounce" />
                            <span>{player1.name} ԲԱԶԵՐ</span>
                            <span className="text-[10px] bg-sky-600/50 px-2 py-0.5 rounded font-normal uppercase tracking-wider">Սեղմի՛ր Բլիցի համար</span>
                            <kbd className="hidden md:inline-block bg-sky-700 text-xs px-2 py-0.5 rounded border border-sky-400 font-normal mt-1">Keyboard: A</kbd>
                          </button>
                          
                          <button
                            onClick={() => triggerBlitzBuzz(2)}
                            className="py-8 bg-rose-500 hover:bg-rose-600 active:scale-95 text-white font-black text-sm md:text-base border-b-6 border-rose-700 rounded-2xl shadow-lg transition-all flex flex-col items-center justify-center gap-2 cursor-pointer animate-pulse ring-4 ring-rose-300"
                          >
                            <Gamepad2 size={28} className="animate-bounce" />
                            <span>{player2.name} ԲԱԶԵՐ</span>
                            <span className="text-[10px] bg-rose-600/50 px-2 py-0.5 rounded font-normal uppercase tracking-wider">Սեղմի՛ր Բլիցի համար</span>
                            <kbd className="hidden md:inline-block bg-rose-700 text-xs px-2 py-0.5 rounded border border-rose-400 font-normal mt-1">Keyboard: L</kbd>
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Active answer session for the buzzed player */}
                    {blitzBuzzedPlayer !== null && (
                      <div className={`p-4 md:p-6 rounded-2xl border-3 mb-6 transition-all ${
                        blitzBuzzedPlayer === 1 ? 'border-sky-500 bg-sky-50/20' : 'border-rose-500 bg-rose-50/20'
                      }`}>
                        <div className="flex justify-between items-center mb-4">
                          <span className={`px-3 py-1 text-xs font-black rounded-full uppercase text-white ${
                            blitzBuzzedPlayer === 1 ? 'bg-sky-500' : 'bg-rose-500'
                          }`}>
                            ⚡ Պատասխանում է՝ {blitzBuzzedPlayer === 1 ? player1.name : player2.name}
                          </span>

                          <div className="flex items-center gap-1.5 text-rose-600 font-black animate-pulse text-base">
                            <Hourglass size={18} className="animate-spin" />
                            <span>{blitzTimer} վրկ</span>
                          </div>
                        </div>

                        {/* Rendering options */}
                        <div className="grid sm:grid-cols-2 gap-3">
                          {currentBlitzQuestion.options.map((opt) => {
                            const isSelected = blitzSelectedOption === opt;
                            const isCorrectAnswer = opt === currentBlitzQuestion.correctAnswer;
                            
                            let optStyle = "bg-white hover:bg-stone-50 border-stone-300 text-stone-800";
                            
                            if (blitzDuelAnswered) {
                              if (isCorrectAnswer) {
                                optStyle = "bg-emerald-100 border-emerald-500 text-emerald-950 font-black ring-3 ring-emerald-300";
                              } else if (isSelected) {
                                optStyle = "bg-rose-100 border-rose-500 text-rose-950 font-bold max-scale-98 line-through";
                              } else {
                                optStyle = "bg-stone-50 border-stone-100 text-stone-400 opacity-50";
                              }
                            } else {
                              optStyle = "cursor-pointer hover:border-indigo-400 hover:bg-indigo-50/10";
                            }

                            return (
                              <button
                                key={`blitz-opt-${opt}`}
                                onClick={() => handleBlitzAnswerCheck(opt)}
                                disabled={blitzDuelAnswered}
                                className={`p-4 rounded-xl border-2 text-left text-sm md:text-base transition-all font-bold flex items-center justify-between focus:outline-hidden ${optStyle}`}
                              >
                                <span>{opt}</span>
                                {blitzDuelAnswered && isCorrectAnswer && <CheckCircle size={18} className="text-emerald-600" />}
                                {blitzDuelAnswered && isSelected && !isCorrectAnswer && <XCircle size={18} className="text-rose-600" />}
                              </button>
                            );
                          })}
                        </div>

                        {/* Feedback explanations */}
                        <AnimatePresence>
                          {blitzDuelAnswered && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              className="mt-4 p-4 rounded-xl border bg-stone-50 text-stone-700 text-xs md:text-sm whitespace-pre-line"
                            >
                              <strong className="block text-stone-900 mb-1">Բացատրություն (Explicación):</strong>
                              {currentBlitzQuestion.explanation}
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* Next Actions */}
                        {blitzDuelAnswered && (
                          <div className="mt-6 pt-4 border-t border-[#3B82F6]/20 text-right">
                            <button
                              id="blitz-next-btn"
                              onClick={handleNextQuestion}
                              className="px-6 py-2.5 text-white font-black text-xs md:text-sm rounded-xl inline-flex items-center gap-1.5 cursor-pointer btn-next-artistic font-montserrat"
                            >
                              Հաջորդ հարցը
                              <ChevronRight size={16} />
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Cancel Game / Back */}
                    <div className="pt-4 border-t border-stone-100 flex justify-between items-center text-xs text-stone-500">
                      <span>* Բլիցում ճիշտ պատասխանը տալիս է +20 միավոր, սխալը՝ -10 միավոր։</span>
                      <button
                        id="blitz-quit-btn"
                        onClick={() => {
                          playSynthSound('click');
                          setScreen('theme_select');
                        }}
                        className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold rounded-lg transition-colors cursor-pointer"
                      >
                        Փոխել ռեժիմը
                      </button>
                    </div>

                  </div>
                </div>
              )}

            </motion.div>
          )}

          {/* GAME OVER / RESULTS */}
          {screen === 'game_over' && (
            <motion.div 
              id="screen-game-over"
              key="game_over"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="card-main p-6 md:p-12 text-center max-w-2xl mx-auto"
            >
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <Trophy size={96} className="text-amber-500 animate-pulse stroke-[1.5]" />
                  <span className="absolute -top-3 -right-3 text-4xl animate-bounce">✨</span>
                </div>
              </div>

              <h2 className="text-3xl md:text-4xl font-black text-stone-900 mb-2">
                Խաղն Ավարտվեց՛
              </h2>
              <p className="text-sm text-stone-500 mb-8 uppercase tracking-widest font-black">
                ¡Gran Juego! (Հրաշալի Խաղ էր)
              </p>

              {/* Score Display Breakdown */}
              <div className="grid grid-cols-2 gap-4 max-w-md mx-auto mb-8">
                
                {/* Player 1 summary */}
                <div className={`p-5 rounded-2xl border-2 ${
                  player1.score >= player2.score ? 'border-sky-500 bg-sky-50' : 'border-stone-100 bg-stone-50/50'
                }`}>
                  <span className="text-3xl block mb-2">{getAvatarLabel(player1.avatar)}</span>
                  <span className="font-extrabold text-stone-800 block truncate text-base">{player1.name}</span>
                  <span className="text-xs text-stone-500 block mb-2">Միավորներ</span>
                  <span className="text-3xl font-black text-sky-600">{player1.score}</span>
                  {player1.score >= player2.score && (
                    <span className="mt-2 block text-[10px] bg-sky-500 text-white font-extrabold px-2 py-0.5 rounded-full uppercase">
                      🎉 Հաղթող
                    </span>
                  )}
                </div>

                {/* Player 2 summary */}
                <div className={`p-5 rounded-2xl border-2 ${
                  player2.score >= player1.score ? 'border-rose-500 bg-rose-50' : 'border-stone-100 bg-stone-50/50'
                }`}>
                  <span className="text-3xl block mb-2">{getAvatarLabel(player2.avatar)}</span>
                  <span className="font-extrabold text-stone-800 block truncate text-base">{player2.name}</span>
                  <span className="text-xs text-stone-500 block mb-2">Միավորներ</span>
                  <span className="text-3xl font-black text-rose-600">{player2.score}</span>
                  {player2.score >= player1.score && (
                    <span className="mt-2 block text-[10px] bg-rose-500 text-white font-extrabold px-2 py-0.5 rounded-full uppercase">
                      🎉 Հաղթող
                    </span>
                  )}
                </div>

              </div>

              {/* Dynamic message based on who won */}
              <div className="bg-stone-50 rounded-xl p-4 border border-stone-200 text-stone-800 text-xs md:text-sm leading-relaxed max-w-md mx-auto mb-8">
                {player1.score === player2.score ? (
                  <strong className="text-stone-900 block">🤝 Ոչ-ոքի (¡Empate!): Դուք երկուսդ էլ փայլուն գիտեք իսպաներենի քերականությունը:</strong>
                ) : player1.score > player2.score ? (
                  <span className="block">🌟 <strong>Շնորհավորո՛ւմ ենք, {player1.name}:</strong> Դու այսօր իսպաներենի տիրակալն ես:</span>
                ) : (
                  <span className="block">🌟 <strong>Շնորհավորո՛ւմ ենք, {player2.name}:</strong> Դու այսօր իսպաներենի տիրակալն ես:</span>
                )}
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <button
                  id="game-over-to-themes-btn"
                  onClick={() => {
                    playSynthSound('click');
                    setScreen('theme_select');
                  }}
                  className="w-full py-3 text-white rounded-xl font-bold text-sm transition-transform cursor-pointer btn-next-artistic font-montserrat"
                >
                  Խաղալ այլ ռեժիմ
                </button>
                <button
                  id="game-over-try-again-btn"
                  onClick={() => handleStartGame(gameMode)}
                  className="w-full py-3 text-white rounded-xl font-extrabold text-sm transition-transform cursor-pointer flex items-center justify-center gap-1.5 btn-primary-artistic font-montserrat"
                >
                  <RotateCcw size={16} />
                  Կրկին փորձել նույնը
                </button>
              </div>

              <button
                id="btn-restart-from-zero"
                onClick={handleRestartAll}
                className="mt-6 text-stone-400 hover:text-stone-600 text-xs font-semibold underline block mx-auto cursor-pointer"
              >
                Սկսել նորից՝ նոր անուններով
              </button>

            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Subtle Game Footer */}
      <footer className="mt-12 text-center text-[11px] text-stone-400 select-none pb-6">
        <p>Իսպաներենի ինտերակտիվ դասավանդման հարթակ երեխաների համար (A1-A2)</p>
        <p className="mt-1">Յուրացրե՛ք الماضي, Imperativo, Futuro-ն խաղերի միջոցով</p>
      </footer>

    </div>
  );
}

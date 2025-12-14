import React, { useState } from 'react';
import { 
  MessageSquare, 
  ShieldAlert, 
  Frown, 
  Info, 
  Award, 
  User, 
  FileText, 
  Lock, 
  Hourglass, 
  ChevronRight, 
  ChevronLeft, 
  BookOpen, 
  CheckCircle,
  RotateCcw,
  Trophy
} from 'lucide-react';

const SalesMasterclass = () => {
  const [currentView, setCurrentView] = useState('intro'); // intro, learn, quiz
  const [currentSlide, setCurrentSlide] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizStep, setQuizStep] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);

  const objections = [
    {
      id: 1,
      title: "Unspoken Objections",
      icon: <MessageSquare size={48} className="text-blue-500" />,
      description: "The customer has concerns but remains silent and doesn't voice them.",
      strategy: "Let them talk more. Ask open-ended questions (Who, What, Where, When, Why, How). Listen intently to draw out the real issue.",
      quote: "The more a prospect answers your questions, the more likely they will tell you what is holding them back."
    },
    {
      id: 2,
      title: "Excuses",
      icon: <ShieldAlert size={48} className="text-orange-500" />,
      description: "Instinctive reactions like 'I can't afford it' or 'We aren't interested'. usually not personal.",
      strategy: "Nod, smile, and agree. Use the 'Feel, Felt, Found' approach: 'That's alright, most people felt the same way, but they found that...'",
      quote: "Excuses are just scaffolding; ask the right question and they fall away."
    },
    {
      id: 3,
      title: "Malicious Objections",
      icon: <Frown size={48} className="text-red-500" />,
      description: "Unhappy or angry individuals taking out their frustration on you.",
      strategy: "Don't take it personally. Stay calm, confident, and polite. Pivot by asking questions about their future plans to regain control.",
      quote: "You are not the target. Your job is to remain a professional."
    },
    {
      id: 4,
      title: "Request for Information",
      icon: <Info size={48} className="text-indigo-500" />,
      description: "Asking about results or benefits. The BEST type of objection.",
      strategy: "Answer thoroughly! This signals they are interested. You are in an excellent position to close.",
      quote: "When they ask for info, you are moving into field position to score."
    },
    {
      id: 5,
      title: "Show-off Objections",
      icon: <Award size={48} className="text-yellow-500" />,
      description: "Prospect tries to demonstrate how much they already know about your product/industry.",
      strategy: "Flattery. Be impressed. Say 'Wow, you know a lot about this!' Make them feel important.",
      quote: "When you make a prospect feel important, they warm up to you."
    },
    {
      id: 6,
      title: "Subjective Objections",
      icon: <User size={48} className="text-purple-500" />,
      description: "Personal criticism directed at you. Often a sign you are talking too much about yourself.",
      strategy: "Shift focus back to the customer. Ask questions about them and listen closely.",
      quote: "Make the customer the center of attention."
    },
    {
      id: 7,
      title: "Objective Objections",
      icon: <FileText size={48} className="text-teal-500" />,
      description: "Factual questions about the product's claims (e.g., 'How does this work?').",
      strategy: "Provide proof and reassurance. They are often ready to buy but need validation.",
      quote: "Answer effectively and you can often close the sale immediately."
    },
    {
      id: 8,
      title: "General Sales Resistance",
      icon: <Lock size={48} className="text-gray-500" />,
      description: "Occurs at the start of a presentation. The customer has a 'closed mind'.",
      strategy: "Ask permission to ask questions: 'May I ask you a question?' This breaks the ice and lowers resistance.",
      quote: "Once they say yes, they have agreed to answer."
    },
    {
      id: 9,
      title: "Last Ditch Objection",
      icon: <Hourglass size={48} className="text-green-600" />,
      description: "They know the value and price, but hesitate at the very end.",
      strategy: "Listen with respect, then assure them it's a great decision and others are happy. Push gently to close.",
      quote: "They are on the verge of buying but need one last nudge."
    }
  ];

  const quizQuestions = [
    {
      question: "A customer says 'I don't think I can afford this right now' immediately after you say hello. What is this?",
      options: ["Malicious Objection", "Excuse", "Objective Objection"],
      correct: 1
    },
    {
      question: "The customer starts bragging about how much they know about your competitor's tech. What do you do?",
      options: ["Correct them with facts", "Ignore it", "Flatter them and act impressed"],
      correct: 2
    },
    {
      question: "Which type of objection is considered the 'Best' type to hear?",
      options: ["Request for Information", "Unspoken Objection", "Last Ditch Objection"],
      correct: 0
    },
    {
      question: "If a customer seems angry and rude for no reason, what should you assume?",
      options: ["They hate your product", "It's not personal; they are venting", "You should argue back"],
      correct: 1
    }
  ];

  const nextSlide = () => {
    if (currentSlide < objections.length - 1) {
      setCurrentSlide(prev => prev + 1);
    } else {
      // Suggest quiz
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(prev => prev - 1);
    }
  };

  const handleQuizAnswer = (index) => {
    if (index === quizQuestions[quizStep].correct) {
      setQuizScore(prev => prev + 1);
    }
    setShowAnswer(true);
  };

  const nextQuizQuestion = () => {
    if (quizStep < quizQuestions.length - 1) {
      setQuizStep(prev => prev + 1);
      setShowAnswer(false);
    } else {
      setQuizComplete(true);
    }
  };

  const resetQuiz = () => {
    setQuizStep(0);
    setQuizScore(0);
    setQuizComplete(false);
    setShowAnswer(false);
    setCurrentView('quiz');
  };

  // Intro Screen Component
  const IntroScreen = () => (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 text-center">
      <div className="mb-8 p-6 bg-white/10 rounded-full animate-pulse">
        <Trophy size={64} className="text-yellow-400" />
      </div>
      <h1 className="text-5xl font-bold mb-4 tracking-tight">Closing the Sale</h1>
      <p className="text-xl text-slate-300 mb-8 max-w-2xl">
        Master the 9 common sales objections and how to overcome them. 
        Based on the teachings of Brian Tracy.
      </p>
      <div className="flex gap-4 flex-wrap justify-center">
        <button 
          onClick={() => setCurrentView('learn')}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-blue-500/30"
        >
          <BookOpen size={20} /> Start Learning
        </button>
        <button 
          onClick={() => setCurrentView('quiz')}
          className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white px-8 py-4 rounded-xl font-bold transition-all"
        >
          <CheckCircle size={20} /> Take Quiz
        </button>
      </div>
    </div>
  );

  // Learning Mode Component
  const LearnMode = () => (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <div className="bg-white shadow-sm p-4 flex justify-between items-center sticky top-0 z-10">
        <h2 className="font-bold text-xl text-slate-800">Sales Mastery</h2>
        <div className="flex gap-2">
          <button onClick={() => setCurrentView('intro')} className="text-slate-500 hover:text-slate-800 px-3 py-1 text-sm">Home</button>
          <button onClick={() => setCurrentView('quiz')} className="bg-blue-100 text-blue-700 hover:bg-blue-200 px-3 py-1 rounded-full text-sm font-medium transition-colors">Go to Quiz</button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center p-4 md:p-8">
        <div className="max-w-4xl w-full grid md:grid-cols-2 gap-8 items-center">
          
          {/* Card Visual */}
          <div className="relative group perspective-1000">
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-slate-100 flex flex-col items-center text-center transition-all duration-500 hover:shadow-2xl">
              <div className="mb-6 p-4 bg-slate-50 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                {objections[currentSlide].icon}
              </div>
              <h2 className="text-3xl font-bold text-slate-800 mb-4">{objections[currentSlide].title}</h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                {objections[currentSlide].description}
              </p>
              <div className="text-sm font-semibold text-blue-600 bg-blue-50 px-4 py-2 rounded-full">
                Type {currentSlide + 1} of {objections.length}
              </div>
            </div>
            
            {/* Background decorative blobs */}
            <div className="absolute -z-10 top-10 -left-10 w-32 h-32 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute -z-10 -bottom-10 -right-10 w-32 h-32 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          </div>

          {/* Strategy Content */}
          <div className="space-y-6">
            <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-lg transform transition-all hover:-translate-y-1">
              <h3 className="text-lg font-semibold text-blue-300 mb-2 uppercase tracking-wider">The Solution</h3>
              <p className="text-lg leading-relaxed font-light">
                {objections[currentSlide].strategy}
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-yellow-400">
              <h3 className="text-sm font-bold text-slate-400 mb-2 uppercase">Pro Tip</h3>
              <p className="text-slate-700 italic font-serif text-lg">
                "{objections[currentSlide].quote}"
              </p>
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center justify-between pt-8">
              <button 
                onClick={prevSlide}
                disabled={currentSlide === 0}
                className={`p-4 rounded-full border-2 transition-all ${currentSlide === 0 ? 'border-slate-200 text-slate-300 cursor-not-allowed' : 'border-slate-300 text-slate-600 hover:border-blue-500 hover:text-blue-500 hover:bg-blue-50'}`}
              >
                <ChevronLeft size={24} />
              </button>

              <div className="flex gap-2">
                {objections.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${currentSlide === idx ? 'w-8 bg-blue-600' : 'w-2 bg-slate-300 hover:bg-slate-400'}`}
                  />
                ))}
              </div>

              <button 
                onClick={nextSlide}
                disabled={currentSlide === objections.length - 1}
                className={`p-4 rounded-full border-2 transition-all ${currentSlide === objections.length - 1 ? 'border-slate-200 text-slate-300 cursor-not-allowed' : 'border-slate-300 text-slate-600 hover:border-blue-500 hover:text-blue-500 hover:bg-blue-50'}`}
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );

  // Quiz Mode Component
  const QuizMode = () => (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="max-w-xl w-full bg-white rounded-3xl shadow-xl overflow-hidden">
        
        {!quizComplete ? (
          <div className="p-8">
            <div className="flex justify-between items-center mb-6">
              <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Question {quizStep + 1}/{quizQuestions.length}</span>
              <span className="text-sm font-bold text-blue-600">Score: {quizScore}</span>
            </div>
            
            <h3 className="text-2xl font-bold text-slate-800 mb-8 leading-snug">
              {quizQuestions[quizStep].question}
            </h3>

            <div className="space-y-4">
              {quizQuestions[quizStep].options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => !showAnswer && handleQuizAnswer(idx)}
                  disabled={showAnswer}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all font-medium
                    ${showAnswer && idx === quizQuestions[quizStep].correct 
                      ? 'border-green-500 bg-green-50 text-green-700' 
                      : showAnswer && idx !== quizQuestions[quizStep].correct 
                        ? 'border-slate-100 text-slate-400'
                        : 'border-slate-100 hover:border-blue-300 hover:bg-blue-50 text-slate-700'
                    }
                  `}
                >
                  <div className="flex justify-between items-center">
                    {option}
                    {showAnswer && idx === quizQuestions[quizStep].correct && <CheckCircle size={20} />}
                  </div>
                </button>
              ))}
            </div>

            {showAnswer && (
              <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end">
                <button 
                  onClick={nextQuizQuestion}
                  className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-bold"
                >
                  {quizStep < quizQuestions.length - 1 ? 'Next Question' : 'Finish Quiz'} <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="p-12 text-center">
            <div className="inline-block p-4 rounded-full bg-yellow-100 text-yellow-500 mb-6">
              <Trophy size={48} />
            </div>
            <h2 className="text-3xl font-bold text-slate-800 mb-2">Quiz Complete!</h2>
            <p className="text-lg text-slate-600 mb-8">
              You scored <span className="text-blue-600 font-bold text-2xl">{quizScore}</span> out of {quizQuestions.length}
            </p>
            
            <div className="flex gap-4 justify-center">
              <button 
                onClick={resetQuiz}
                className="flex items-center gap-2 text-slate-600 hover:text-slate-900 px-6 py-3 font-semibold transition-colors"
              >
                <RotateCcw size={18} /> Retry Quiz
              </button>
              <button 
                onClick={() => {
                  setQuizComplete(false);
                  setCurrentView('intro');
                }}
                className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-xl hover:bg-slate-800 transition-colors font-bold"
              >
                 Return Home
              </button>
            </div>
          </div>
        )}
        
        {/* Progress Bar */}
        {!quizComplete && (
          <div className="bg-slate-100 h-2 w-full">
            <div 
              className="bg-blue-500 h-full transition-all duration-500 ease-out"
              style={{ width: `${((quizStep + (showAnswer ? 1 : 0)) / quizQuestions.length) * 100}%` }}
            ></div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="font-sans">
      {currentView === 'intro' && <IntroScreen />}
      {currentView === 'learn' && <LearnMode />}
      {currentView === 'quiz' && <QuizMode />}
    </div>
  );
};

export default SalesMasterclass;


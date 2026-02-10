// src/components/Quiz.jsx - 🔥 Premium Glassmorphism UI 🔥
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { streamQuestions } from '../data/questions.js'

export default function Quiz() {
  const navigate = useNavigate()
  const [questions, setQuestions] = useState([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [scores, setScores] = useState({ science: 0, commerce: 0, arts: 0 })
  const [isComplete, setIsComplete] = useState(false)
  const [answered, setAnswered] = useState(false)

  const shuffleArray = (array) => [...array].sort(() => Math.random() - 0.5)

  useEffect(() => {
    const shuffled = shuffleArray(streamQuestions)
    const selected = shuffled.slice(0, 5) // 5 Questions
    setQuestions(selected)
  }, [])

  const handleAnswer = (optionIndex) => {
    if (answered) return // Prevent double click

    setAnswered(true)
    const question = questions[currentQuestion]
    const [sci, com, art] = question.scores[optionIndex]

    setScores(prev => ({
      science: prev.science + sci,
      commerce: prev.commerce + com,
      arts: prev.arts + art
    }))

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
        setAnswered(false)
      } else {
        setIsComplete(true)
      }
    }, 200)
  }

 const finishQuiz = () => {
  const data = {
    scores,
    totalQuestions: questions.length
  }

  // 🔥 yahin add karna hai
  localStorage.setItem('quizResult', JSON.stringify(data))

  navigate('/result', {
    state: data
  })
}


  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-emerald-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-emerald-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-500/20 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-16 md:py-20 pt-24 md:pt-28 relative z-10">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center bg-white/10 backdrop-blur-xl px-8 py-4 rounded-3xl border border-white/20 shadow-2xl mb-6">
            <div className="w-3 h-3 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full mr-3"></div>
           <h1 className="text-4xl font-black bg-gradient-to-r from-orange-400 to-yellow-500 bg-clip-text text-transparent">
              AI Career Quiz
            </h1>
          </div>
          
          <div className="bg-white/10 backdrop-blur-xl px-8 py-4 rounded-2xl border border-white/20 shadow-xl">
            <p className="text-white/90 text-xl font-medium">
              Question {currentQuestion + 1} / {questions.length}
            </p>
            <div className="flex justify-center gap-6 mt-3 text-sm">
              <span className="px-4 py-2 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-xl border border-white/20 text-blue-100">
                Science: {scores.science}
              </span>
              <span className="px-4 py-2 bg-gradient-to-r from-orange-500/30 to-yellow-500/30 rounded-xl border border-white/20 text-orange-100">
                Commerce: {scores.commerce}
              </span>
              <span className="px-4 py-2 bg-gradient-to-r from-emerald-500/30 to-teal-500/30 rounded-xl border border-white/20 text-emerald-100">
                Arts: {scores.arts}
              </span>
            </div>
          </div>
        </div>

        {/* Quiz Card */}
        {!isComplete ? (
          <div className="bg-white/10 backdrop-blur-3xl rounded-3xl border border-white/20 shadow-2xl p-10 md:p-14 hover:shadow-3xl transition-all duration-500">
            
            {/* Question */}
            <div className="text-center mb-12">
              <div className="w-24 h-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl mx-auto mb-6 shadow-2xl flex items-center justify-center">
                <span className="text-2xl font-bold text-white">Q{currentQuestion + 1}</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-white mb-2 leading-tight px-4">
                "{questions[currentQuestion].question}"
              </h2>
            </div>

            {/* Options */}
            <div className="space-y-4 mb-12">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={answered}
                  className={`
                    group relative w-full p-8 rounded-2xl border-2 transition-all duration-300 flex items-center text-left overflow-hidden
                    bg-white/5 backdrop-blur-xl border-white/20 hover:border-white/40 hover:bg-white/15 hover:shadow-2xl hover:scale-[1.02]
                    disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100 disabled:shadow-lg
                    before:absolute before:inset-0 before:bg-gradient-to-r before:from-white/10 before:to-transparent 
                    before:opacity-0 before:group-hover:opacity-100 before:transition-opacity before:duration-300
                  `}
                >
                  <div className="relative z-10 flex items-center w-full">
                    <div className={`
                      w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-xl mr-6 shadow-lg transition-all duration-300
                      ${answered 
                        ? index === 0 ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-blue-500/25' 
                        : index === 1 ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white shadow-orange-500/25'
                        : 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-emerald-500/25'
                        : 'bg-white/20 text-white group-hover:bg-white/40 shadow-white/20 group-hover:shadow-white/40'
                      }
                    `}>
                      {String.fromCharCode(65 + index)}
                    </div>
                    <span className="text-white/95 font-medium text-lg">{option}</span>
                  </div>
                  
                  {/* Hover shine effect */}
                  <div className="absolute right-4 w-24 h-24 bg-gradient-to-l from-white/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10"></div>
                </button>
              ))}
            </div>

            {/* Progress Bar */}
            <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10">
              <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden border border-white/20">
                <div 
                  className="bg-gradient-to-r from-purple-400 via-pink-500 to-emerald-400 h-3 rounded-full shadow-lg relative overflow-hidden"
                  style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                >
                  <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                </div>
              </div>
              <p className="text-white/80 text-sm mt-3 text-right font-medium">
                {Math.round(((currentQuestion + 1) / questions.length) * 100)}% Complete
              </p>
            </div>
          </div>
        ) : (
          /* Results Card */
          <div className="bg-gradient-to-b from-white/20 to-transparent backdrop-blur-3xl rounded-3xl border border-white/30 shadow-2xl p-16 text-center max-w-lg mx-auto hover:scale-[1.02] transition-all duration-500">
            <div className="w-28 h-28 bg-white/20 rounded-3xl mx-auto mb-8 flex items-center justify-center backdrop-blur-xl border border-white/30">
              <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent mb-6">
              Complete! 🎉
            </h2>
            <p className="text-xl text-white/90 mb-12 max-w-md mx-auto leading-relaxed">
              AI ने तुम्हारे सभी answers analyze कर लिए। अब देखो तुम्हारे लिए सबसे best stream कौन सा है!
            </p>
            <button 
              onClick={finishQuiz}
              className="group relative bg-white text-gray-900 px-12 py-6 rounded-3xl font-black text-xl shadow-2xl hover:shadow-3xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
            >
              <span className="relative z-10">Results देखें →</span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>
        )}
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
      `}</style>
    </div>
  )
}

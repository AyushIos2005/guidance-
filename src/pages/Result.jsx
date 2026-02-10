import { useLocation, Link, Navigate } from 'react-router-dom'
import { calculateStreamRecommendation } from '../utils/calculateScore'

export default function Result() {
  const location = useLocation()

  // 🔹 Get data from navigation OR localStorage
  const saved = JSON.parse(localStorage.getItem('quizResult'))
  const data = location.state || saved

  // 🔴 Safety redirect
  if (!data || !data.scores) {
    return <Navigate to="/quiz" replace />
  }

  const { scores, totalQuestions } = data

  // ===== Score Calculations =====
  const maxScore = (totalQuestions || 5) * 3

  const sciencePercent = Math.round((scores.science / maxScore) * 100)
  const commercePercent = Math.round((scores.commerce / maxScore) * 100)
  const artsPercent = Math.round((scores.arts / maxScore) * 100)

  // ===== Recommendation (SAFE) =====
  const recommendation =
    calculateStreamRecommendation(
      scores.science,
      scores.commerce,
      scores.arts
    ) || {}

  const details = recommendation.details || {
    title: 'Career Analysis Result',
    desc:
      'Tumhare answers ke base par AI ne tumhara analysis kiya hai. Neeche score breakdown aur ranking di gayi hai.',
    nextSteps: [
      'Apni interest areas identify karo',
      'Senior / counselor se baat karo',
      'Stream ke syllabus ko explore karo'
    ]
  }

  // ===== Ranking =====
  const ranking = [
    { name: 'Science', score: scores.science },
    { name: 'Commerce', score: scores.commerce },
    { name: 'Arts', score: scores.arts }
  ].sort((a, b) => b.score - a.score)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-emerald-50 py-12 px-6">
      <div className="max-w-4xl mx-auto">

        {/* ===== Header ===== */}
        <div className="text-center mb-16 pt-40">
          <div className="inline-block bg-gradient-to-r from-emerald-500 to-green-600 text-white px-8 py-4 rounded-full text-2xl font-bold mb-6 shadow-2xl ">
            Best Stream: {ranking[0]?.name}
          </div>

          <h1 className="text-5xl font-bold bg-gradient-to-r from-emerald-600 to-gray-800 bg-clip-text text-transparent mb-6">
            {details.title}
          </h1>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            {details.desc}
          </p>
        </div>

        {/* ===== Score Breakdown ===== */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-3xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              Your Scores
            </h3>

            <div className="space-y-4">
              <ScoreBar
                label="Science"
                score={scores.science}
                max={maxScore}
                percent={sciencePercent}
                color="bg-emerald-500"
              />

              <ScoreBar
                label="Commerce"
                score={scores.commerce}
                max={maxScore}
                percent={commercePercent}
                color="bg-blue-500"
              />

              <ScoreBar
                label="Arts"
                score={scores.arts}
                max={maxScore}
                percent={artsPercent}
                color="bg-purple-500"
              />
            </div>
          </div>

          {/* ===== Next Steps ===== */}
          <div className="bg-gradient-to-br from-emerald-500 to-green-600 text-white rounded-3xl p-8 shadow-2xl">
            <h3 className="text-2xl font-bold mb-6">Next Steps After 12th</h3>
            <ul className="space-y-3 text-lg">
              {details.nextSteps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="text-xl">→</span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ===== Ranking Section ===== */}
        <div className="bg-white rounded-3xl p-8 shadow-xl mb-16">
          <h3 className="text-2xl font-bold text-center mb-6">
            Stream Ranking
          </h3>

          <div className="space-y-3">
            {ranking.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center p-4 bg-gray-50 rounded-xl"
              >
                <span className="font-semibold">
                  {index + 1}. {item.name}
                </span>
                <span className="font-bold">
                  {item.score}/{maxScore}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ===== Actions ===== */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <Link
            to="/counselor"
            className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white p-8 rounded-3xl text-center shadow-2xl font-bold text-xl hover:scale-[1.02] transition"
          >
            🧑‍⚕️ Get Expert Counselor
          </Link>

          <Link
            to="/quiz"
            className="bg-gray-100 p-8 rounded-3xl text-center shadow-xl font-bold text-xl hover:bg-gray-200 transition"
          >
            🔄 Retake Quiz
          </Link>
        </div>
      </div>
    </div>
  )
}

/* ===== Score Bar ===== */
function ScoreBar({ label, score, max, percent, color }) {
  return (
    <div>
      <div className="flex justify-between mb-1 font-medium">
        <span>{label}</span>
        <span>
          {score}/{max} ({percent}%)
        </span>
      </div>

      <div className="w-full bg-gray-200 h-3 rounded-full">
        <div
          className={`${color} h-3 rounded-full transition-all duration-500`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}

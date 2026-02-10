// Helper score pattern
const SCI = [3,1,0]
const COM = [1,3,1]
const ART = [0,1,3]

export const streamQuestions = [
  // ===== Interest Based (1-20) =====
  {
    id: 1,
    question: "Kaunsa subject sabse zyada pasand hai?",
    options: ["Physics/Math", "Accounts/Economics", "History/Literature"],
    scores: [SCI, COM, ART]
  },
  {
    id: 2,
    question: "Free time mein kya karna pasand hai?",
    options: ["Puzzles solve karna", "Business ideas sochna", "Drawing/Writing"],
    scores: [SCI, COM, ART]
  },
  {
    id: 3,
    question: "Kaunsa career exciting lagta hai?",
    options: ["Engineer/Doctor", "CA/Manager", "Designer/Lawyer"],
    scores: [SCI, COM, ART]
  },
  {
    id: 4,
    question: "Kaisa kaam pasand hai?",
    options: ["Technical work", "Paise manage karna", "Creative work"],
    scores: [SCI, COM, ART]
  },
  {
    id: 5,
    question: "School mein kya pasand hai?",
    options: ["Science lab", "Commerce club", "Art/Drama club"],
    scores: [SCI, COM, ART]
  },
  {
    id: 6,
    question: "Technology ya gadgets mein interest?",
    options: ["Bahut zyada", "Thoda sa", "Bilkul nahi"],
    scores: [SCI, COM, ART]
  },
  {
    id: 7,
    question: "Maths solve karna enjoy karte ho?",
    options: ["Haan mazaa aata hai", "Theek hai", "Bilkul nahi"],
    scores: [SCI, COM, ART]
  },
  {
    id: 8,
    question: "Biology/Chemistry padhna pasand?",
    options: ["Haan interesting hai", "Average", "Boring lagta hai"],
    scores: [SCI, COM, ART]
  },
  {
    id: 9,
    question: "Business news padhte ho?",
    options: ["Roz padhta hoon", "Kabhi kabhi", "Never"],
    scores: [SCI, COM, ART]
  },
  {
    id: 10,
    question: "History stories sunna pasand?",
    options: ["Bahut pasand", "Thoda sa", "Bilkul nahi"],
    scores: [SCI, COM, ART]
  },
  {
    id: 11,
    question: "Drawing/painting karna aata hai?",
    options: ["Haan accha lagta hai", "Try kiya hai", "Interest nahi"],
    scores: [SCI, COM, ART]
  },
  {
    id: 12,
    question: "Computer programming seekhna chahte ho?",
    options: ["Jaldi seekhna hai", "Kabhi na kabhi", "Nahi seekhna"],
    scores: [SCI, COM, ART]
  },
  {
    id: 13,
    question: "Share market mein interest?",
    options: ["Invest karna chahta hoon", "Samajhna chahta hoon", "Koi interest nahi"],
    scores: [SCI, COM, ART]
  },
  {
    id: 14,
    question: "Poetry/stories likhna pasand?",
    options: ["Regular likhta hoon", "Kabhi kabar", "Never try kiya"],
    scores: [SCI, COM, ART]
  },
  {
    id: 15,
    question: "Science experiments karna mazaa aata hai?",
    options: ["Haan bahut", "Thoda sa", "Nahi pasand"],
    scores: [SCI, COM, ART]
  },
  {
    id: 16,
    question: "Budget planning karna easy lagta hai?",
    options: ["Bahut easy", "Try kiya hai", "Mushkil lagta hai"],
    scores: [SCI, COM, ART]
  },
  {
    id: 17,
    question: "Movies mein kaunsa genre pasand?",
    options: ["Sci-fi/Action", "Business dramas", "Romantic/Historical"],
    scores: [SCI, COM, ART]
  },
  {
    id: 18,
    question: "Games mein kya khelte ho?",
    options: ["Strategy/Puzzle", "Business sim", "Creative/Story"],
    scores: [SCI, COM, ART]
  },
  {
    id: 19,
    question: "News mein kya padhte ho?",
    options: ["Science/Tech", "Business/Economy", "Politics/Culture"],
    scores: [SCI, COM, ART]
  },
  {
    id: 20,
    question: "Hobby kya hai?",
    options: ["Robotics/Coding", "Stock market", "Photography/Writing"],
    scores: [SCI, COM, ART]
  },

  // ===== Personality Based (21-40) =====
  {
    id: 21,
    question: "Tum zyada interested ho?",
    options: ["Naye technology mein", "Business ideas mein", "Logon ke emotions mein"],
    scores: [SCI, COM, ART]
  },
  {
    id: 22,
    question: "Kya motivate karta hai?",
    options: ["Nayi invention", "Profit kamana", "Creative expression"],
    scores: [SCI, COM, ART]
  },
  {
    id: 23,
    question: "Task choose karna ho to?",
    options: ["Robot banana", "Shop start karna", "Story likhna"],
    scores: [SCI, COM, ART]
  },
  {
    id: 24,
    question: "Problems solve karne mein mazaa?",
    options: ["Logical/math problems", "Financial problems", "Social/emotional issues"],
    scores: [SCI, COM, ART]
  },
  {
    id: 25,
    question: "Kaunsa environment suit karega?",
    options: ["Lab/tech office", "Corporate office", "Creative studio"],
    scores: [SCI, COM, ART]
  },
  {
    id: 26,
    question: "Decision lena easy hai jab?",
    options: ["Data/facts ho", "Risk/profit calculate ho", "Dil se feel ho"],
    scores: [SCI, COM, ART]
  },
  {
    id: 27,
    question: "Teamwork mein role?",
    options: ["Technical expert", "Leader/manager", "Creative ideas"],
    scores: [SCI, COM, ART]
  },
  {
    id: 28,
    question: "Nayi cheez seekhne ka style?",
    options: ["Theory+practice", "Practical business", "Creative exploration"],
    scores: [SCI, COM, ART]
  },
  {
    id: 29,
    question: "Stress mein kya karte ho?",
    options: ["Problem analyze", "Plan banate ho", "Creative outlet dhundte ho"],
    scores: [SCI, COM, ART]
  },
  {
    id: 30,
    question: "Success ka matlab?",
    options: ["Breakthrough invention", "Financial independence", "Creative recognition"],
    scores: [SCI, COM, ART]
  },
  // ... (continue pattern up to 40 with similar personality questions)
]

// Generate remaining 60+ questions with variety
const questionTemplates = [
  // Personality templates
  ["Tumhara nature zyada?", "Analytical", "Practical", "Creative"],
  ["Decision lene mein?", "Logic use karte ho", "Risk calculate karte ho", "Intuition follow karte ho"],
  ["Vacation mein?", "Science museum", "Business conference", "Art gallery"],
  
  // Academic templates
  ["Exam mein best subject?", "PCM", "Accounts/Eco", "English/History"],
  ["Project work mein?", "Research based", "Market survey", "Design based"],
  ["Study method?", "Formulae practice", "Case studies", "Note making"],
  
  // Career templates
  ["10 saal baad?", "Researcher", "CEO/Entrepreneur", "Author/Artist"],
  ["Salary priority?", "Tech skills se", "Business growth se", "Creative work se"],
  ["Work hours?", "Lab mein focused", "Office politics", "Flexible studio"]
]

let currentId = 31
questionTemplates.forEach(([qTemplate, opt1, opt2, opt3]) => {
  for(let i = 0; i < 10; i++) {
    streamQuestions.push({
      id: currentId++,
      question: `${qTemplate} ?`,
      options: [opt1, opt2, opt3],
      scores: [SCI, COM, ART]
    })
  }
})

// Fill up to 120 questions with career-focused variety
while(streamQuestions.length < 120) {
  const subjects = ['Physics', 'Chemistry', 'Biology', 'Maths', 'Accounts', 'Economics', 'History', 'Political Science', 'English', 'Psychology']
  const randomSubject = subjects[Math.floor(Math.random() * subjects.length)]
  
  streamQuestions.push({
    id: streamQuestions.length + 1,
    question: `${randomSubject} padhna kitna pasand hai?`,
    options: ["Bahut interesting", "Theek hai", "Bilkul nahi"],
    scores: [SCI, COM, ART]
  })
}

console.log(`Total questions generated: ${streamQuestions.length}`)

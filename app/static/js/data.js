const AppData = {
  currentUser: { name: 'Ivan L.', coins: 1500, score: 1500, rank: 1 },
  currentQIndex: 0,
  score: 0,
  userAnswers: [],
  spinDuration: 4000,

  questions: [
    { id:1, category:'SPACE',   text:'What is the closest planet to the Sun?', options:['Mercury','Venus','Earth','Mars'], answer:0 },
    { id:2, category:'SCIENCE', text:'What gas do plants absorb from the atmosphere?', options:['Oxygen','Nitrogen','Carbon Dioxide','Hydrogen'], answer:2 },
    { id:3, category:'TRIVIA',  text:'What is the capital city of Australia?', options:['Sydney','Melbourne','Canberra','Brisbane'], answer:2 },
    { id:4, category:'TRIVIA',  text:'Who painted the Mona Lisa?', options:['Vincent van Gogh','Pablo Picasso','Leonardo da Vinci','Claude Monet'], answer:2 },
    { id:5, category:'SCIENCE', text:'What is the powerhouse of the cell?', options:['Nucleus','Ribosome','Mitochondria','Vacuole'], answer:2 },
  ],

  users: [
    { name:'Ivan L.',        score:1500, coins:1500 },
    { name:'David K.',       score:1200, coins:900  },
    { name:'Austin M.',      score:1100, coins:800  },
    { name:'Thomas L. Scott',score:1180, coins:750  },
    { name:'Keith L. Graves',score:1199, coins:700  },
    { name:'Michael C. Scott',score:1100,coins:650  },
    { name:'Robert F. Alvarez',score:1099,coins:600 },
  ],

  categories: [
    { name:'SPORTS',  emoji:'🏀' },
    { name:'SPACE',   emoji:'🚀' },
    { name:'ART',     emoji:'🎨' },
    { name:'SCIENCE', emoji:'🔬' },
    { name:'TRIVIA',  emoji:'🎯' },
    { name:'HISTORY', emoji:'📜' },
  ],

  spinPrizes: [
    { label:'+50 Coins',  val:50,  color:'#EC4899' },
    { label:'+200 Coins', val:200, color:'#8B5CF6' },
    { label:'Try Again',  val:0,   color:'#475569' },
    { label:'+100 Coins', val:100, color:'#3B82F6' },
    { label:'JACKPOT!',   val:500, color:'#F59E0B' },
    { label:'+50 Coins',  val:50,  color:'#10B981' },
    { label:'Try Again',  val:0,   color:'#64748B' },
    { label:'+200 Coins', val:200, color:'#EF4444' },
  ],
};

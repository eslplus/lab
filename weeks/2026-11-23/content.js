/* ESL Plus Weekly Lab — content file
   Week of 23–29 November 2026
   Unit 1: Crime, Justice & Rehabilitation · Grammar: Narrative Tenses */
window.LAB_WEEK = {
  id: "2026-11-23",
  start: "2026-11-23",
  end: "2026-11-29",
  unitNo: 1,
  unit: "Crime, Justice & Rehabilitation",
  grammarTopic: "Narrative Tenses",

  // The 10 words of the week (meaning + one unique synonym for the matching games)
  words: [
    { id: "break-into", word: "break into", meaning: "To enter a building or car illegally, usually by force, to steal something.", synonym: "burgle" },
    { id: "get-caught", word: "get caught", meaning: "To be found or stopped by the police while doing something wrong.", synonym: "be found out" },
    { id: "witness", word: "witness", meaning: "A person who sees a crime or an accident happen.", synonym: "observer" },
    { id: "suspect", word: "suspect", meaning: "A person who the police think may have committed a crime.", synonym: "person of interest" },
    { id: "evidence", word: "evidence", meaning: "Things like fingerprints, videos or documents that show what really happened.", synonym: "proof" },
    { id: "security-camera", word: "security camera", meaning: "A camera that records what happens in a place to prevent or record crime.", synonym: "CCTV camera" },
    { id: "get-away", word: "get away", meaning: "To escape from a place or from the police.", synonym: "escape" },
    { id: "turn-yourself-in", word: "turn yourself in", meaning: "To go to the police and tell them you have committed a crime.", synonym: "give yourself up" },
    { id: "serve-time", word: "serve time", meaning: "To spend a period of time in prison as a punishment.", synonym: "be in prison" },
    { id: "second-chance", word: "a second chance", meaning: "An opportunity to try again after you have made a serious mistake.", synonym: "a fresh start" }
  ],

  idioms: [
    { id: "red-handed", word: "caught red-handed", meaning: "Caught at the exact moment of doing something wrong." },
    { id: "behind-bars", word: "behind bars", meaning: "In prison." },
    { id: "new-leaf", word: "turn over a new leaf", meaning: "To change your behaviour and start living in a better way." }
  ],

  vocab1: { minutes: 3, points: 10 },
  vocab2: { minutes: 3, points: 10 },

  grammar: {
    minutes: 5,
    points: 10,
    intro: "When we tell a story, we use three past tenses together.",
    rules: [
      {
        name: "Past simple",
        role: "the main events",
        form: "subject + past form",
        example: "The thieves <b>broke</b> a window and <b>took</b> the jewels."
      },
      {
        name: "Past continuous",
        role: "the background, or a longer action that is interrupted",
        form: "subject + was / were + verb-ing",
        example: "A guard <b>was talking</b> to a visitor when the alarm went off."
      },
      {
        name: "Past perfect",
        role: "an earlier action, before another past moment",
        form: "subject + had + past participle",
        example: "When the police arrived, the thieves <b>had</b> already <b>left</b>."
      }
    ],
    error: {
      wrong: "When I arrived, the thief already left.",
      right: "When I arrived, the thief had already left.",
      why: "The thief left before I arrived, so we need the past perfect."
    },
    tags: {
      "past-simple": "Past simple (ana olaylar)",
      "past-continuous": "Past continuous (arka plan / yarıda kesilen eylem)",
      "past-perfect": "Past perfect (daha önceki olay)",
      "meaning": "Zamanların anlam farkı (when + farklı zamanlar)"
    },
    questions: [
      { id: "g1", tag: "past-continuous", q: "While the guard ___ a coffee, someone opened the back door.", options: ["drank", "was drinking", "had drunk"], answer: 1 },
      { id: "g2", tag: "past-perfect", q: "When the police arrived, the thieves ___. The street was empty.", options: ["ran away", "were running away", "had run away"], answer: 2 },
      { id: "g3", tag: "past-simple", q: "The men ___ a window, climbed inside and took the money.", options: ["broke", "were breaking", "had broken"], answer: 0 },
      { id: "g4", tag: "past-continuous", q: "Which sentence is correct?", options: ["I was see the man near the shop.", "I saw the man near the shop.", "I had saw the man near the shop."], answer: 1 },
      { id: "g5", tag: "meaning", q: "“He was leaving when I arrived.” What does this mean?", options: ["He left after I arrived.", "He was in the middle of leaving when I arrived.", "He left before I arrived."], answer: 1 }
    ]
  },

  reading: {
    minutes: 15,
    points: 25,
    title: "The Clock Shop Robbery",
    paragraphs: [
      "It was a cold Tuesday night in February. Most of the shops on Mill Street had closed, and the street was almost empty. Only Mrs Ellis, who lived above the old clock shop, was still awake. She was watching television when she heard the sound of breaking glass.",
      "She looked out of the window and saw two young men. They were trying to break into the shop through the back door. One of them was holding a torch, and the other was putting watches into a sports bag. Mrs Ellis called the police at once, but by the time the police car arrived, the men had already got away on bicycles.",
      "The next morning, detectives searched the shop for evidence. The thieves had worn gloves, so there were no fingerprints. However, they had not noticed the small security camera above the door. The video was not very clear, but it showed that one of the men was wearing a red jacket with a large white star on the back.",
      "Mrs Ellis was the only witness, and her description matched the video. Two days later, the police arrested a suspect: a 19-year-old who had posted a photo of himself in the same red jacket online. His friend was still missing. A week later, however, he walked into the police station with his mother and turned himself in. He told the officers that he had felt terrible since that night.",
      "Both young men got caught, but their stories ended differently. The judge gave the friend who confessed a shorter sentence. Today, after serving time, he works at a bicycle repair shop. “Everyone deserves a second chance,” his new boss says. “He made a big mistake, but he’s working hard to change.”"
    ],
    questions: [
      { id: "r1", type: "tfng", q: "Mrs Ellis was sleeping when she heard the noise.", answer: "False" },
      { id: "r2", type: "tfng", q: "The thieves escaped before the police came.", answer: "True", words: ["get-away"] },
      { id: "r3", type: "tfng", q: "The clock shop had been robbed once before.", answer: "Not Given" },
      { id: "r4", type: "mcq", q: "Why were there no fingerprints in the shop?", options: ["The police did not look for them.", "The thieves had worn gloves.", "The rain had washed them away."], answer: 1, words: ["evidence"] },
      { id: "r5", type: "mcq", q: "How did the police find the first suspect?", options: ["A neighbour knew his name.", "He had posted a photo of himself in the red jacket online.", "He tried to sell the watches."], answer: 1, words: ["suspect"] },
      { id: "r6", type: "mcq", q: "What happened to the young man who went to the police?", options: ["He did not go to prison.", "He got a shorter sentence and now has a job.", "He opened a clock shop."], answer: 1, words: ["turn-yourself-in", "serve-time"] },
      { id: "r7", type: "gap", before: "The thieves were filmed by a small", after: "above the door.", options: ["witness", "security camera", "suspect"], answer: 1, words: ["security-camera"] },
      { id: "r8", type: "gap", before: "Mrs Ellis was the only", after: "who saw the crime.", options: ["suspect", "evidence", "witness"], answer: 2, words: ["witness"] },
      { id: "r9", type: "gap", before: "One of the young men went to the police with his mother and", after: ".", options: ["got away", "turned himself in", "broke into"], answer: 1, words: ["turn-yourself-in"] }
    ]
  },

  writing: {
    minutes: 8,
    points: 20,
    title: "Café Thief Caught on Camera",
    // {n} marks gap n. Each word in the bank is used once.
    text: "Last month, a man {1} a small café in the city centre at three o’clock in the morning. He thought nobody would see him, but the whole thing was recorded by a {2}. A taxi driver who saw everything from his car became a key {3}. The police arrived quickly, and the man was {4} with the café’s cash box in his hands. His friend, who was waiting outside in a car, tried to {5}, but the police stopped him two streets later. Officers collected a lot of {6}, including gloves and a screwdriver. At first, the main {7} said he was innocent, but the video showed everything. Both men are now {8}. The café owner said, “I hope they {9} when they come out. Everyone deserves {10}.”",
    gaps: {
      1: { answer: "broke into", word: "break-into" },
      2: { answer: "security camera", word: "security-camera" },
      3: { answer: "witness", word: "witness" },
      4: { answer: "caught red-handed", word: "red-handed" },
      5: { answer: "get away", word: "get-away" },
      6: { answer: "evidence", word: "evidence" },
      7: { answer: "suspect", word: "suspect" },
      8: { answer: "behind bars", word: "behind-bars" },
      9: { answer: "turn over a new leaf", word: "new-leaf" },
      10: { answer: "a second chance", word: "second-chance" }
    }
  },

  listening: {
    minutes: 8,
    points: 25,
    audio: "listening.mp3",
    previewSeconds: 30,
    maxPlays: 2,
    title: "City Talk: A Café of Second Chances",
    // Questions follow the order in which the answers are heard
    questions: [
      { id: "l7", type: "spell", q: "The guest’s surname: Daniel ______", answers: ["marsh"] },
      { id: "l8", type: "spell", q: "The café is on ______ Street.", answers: ["fenwick"] },
      { id: "l4", type: "type", q: "Daniel’s brother served time for ______ years.", answers: ["two", "2"], words: ["serve-time"] },
      { id: "l5", type: "type", q: "His brother applied for more than ______ jobs.", answers: ["forty", "40"] },
      { id: "l1", type: "mcq", q: "Why did Daniel open the café?", options: ["He wanted to become a chef.", "His brother could not find a job after prison.", "The police asked him to help."], answer: 1, words: ["second-chance"] },
      { id: "l2", type: "mcq", q: "What does Daniel say about people who cannot find work after prison?", options: ["Many of them go back to crime.", "They usually move to another city.", "They get help from the government."], answer: 0 },
      { id: "l3", type: "mcq", q: "What problem did the café have in its first year?", options: ["Someone broke into the café at night.", "Someone took money from the till.", "The security camera stopped working."], answer: 1, words: ["security-camera"] },
      { id: "l9", type: "spell", q: "The head chef’s surname: Tessa ______", answers: ["quill"] },
      { id: "l6", type: "type", q: "The first cooking students begin in ______.", answers: ["march"] }
    ],
    // Shown to the student after the section is checked
    transcript: [
      ["Host", "Good morning and welcome to City Talk. Crime stories usually end when the police catch someone. But what happens after that? My guest today is Daniel, who runs a café that only hires people who have served time in prison. Daniel, welcome."],
      ["Daniel", "Thanks, Emma. It’s great to be here."],
      ["Host", "First, could you spell your surname for our listeners?"],
      ["Daniel", "Of course. It’s Marsh. M, A, R, S, H."],
      ["Host", "And what’s the name of your café?"],
      ["Daniel", "It’s called The Open Door. We’re on Fenwick Street. That’s F, E, N, W, I, C, K, near the train station."],
      ["Host", "How did the idea start?"],
      ["Daniel", "Well, about eight years ago, my younger brother got caught stealing cars, and he served time for two years. When he came out, he really wanted to change, but nobody gave him a job. He applied for more than forty jobs and he never got an answer. So I decided to open a café and give him a second chance."],
      ["Host", "Some people say that offenders don’t deserve this kind of help. What do you say to them?"],
      ["Daniel", "I understand them. Crime is serious, and victims are important. But almost everyone who goes to prison comes out again one day. If they can’t find work, many of them go back to crime. A job makes the whole community safer."],
      ["Host", "Have there been any problems?"],
      ["Daniel", "Only once. In our first year, someone took money from the till. We found out from the security camera. But honestly, my staff are some of the most hard-working people I know. They know how rare this chance is."],
      ["Host", "And what’s next for The Open Door?"],
      ["Daniel", "We’re starting a cooking course with our head chef, Tessa Quill. That’s Q, U, I, L, L. Our first students begin in March."],
      ["Host", "Daniel, thank you very much for coming in."],
      ["Daniel", "Thank you, Emma."]
    ]
  }
};

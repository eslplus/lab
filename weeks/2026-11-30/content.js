/* ESL Plus Weekly Lab — content file
   Week of 30 November – 6 December 2026
   Unit 2: Education, Opportunity & Inequality · Grammar: Gerunds & Infinitives */
window.LAB_WEEK = {
  id: "2026-11-30",
  start: "2026-11-30",
  end: "2026-12-06",
  unitNo: 2,
  unit: "Education, Opportunity & Inequality",
  grammarTopic: "Gerunds & Infinitives",

  // The 10 words of the week (meaning + one unique synonym for the matching games)
  words: [
    { id: "cant-afford", word: "can't afford", meaning: "To not have enough money to pay for something.", synonym: "be unable to pay for" },
    { id: "drop-out", word: "drop out (of school)", meaning: "To leave school or a course before you finish it.", synonym: "leave early" },
    { id: "get-into", word: "get into (a school / university)", meaning: "To be accepted by a school or university.", synonym: "be admitted" },
    { id: "scholarship", word: "scholarship", meaning: "Money given to a student to help pay for their education.", synonym: "grant" },
    { id: "fall-behind", word: "fall behind", meaning: "To make less progress than other students in your class.", synonym: "lag behind" },
    { id: "catch-up", word: "catch up", meaning: "To reach the same level as others after falling behind.", synonym: "close the gap" },
    { id: "struggle", word: "struggle (with)", meaning: "To find something very difficult to do.", synonym: "have difficulty with" },
    { id: "apply-for", word: "apply for", meaning: "To formally ask for something, such as a place at a university, a job or a scholarship.", synonym: "request" },
    { id: "give-up", word: "give up", meaning: "To stop trying to do something because it is too difficult.", synonym: "abandon" },
    { id: "fair-chance", word: "a fair chance", meaning: "An equal opportunity to succeed.", synonym: "an equal opportunity" }
  ],

  // Review words from earlier weeks (Vocabulary 2, scored only as retention)
  review: [
    { id: "rv-evidence", word: "evidence", meaning: "Things like fingerprints, videos or documents that show what really happened.", synonym: "proof", fromWeek: "2026-11-23" },
    { id: "rv-get-away", word: "get away", meaning: "To escape from a place or from the police.", synonym: "escape", fromWeek: "2026-11-23" }
  ],

  idioms: [
    { id: "hit-the-books", word: "hit the books", meaning: "To start studying hard." },
    { id: "level-playing-field", word: "a level playing field", meaning: "A situation in which everyone has the same chance of success." },
    { id: "fall-through-cracks", word: "fall through the cracks", meaning: "To be missed or forgotten by a system that should help you." }
  ],

  vocab1: { minutes: 3, points: 10 },
  vocab2: { minutes: 3, points: 10 },

  grammar: {
    minutes: 5,
    points: 10,
    intro: "Some verbs are followed by the -ing form, and some by the to-infinitive.",
    rules: [
      {
        name: "Verb + -ing",
        role: "after verbs like enjoy, avoid, consider, keep, give up, and after any preposition",
        form: "enjoy / avoid / keep + verb-ing · in / about / without + verb-ing",
        example: "Have you considered <b>applying</b> for a scholarship? She is interested in <b>becoming</b> a teacher."
      },
      {
        name: "Verb + to-infinitive",
        role: "after verbs of plans and decisions: want, decide, hope, plan, afford, manage",
        form: "decide / hope / afford + to + verb",
        example: "She <b>decided to study</b> medicine. He finally <b>managed to get</b> into university."
      },
      {
        name: "Verb + person + to-infinitive",
        role: "encourage, allow, help, expect; but make and let take the verb without to",
        form: "encourage + person + to + verb · make / let + person + verb",
        example: "My parents <b>encouraged me to study</b> abroad. Our teacher <b>made us rewrite</b> the essay."
      }
    ],
    error: {
      wrong: "I am interested in study abroad.",
      right: "I am interested in studying abroad.",
      why: "After a preposition (in, about, of, for), always use the -ing form."
    },
    tags: {
      "verb-ing": "Verb + -ing (enjoy, avoid, preposition + -ing)",
      "to-inf": "Verb + to-infinitive (decide, afford, plan)",
      "object-inf": "Verb + kişi + to / make & let",
      "meaning": "Anlam farkı (stop / remember / try)"
    },
    questions: [
      { id: "g1", tag: "verb-ing", q: "Some students avoid ___ questions in class.", options: ["to ask", "asking", "ask"], answer: 1 },
      { id: "g2", tag: "to-inf", q: "Many families can't afford ___ for private lessons.", options: ["paying", "to pay", "pay"], answer: 1 },
      { id: "g3", tag: "object-inf", q: "Our teacher made us ___ the essay again.", options: ["to write", "writing", "write"], answer: 2 },
      { id: "g4", tag: "verb-ing", q: "He passed the exam without ___ a private tutor.", options: ["to have", "having", "have"], answer: 1 },
      { id: "g5", tag: "meaning", q: "“He stopped studying.” What does this mean?", options: ["He quit; he doesn’t study any more.", "He stopped doing something else in order to study.", "He tried to study but couldn’t."], answer: 0 }
    ]
  },

  reading: {
    minutes: 15,
    points: 25,
    title: "The Girl from the Bus Station Café",
    paragraphs: [
      "When Elif was fourteen, her family moved to a small town where the nearest high school was forty minutes away by bus. Her parents could not afford to pay for the bus every day, so she often missed lessons. By the end of the first term, she had started to fall behind in maths and science.",
      "Her teacher, Mr Aksoy, noticed that she was struggling. Instead of giving her low marks and moving on, he encouraged her to stay after class. Twice a week, he helped her catch up on the lessons she had missed. “You are not slow,” he told her. “You just need time to practise.”",
      "Elif also found a part-time job at a café near the bus station to pay for her travel. Working in the evenings was tiring, and some nights she was too tired to study. More than once, she thought about dropping out of school and working full-time. Her mother refused to let her give up.",
      "In her last year, Mr Aksoy suggested applying for a scholarship from a local business group. Elif had never considered studying at university before, but she decided to try. She spent weeks writing her application and asked a classmate to check her English.",
      "In the spring, a letter arrived: she had won a full scholarship and got into the university she wanted. Today, Elif is training to become a teacher herself. “Every student deserves a fair chance,” she says. “Sometimes one person who believes in you is enough to change everything.”"
    ],
    questions: [
      { id: "r1", type: "tfng", q: "Elif’s family lived close to the high school.", answer: "False" },
      { id: "r2", type: "tfng", q: "Mr Aksoy gave Elif extra help after class.", answer: "True", words: ["catch-up"] },
      { id: "r3", type: "tfng", q: "The café job was the first job Elif ever had.", answer: "Not Given" },
      { id: "r4", type: "mcq", q: "Why did Elif often miss lessons at first?", options: ["She was ill for a long time.", "Her parents could not afford the bus every day.", "She worked at the café in the mornings."], answer: 1, words: ["cant-afford"] },
      { id: "r5", type: "mcq", q: "What did Elif think about doing when she was very tired?", options: ["Changing schools.", "Dropping out and working full-time.", "Moving back to her old town."], answer: 1, words: ["drop-out"] },
      { id: "r6", type: "mcq", q: "How did Elif find out about the scholarship?", options: ["Her teacher suggested it.", "Her mother saw an advertisement.", "A classmate told her."], answer: 0, words: ["scholarship", "apply-for"] },
      { id: "r7", type: "gap", before: "By the end of the first term, Elif had started to", after: "in maths and science.", options: ["catch up", "fall behind", "give up"], answer: 1, words: ["fall-behind"] },
      { id: "r8", type: "gap", before: "Mr Aksoy helped her", after: "on the lessons she had missed.", options: ["catch up", "drop out", "apply"], answer: 0, words: ["catch-up"] },
      { id: "r9", type: "gap", before: "Elif won a full", after: "from a local business group.", options: ["chance", "scholarship", "application"], answer: 1, words: ["scholarship"] }
    ]
  },

  writing: {
    minutes: 8,
    points: 20,
    title: "A Second Try at University",
    // {n} marks gap n. Each phrase in the box is used once.
    text: "Last year, Can {1} of university after only one term. He was {2} to work in a café and study at the same time, and his marks were going down quickly. In very large classes, quiet students like him can easily {3} of the system, because nobody notices when they stop coming. This year, Can decided to try again. He {4} a place on an evening programme, and in the summer he {5} the university he wanted. His new university offers free tutoring, so students who {6} can get help early and {7} with the rest of the class. Can also received a small {8} from the city to pay for his books. “Before every exam, I {9} for at least two hours,” he says. “Free tutoring helps to create {10}, because now everyone gets the same support.”",
    gaps: {
      1: { answer: "dropped out", word: "drop-out" },
      2: { answer: "struggling", word: "struggle" },
      3: { answer: "fall through the cracks", word: "fall-through-cracks" },
      4: { answer: "applied for", word: "apply-for" },
      5: { answer: "got into", word: "get-into" },
      6: { answer: "fall behind", word: "fall-behind" },
      7: { answer: "catch up", word: "catch-up" },
      8: { answer: "scholarship", word: "scholarship" },
      9: { answer: "hit the books", word: "hit-the-books" },
      10: { answer: "a level playing field", word: "level-playing-field" }
    }
  },

  listening: {
    minutes: 8,
    points: 25,
    audio: "listening.mp3",
    previewSeconds: 30,
    maxPlays: 2,
    title: "Campus Voices: Money, Support and a Fair Chance",
    // Questions follow the order in which the answers are heard
    questions: [
      { id: "l1", type: "spell", q: "The advisor’s surname: Nora ______", answers: ["pryce"] },
      { id: "l2", type: "type", q: "Last year, more than ______ students could not afford their books.", answers: ["200", "two hundred", "two-hundred"], words: ["cant-afford"] },
      { id: "l3", type: "mcq", q: "According to Nora, why do some students drop out?", options: ["They are not clever enough.", "They work long hours, get tired and fall behind.", "Their courses are too easy."], answer: 1, words: ["drop-out", "fall-behind"] },
      { id: "l4", type: "spell", q: "The name of the university fund: the ______ Fund", answers: ["ashby"] },
      { id: "l5", type: "mcq", q: "Why do many students never apply for the fund?", options: ["They think it is only for top students.", "The application is too long.", "It is only for students from the city."], answer: 0, words: ["apply-for", "scholarship"] },
      { id: "l6", type: "type", q: "Applications close on the ______ of January.", answers: ["fifteenth", "15th", "15"] },
      { id: "l7", type: "type", q: "Mentoring sessions are every ______ afternoon.", answers: ["tuesday"] },
      { id: "l8", type: "spell", q: "Mentoring sessions take place in ______ Hall.", answers: ["kellow"] },
      { id: "l9", type: "mcq", q: "What does Nora say about students who come to mentoring?", options: ["They usually change their course.", "They are less likely to give up in their first year.", "They get higher marks than everyone else."], answer: 1, words: ["give-up"] }
    ],
    // Shown to the student after the section is checked
    transcript: [
      ["Host", "Hello and welcome to Campus Voices, the student radio show. Today we’re talking about money, support and fair chances at university. My guest is Nora, a student advisor here. Nora, welcome."],
      ["Nora", "Thank you, it’s lovely to be here."],
      ["Host", "Could you start by spelling your surname for us?"],
      ["Nora", "Sure. It’s Pryce. P, R, Y, C, E."],
      ["Host", "Nora, people often say that university is free for everyone who gets in. Is that true?"],
      ["Nora", "Not really. The fees are only part of the story. Books, transport, a laptop and the internet all cost money. Last year, more than two hundred students came to my office because they couldn’t afford their books."],
      ["Host", "What happens to those students?"],
      ["Nora", "Many of them start working long hours. Then they get tired, they miss classes and they fall behind. Some of them eventually drop out, and it’s usually not because they aren’t clever enough."],
      ["Host", "So what can students do?"],
      ["Nora", "First, apply for a scholarship. Our university has a fund called the Ashby Fund. That’s A, S, H, B, Y. Many students never apply because they think it’s only for top students, but it isn’t. Applications close on the fifteenth of January."],
      ["Host", "And if someone is struggling with their studies?"],
      ["Nora", "Then I’d say: don’t wait. We run free mentoring sessions every Tuesday afternoon in Kellow Hall. That’s K, E, L, L, O, W. Older students help first-year students catch up and plan their time."],
      ["Host", "Does it really make a difference?"],
      ["Nora", "It does. Students who come to mentoring are much less likely to give up in their first year. Sometimes they just need to know that they belong here."],
      ["Host", "Nora, thank you so much."],
      ["Nora", "Thank you."]
    ]
  }
};

/* ESL Plus Weekly Lab — content file
   Week of 7–13 December 2026
   Unit 3: Money, Banking & Financial Literacy · Grammar: Future Forms */
window.LAB_WEEK = {
  id: "2026-12-07",
  start: "2026-12-07",
  end: "2026-12-13",
  unitNo: 3,
  unit: "Money, Banking & Financial Literacy",
  grammarTopic: "Future Forms",

  // The 10 words of the week (meaning + one unique synonym for the matching games)
  words: [
    { id: "save-up", word: "save up (for)", meaning: "To keep money over a period of time so that you can buy something later.", synonym: "put money aside" },
    { id: "pay-off", word: "pay off", meaning: "To pay back all the money you owe.", synonym: "repay" },
    { id: "credit-card-bill", word: "credit card bill", meaning: "The monthly document that shows how much you owe on your credit card.", synonym: "card statement" },
    { id: "take-out-loan", word: "take out a loan", meaning: "To borrow money from a bank that you must pay back with extra money (interest).", synonym: "borrow money" },
    { id: "interest", word: "interest", meaning: "The extra money you pay when you borrow, or receive when you save.", synonym: "return" },
    { id: "budget", word: "budget", meaning: "A plan for how much money you will spend and save over a period of time.", synonym: "spending plan" },
    { id: "cut-back-on", word: "cut back on", meaning: "To spend less money on something.", synonym: "spend less on" },
    { id: "run-out-of-money", word: "run out of money", meaning: "To have no money left.", synonym: "go broke" },
    { id: "pension", word: "pension", meaning: "Money that you receive regularly after you stop working because of your age.", synonym: "retirement income" },
    { id: "splurge", word: "splurge (on)", meaning: "To spend a lot of money on something you don't really need, usually as a treat.", synonym: "overspend" }
  ],

  // Review words from earlier weeks (Vocabulary 2, scored only as retention)
  review: [
    { id: "rv-fall-behind", word: "fall behind", meaning: "To make less progress than other students in your class.", synonym: "lag behind", fromWeek: "2026-11-30" },
    { id: "rv-witness", word: "witness", meaning: "A person who sees a crime or an accident happen.", synonym: "observer", fromWeek: "2026-11-23" }
  ],

  idioms: [
    { id: "make-ends-meet", word: "make ends meet", meaning: "To have just enough money to pay for the things you need." },
    { id: "rainy-day", word: "save for a rainy day", meaning: "To keep some money for a time when you might need it unexpectedly." },
    { id: "arm-and-leg", word: "cost an arm and a leg", meaning: "To be very expensive." }
  ],

  vocab1: { minutes: 3, points: 10 },
  vocab2: { minutes: 3, points: 10 },

  grammar: {
    minutes: 5,
    points: 10,
    intro: "Three forms let us stand at a point in the future and look around.",
    rules: [
      {
        name: "Future continuous",
        role: "an action in progress at a moment in the future; also polite questions about plans",
        form: "will be + verb-ing",
        example: "This time next year, I <b>will be working</b> in a bank. <b>Will you be paying</b> by card or in cash?"
      },
      {
        name: "Future perfect",
        role: "an action that will be finished before a future time (usually with by / by the time)",
        form: "will have + past participle",
        example: "By the end of the year, I <b>will have paid off</b> my credit card."
      },
      {
        name: "Future perfect continuous",
        role: "how long an action will have continued by a future point (usually with for)",
        form: "will have been + verb-ing",
        example: "By June, I <b>will have been saving</b> for this trip for two years."
      }
    ],
    error: {
      wrong: "By the time I will retire, I will have saved a lot.",
      right: "By the time I retire, I will have saved a lot.",
      why: "After by the time, when, before and after, use the present simple, not will."
    },
    tags: {
      "f-cont": "Future continuous (will be + -ing)",
      "f-perf": "Future perfect (will have + V3)",
      "f-perf-cont": "Future perfect continuous (for + süre)",
      "time": "Zaman ifadeleri (by / until / by the time)"
    },
    questions: [
      { id: "g1", tag: "f-cont", q: "Don’t call me at eight. I ___ my monthly budget then.", options: ["will do", "will be doing", "will have done"], answer: 1 },
      { id: "g2", tag: "f-perf", q: "By next summer, we ___ the car loan.", options: ["will have paid off", "will be paying off", "pay off"], answer: 0 },
      { id: "g3", tag: "f-perf-cont", q: "In May, she ___ into her pension for ten years.", options: ["will pay", "will have been paying", "will be paid"], answer: 1 },
      { id: "g4", tag: "time", q: "By the time he ___ 40, he will have saved enough for a house.", options: ["will turn", "turns", "will have turned"], answer: 1 },
      { id: "g5", tag: "time", q: "I will have finished paying for the flat ___ 2032.", options: ["until", "by", "since"], answer: 1 }
    ]
  },

  reading: {
    minutes: 15,
    points: 25,
    title: "The Notebook on the Fridge",
    paragraphs: [
      "Kerem is twenty-seven and works as a graphic designer in Izmir. Two years ago, he had a good salary but no idea where it went. Every month, he ran out of money about a week before payday, and he paid for food and petrol with his credit card. Then one January, his credit card bill arrived. It was higher than his rent.",
      "“That was the day I bought a notebook,” Kerem says. He stuck it to the fridge and wrote down everything he spent for a month. The results surprised him. Food delivery alone was costing him almost a quarter of his salary. With the help of his older sister, an accountant, he made a simple budget and decided to cut back on eating out.",
      "The hardest part was the card. Because he had only paid the minimum each month, he was paying a lot of interest. His sister told him to pay off the most expensive debt first, before he started saving seriously. It took him eleven months, but he cleared it completely.",
      "Now Kerem is saving up for a motorbike. Every month, on the day his salary arrives, a fixed amount moves automatically into a separate account. He has also started paying into a private pension, although his friends laugh at him for thinking about retirement so early. “By the time I’m sixty-five,” he tells them, “I’ll have been saving for nearly forty years.”",
      "He has not become boring, he insists. Once a month, he still splurges on something he doesn’t really need, usually concert tickets. “The difference is that now it’s in the budget,” he says. “This time next year, I’ll be riding my motorbike — and I won’t have borrowed a single lira for it.”"
    ],
    questions: [
      { id: "r1", type: "tfng", q: "Kerem’s credit card bill was more than his rent.", answer: "True", words: ["credit-card-bill"] },
      { id: "r2", type: "tfng", q: "Kerem’s sister lent him money to pay off his card.", answer: "Not Given" },
      { id: "r3", type: "tfng", q: "Kerem’s friends think it is a good idea to start a pension at his age.", answer: "False", words: ["pension"] },
      { id: "r4", type: "mcq", q: "What did the notebook show Kerem?", options: ["That his rent was too high.", "That he spent a large part of his salary on food delivery.", "That he was paying too much for petrol."], answer: 1, words: ["budget"] },
      { id: "r5", type: "mcq", q: "Why was Kerem paying a lot of interest?", options: ["He only paid the minimum on his card each month.", "He took out a loan for a motorbike.", "His bank changed the interest rate."], answer: 0, words: ["interest"] },
      { id: "r6", type: "mcq", q: "How does Kerem pay for the motorbike?", options: ["He will take out a bank loan.", "His sister will help him.", "He moves a fixed amount into a separate account every month."], answer: 2, words: ["save-up", "take-out-loan"] },
      { id: "r7", type: "gap", before: "Before payday, Kerem often", after: ".", options: ["paid off his debt", "ran out of money", "saved up"], answer: 1, words: ["run-out-of-money"] },
      { id: "r8", type: "gap", before: "He decided to", after: "eating out.", options: ["splurge on", "pay off", "cut back on"], answer: 2, words: ["cut-back-on"] },
      { id: "r9", type: "gap", before: "Once a month, Kerem still", after: "concert tickets.", options: ["splurges on", "saves up for", "cuts back on"], answer: 0, words: ["splurge"] }
    ]
  },

  writing: {
    minutes: 8,
    points: 20,
    title: "Leyla’s First Year of Work",
    // {n} marks gap n. Each phrase in the box is used once.
    text: "When Leyla started her first job in Istanbul, she found it hard to {1}. Renting a flat in the city centre {2}, and by the twentieth of every month she had usually {3}. To buy a laptop for work, she had also {4}, but the {5} on it was much higher than she expected. One weekend, her brother helped her write a monthly {6}. Leyla decided to {7} taxis and takeaway coffee, and she stopped {8} on new clothes every weekend. She also started paying a small amount into a {9}, because she knows she will need money when she is old. Now she keeps a little in a separate account every month, just to {10}.",
    gaps: {
      1: { answer: "make ends meet", word: "make-ends-meet" },
      2: { answer: "costs an arm and a leg", word: "arm-and-leg" },
      3: { answer: "run out of money", word: "run-out-of-money" },
      4: { answer: "taken out a loan", word: "take-out-loan" },
      5: { answer: "interest", word: "interest" },
      6: { answer: "budget", word: "budget" },
      7: { answer: "cut back on", word: "cut-back-on" },
      8: { answer: "splurging", word: "splurge" },
      9: { answer: "pension", word: "pension" },
      10: { answer: "save for a rainy day", word: "rainy-day" }
    }
  },

  listening: {
    minutes: 8,
    points: 25,
    audio: "listening.mp3",
    previewSeconds: 30,
    maxPlays: 2,
    title: "Money Talk: A Listener Asks for Help",
    // Questions follow the order in which the answers are heard
    questions: [
      { id: "l1", type: "spell", q: "The adviser’s surname: Daniel ______", answers: ["fenwick"] },
      { id: "l2", type: "mcq", q: "What is Maya’s problem?", options: ["She can’t find a job.", "She runs out of money before the end of the month.", "She can’t get a student loan."], answer: 1, words: ["run-out-of-money"] },
      { id: "l3", type: "type", q: "Maya spends about ______ lira a month on food delivery.", answers: ["3000", "3,000", "three thousand"] },
      { id: "l4", type: "spell", q: "The name of the free budgeting app: ______", answers: ["coinly"] },
      { id: "l5", type: "mcq", q: "What does Daniel say about Maya’s credit card?", options: ["She should pay it off before she starts saving.", "She should get a second card.", "She should only pay the minimum."], answer: 0, words: ["pay-off", "interest"] },
      { id: "l6", type: "type", q: "The interest on Maya’s card is ______ per cent a year.", answers: ["48", "forty-eight", "forty eight"], words: ["interest"] },
      { id: "l7", type: "mcq", q: "What does Daniel think about treating yourself?", options: ["It is never a good idea.", "It is fine if it is part of your budget.", "It is only fine after you retire."], answer: 1, words: ["splurge", "budget"] },
      { id: "l8", type: "type", q: "Listeners can join the free money workshop on ______ evening.", answers: ["thursday"] },
      { id: "l9", type: "spell", q: "The workshop is at the library on ______ Street.", answers: ["radley"] }
    ],
    // Shown to the student after the section is checked
    transcript: [
      ["Host", "Good evening and welcome to Money Talk. Every week, we answer your questions about money. With me in the studio is our financial adviser. Could you tell the listeners your name?"],
      ["Daniel", "Of course. I’m Daniel Fenwick. That’s F, E, N, W, I, C, K."],
      ["Host", "Thank you, Daniel. Our first message tonight is from Maya, a university student. She writes: I have a part-time job, but I always run out of money before the end of the month. What am I doing wrong?"],
      ["Daniel", "That’s a very common problem. The first step is to find out where the money goes. I’d ask Maya to write down everything she spends for one month. Many young people discover that small things, like coffee and food delivery, add up very quickly."],
      ["Host", "Maya says she spends about three thousand lira a month on food delivery."],
      ["Daniel", "Then that’s the first thing to cut back on. A good budget doesn’t have to be complicated. There’s a free app called Coinly. That’s C, O, I, N, L, Y. It shows you every week how much you have left."],
      ["Host", "Maya also says she has a credit card, and she only pays the minimum each month."],
      ["Daniel", "That’s the real danger. On her card, the interest is forty-eight per cent a year. If she only pays the minimum, she’ll still be paying for today’s shopping in three years’ time. So my advice is: pay off the card first, and then start saving."],
      ["Host", "Should she stop buying nice things completely?"],
      ["Daniel", "No, not at all. It’s fine to splurge sometimes, as long as it’s part of your budget. If you never treat yourself, you usually give up after a few weeks."],
      ["Host", "Great advice. And for listeners who want to learn more?"],
      ["Daniel", "We run a free money workshop every Thursday evening at the city library on Radley Street. That’s R, A, D, L, E, Y. Everyone is welcome."],
      ["Host", "Daniel Fenwick, thank you very much."],
      ["Daniel", "My pleasure."]
    ]
  }
};

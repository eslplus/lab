/* ESL Plus Weekly Lab — content file
   Week of 14–20 December 2026
   Unit 4: Healthcare Systems & Public Health · Grammar: Noun Clauses & Indirect Questions */
window.LAB_WEEK = {
  id: "2026-12-14",
  start: "2026-12-14",
  end: "2026-12-20",
  unitNo: 4,
  unit: "Healthcare Systems & Public Health",
  grammarTopic: "Noun Clauses & Indirect Questions",

  // The 10 words of the week (meaning + one unique synonym for the matching games)
  words: [
    { id: "book-appointment", word: "book an appointment", meaning: "To arrange a time to see a doctor, dentist or other health worker.", synonym: "schedule a visit" },
    { id: "check-up", word: "check-up", meaning: "A general medical examination to make sure you are healthy.", synonym: "health check" },
    { id: "waiting-list", word: "waiting list", meaning: "A list of people who are waiting for medical treatment or an appointment.", synonym: "backlog" },
    { id: "prescription", word: "prescription", meaning: "A doctor's written instruction that allows you to get a medicine from a pharmacy.", synonym: "medical order" },
    { id: "health-insurance", word: "health insurance", meaning: "An arrangement in which you pay regularly and the company pays some or all of your medical costs.", synonym: "health cover" },
    { id: "emergency-room", word: "emergency room", meaning: "The part of a hospital where people with serious injuries or sudden illness are treated immediately.", synonym: "A&E" },
    { id: "side-effect", word: "side effect", meaning: "An unwanted effect of a medicine, in addition to the effect it is meant to have.", synonym: "unwanted effect" },
    { id: "get-vaccinated", word: "get vaccinated", meaning: "To receive an injection that protects you from a disease.", synonym: "get a shot" },
    { id: "healthy-habits", word: "healthy habits", meaning: "Regular things you do that are good for your health, such as sleeping well and eating fruit.", synonym: "good routines" },
    { id: "sugary-drinks", word: "sugary drinks", meaning: "Drinks with a lot of added sugar, such as cola and many energy drinks.", synonym: "fizzy drinks" }
  ],

  // Review words from earlier weeks (Vocabulary 2, scored only as retention)
  review: [
    { id: "rv-pay-off", word: "pay off", meaning: "To pay back all the money you owe.", synonym: "repay", fromWeek: "2026-12-07" },
    { id: "rv-catch-up", word: "catch up", meaning: "To reach the same level as other people after falling behind.", synonym: "make up lost ground", fromWeek: "2026-11-30" }
  ],

  idioms: [
    { id: "prevention-cure", word: "prevention is better than cure", meaning: "It is easier and wiser to stop a problem from happening than to fix it later." },
    { id: "on-the-mend", word: "on the mend", meaning: "Getting better after an illness or injury." },
    { id: "clean-bill", word: "a clean bill of health", meaning: "An official statement from a doctor that someone is healthy." }
  ],

  vocab1: { minutes: 3, points: 10 },
  vocab2: { minutes: 3, points: 10 },

  grammar: {
    minutes: 5,
    points: 10,
    intro: "A noun clause is a whole clause that works like a noun. It is also how we ask polite, indirect questions.",
    rules: [
      {
        name: "Wh- noun clauses",
        role: "after know, understand, explain, ask, wonder; inside the clause use statement word order and no do / does / did",
        form: "verb + wh-word + subject + verb",
        example: "Nobody knows <b>what causes this illness</b>. I don't understand <b>where all the money goes</b>."
      },
      {
        name: "whether / if",
        role: "for yes/no ideas; after a preposition and before to + verb, only whether is possible",
        form: "verb + whether / if + subject + verb",
        example: "I'm not sure <b>if the insurance covers this treatment</b>. It depends on <b>whether you have a prescription</b>."
      },
      {
        name: "Indirect (polite) questions",
        role: "the opening phrase is the question; the rest keeps statement word order",
        form: "Could you tell me / Do you know / I was wondering + wh-word / if + subject + verb",
        example: "Where is the pharmacy? → <b>Could you tell me where the pharmacy is?</b>"
      }
    ],
    error: {
      wrong: "Can you tell me where is the emergency room?",
      right: "Can you tell me where the emergency room is?",
      why: "In an indirect question, the noun clause uses statement word order: subject + verb."
    },
    tags: {
      "order": "Dolaylı soruda kelime sırası (subject + verb)",
      "no-do": "Noun clause içinde do / does / did kullanmamak",
      "whether": "whether / if farkı",
      "subject": "Özne olan noun clause (What … is)"
    },
    questions: [
      { id: "g1", tag: "order", q: "Excuse me, could you tell me where ___?", options: ["is the pharmacy", "the pharmacy is", "does the pharmacy"], answer: 1 },
      { id: "g2", tag: "no-do", q: "I don’t know what ___.", options: ["does this medicine do", "this medicine does", "this medicine do"], answer: 1 },
      { id: "g3", tag: "whether", q: "It depends on ___ you have health insurance.", options: ["if", "whether", "that"], answer: 1 },
      { id: "g4", tag: "whether", q: "I can’t decide ___ to have the operation.", options: ["if", "whether", "that"], answer: 1 },
      { id: "g5", tag: "subject", q: "What patients need most ___ clear information.", options: ["is", "are", "be"], answer: 0 }
    ]
  },

  reading: {
    minutes: 15,
    points: 25,
    title: "Murat Finally Sees a Doctor",
    paragraphs: [
      "Murat is thirty-four and works long hours in an office in Ankara. For years, he never went to the doctor. “I didn’t see why I needed a check-up when I felt fine,” he says. He drank three or four sugary drinks a day, slept about five hours a night and took the lift to the second floor.",
      "Then, last spring, he started to feel tired all the time. His sister kept asking him whether he was all right, and in the end he agreed to see someone. Booking an appointment was not easy. The family clinic’s phone line was always busy, and when he finally tried online, the first free slot was three weeks away.",
      "One evening, he felt so dizzy that he went to the emergency room. After a long wait, a young doctor did some tests. She explained that his blood pressure was very high and that he needed a full check-up as soon as possible. “What surprised me,” Murat says, “was how calm she was. She told me exactly what to do next.”",
      "At the clinic, his family doctor wrote him a prescription and warned him about a possible side effect: he might feel tired for the first few days. She also referred him to a heart specialist. That was the hard part — he was put on a waiting list for two months. His health insurance covered most of the costs, but not all of them.",
      "While he waited, Murat decided to change what he could. He stopped buying cola, started walking to work and went to bed before midnight. In autumn, he even got vaccinated against flu for the first time. “I still don’t know whether these healthy habits will be enough,” he admits. “But I know how I feel now, and that’s a good start.”"
    ],
    questions: [
      { id: "r1", type: "tfng", q: "Before last spring, Murat had regular check-ups.", answer: "False", words: ["check-up"] },
      { id: "r2", type: "tfng", q: "Murat’s sister is a nurse.", answer: "Not Given" },
      { id: "r3", type: "tfng", q: "Murat had to pay for part of his treatment himself.", answer: "True", words: ["health-insurance"] },
      { id: "r4", type: "mcq", q: "Why was it difficult for Murat to book an appointment?", options: ["The clinic was closed in spring.", "The phone line was busy and the first online slot was weeks away.", "He did not have health insurance."], answer: 1, words: ["book-appointment"] },
      { id: "r5", type: "mcq", q: "What did the doctor in the emergency room tell Murat?", options: ["That his blood pressure was very high.", "That he needed an operation.", "That he could go home and rest."], answer: 0, words: ["emergency-room"] },
      { id: "r6", type: "mcq", q: "What did the family doctor warn Murat about?", options: ["The long waiting list.", "The cost of the medicine.", "Feeling tired for the first few days of the medicine."], answer: 2, words: ["side-effect", "prescription"] },
      { id: "r7", type: "gap", before: "Murat waited two months because he was on a", after: "for a heart specialist.", options: ["prescription", "waiting list", "check-up"], answer: 1, words: ["waiting-list"] },
      { id: "r8", type: "gap", before: "Instead of", after: ", Murat now drinks water.", options: ["sugary drinks", "healthy habits", "side effects"], answer: 0, words: ["sugary-drinks"] },
      { id: "r9", type: "gap", before: "In autumn, Murat", after: "against flu for the first time.", options: ["booked an appointment", "got vaccinated", "had a check-up"], answer: 1, words: ["get-vaccinated", "healthy-habits"] }
    ]
  },

  writing: {
    minutes: 8,
    points: 20,
    title: "My Grandfather’s New Routine",
    // {n} marks gap n. Each phrase in the box is used once.
    text: "Last winter, my grandfather fell in the garden, and we took him to the {1}. Luckily, nothing was broken, and after two weeks he was {2}. The doctor wrote a {3} for some pain medicine, but it gave him headaches, which is a common {4}. Since then, he has changed his life. Every January he {5} with his family doctor for an annual {6}. He {7} against flu every autumn, and he has completely stopped buying {8}. “{9},” he always says. Last month, after all the tests, his doctor gave him {10}.",
    gaps: {
      1: { answer: "emergency room", word: "emergency-room" },
      2: { answer: "on the mend", word: "on-the-mend" },
      3: { answer: "prescription", word: "prescription" },
      4: { answer: "side effect", word: "side-effect" },
      5: { answer: "books an appointment", word: "book-appointment" },
      6: { answer: "check-up", word: "check-up" },
      7: { answer: "gets vaccinated", word: "get-vaccinated" },
      8: { answer: "sugary drinks", word: "sugary-drinks" },
      9: { answer: "Prevention is better than cure", word: "prevention-cure" },
      10: { answer: "a clean bill of health", word: "clean-bill" }
    }
  },

  listening: {
    minutes: 8,
    points: 25,
    audio: "listening.mp3",
    previewSeconds: 30,
    maxPlays: 2,
    title: "A Phone Call to the Medical Centre",
    // Questions follow the order in which the answers are heard
    questions: [
      { id: "l1", type: "mcq", q: "Why is Tom calling the medical centre?", options: ["He wants to cancel an appointment.", "He needs a check-up and a new prescription.", "He wants to change his doctor."], answer: 1, words: ["check-up", "prescription"] },
      { id: "l2", type: "spell", q: "Tom’s surname: Tom ______", answers: ["pemberton"] },
      { id: "l3", type: "spell", q: "The doctor’s name: Dr ______", answers: ["okafor"] },
      { id: "l4", type: "type", q: "The appointment is on ______.", answers: ["wednesday"], words: ["book-appointment"] },
      { id: "l5", type: "type", q: "The appointment time is ______.", answers: ["10:15", "10.15", "quarter past ten", "a quarter past ten", "ten fifteen"] },
      { id: "l6", type: "mcq", q: "What does the receptionist say about the side effect?", options: ["Tom should stop the medicine at once.", "Tom should go to the emergency room.", "Tom can ask the pharmacist or the doctor about it."], answer: 2, words: ["side-effect"] },
      { id: "l7", type: "type", q: "Tom should arrive ______ minutes early.", answers: ["10", "ten"] },
      { id: "l8", type: "mcq", q: "What does the receptionist say about the flu vaccine?", options: ["Tom can get vaccinated on the same day.", "The vaccine is only for people over sixty-five.", "There is a long waiting list for it."], answer: 0, words: ["get-vaccinated", "waiting-list"] },
      { id: "l9", type: "spell", q: "The pharmacy is on ______ Road.", answers: ["wexley"] }
    ],
    // Shown to the student after the section is checked
    transcript: [
      ["Receptionist", "Good morning, Brightwell Medical Centre. How can I help you?"],
      ["Tom", "Hello. I was wondering if I could book an appointment. I need a check-up, and I also need a new prescription for my blood pressure tablets."],
      ["Receptionist", "Of course. Could you tell me your name, please?"],
      ["Tom", "Yes, it’s Tom Pemberton. That’s P, E, M, B, E, R, T, O, N."],
      ["Receptionist", "Thank you, Mr Pemberton. And do you know who your family doctor is?"],
      ["Tom", "I think it’s Dr Okafor."],
      ["Receptionist", "That’s right. Dr Okafor, O, K, A, F, O, R. Let me see when she’s free. There’s a short waiting list this week, but I can offer you Wednesday morning."],
      ["Tom", "Wednesday is fine. Do you know what time it would be?"],
      ["Receptionist", "Quarter past ten. So, Wednesday at ten fifteen."],
      ["Tom", "Great. Can I ask you something else? The tablets sometimes make me feel dizzy. Do you know whether that’s normal?"],
      ["Receptionist", "Dizziness can be a side effect, but I’m not a doctor. You can ask the pharmacist today, or talk to Dr Okafor about it on Wednesday. If you feel very unwell, of course, go to the emergency room."],
      ["Tom", "OK, thank you. Is there anything I need to bring?"],
      ["Receptionist", "Just your health insurance card. And please arrive ten minutes early, because the nurse will check your blood pressure first."],
      ["Tom", "Ten minutes early. No problem. Oh, and I’ve been meaning to get vaccinated against flu."],
      ["Receptionist", "Good idea. The nurse can do that on the same day, after your check-up. There’s no waiting list for the flu vaccine at the moment."],
      ["Tom", "Perfect. And could you tell me where I can collect my prescription afterwards?"],
      ["Receptionist", "The pharmacy is right next to us, on Wexley Road. That’s W, E, X, L, E, Y."],
      ["Tom", "Thank you so much for your help."],
      ["Receptionist", "You’re welcome, Mr Pemberton. See you on Wednesday."]
    ]
  }
};

/* ESL Plus Weekly Lab — settings
   sheetEndpoint: the Google Apps Script web app URL (leave empty for demo mode).
   weeks: every published week (id = the Monday the week starts; start/end = dates).
   The newest week opens by default; older weeks stay available in the week picker. */
window.LAB_CONFIG = {
  sheetEndpoint: "https://script.google.com/macros/s/AKfycbz601C9RAkObDJ2AZo6z5Bvh6FtXUVs2YuaS8LO2txNKzITIfdYArtfuYu-KNC5oZFc/exec",

  teachers: [
    "Aleyna Berfin Yalçın",
    "Beyza Akbaba",
    "Büşra Yurdagül",
    "Ecem Kopuz",
    "Feyza Nur Çelik",
    "Hüseyin Kürşad Dağdeviren",
    "İrem Naz Akkuş",
    "Memet Mert Aydoğan",
    "Sarp Erdem Özdil",
    "Selin Tütüncü"
  ],

  packages: [
    "B Grubu",
    "IELTS Paketi",
    "Birebir Genel",
    "Birebir Akademik",
    "Business",
    "Medikal İngilizce Grubu",
    "Temel Grup"
  ],

  weeks: [
    { id: "2026-11-23", start: "2026-11-23", end: "2026-11-29", unit: "Crime, Justice & Rehabilitation" },
    { id: "2026-11-30", start: "2026-11-30", end: "2026-12-06", unit: "Education, Opportunity & Inequality" },
    { id: "2026-12-07", start: "2026-12-07", end: "2026-12-13", unit: "Money, Banking & Financial Literacy" },
    { id: "2026-12-14", start: "2026-12-14", end: "2026-12-20", unit: "Healthcare Systems & Public Health" }
  ]
};

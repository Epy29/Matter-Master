// =====================================================
// lang.js
// All the words shown in Matter Master, in Bahasa Melayu (ms)
// and English (en), plus the data for the lab and quizzes.
// To fix a word, change it here only.
// =====================================================


// -----------------------------------------------------
// SECTION: Screen text - Bahasa Melayu
// Each key is used in index.html (data-t="key") or in the
// JavaScript files through t("key").
// -----------------------------------------------------
var TEXT = {};

TEXT.ms = {
  // Top bar
  langSwitch: "English",
  soundOn: "🔊 Bunyi",
  soundOff: "🔇 Senyap",
  points: "Mata",
  stepWord: "Langkah",

  // Home screen
  homeTitle: "Selamat datang ke Matter Master!",
  homeLead: "Kenali pepejal, cecair dan gas, dan lihat bagaimana air berubah daripada satu keadaan kepada keadaan yang lain. Pilih mana-mana langkah untuk bermula.",
  menu_learn: "Belajar: Zarah jirim",
  menu_lab: "Makmal perubahan keadaan",
  menu_lo1: "Kuiz 1: Pepejal, cecair atau gas?",
  menu_lo2: "Kuiz 2: Susunan & pergerakan zarah",
  menu_lo3: "Kuiz 3: Ramal perubahan",
  menu_lo4: "Kuiz 4: Pilih penerangan",
  menu_results: "Keputusan saya",
  statusLocked: "🔒 Terkunci",
  statusDone: "✅ Selesai",
  badgesTitle: "Lencana saya",
  reset: "↻ Mula semula",
  resetConfirm: "Padam semua markah dan mula semula?",
  newBadge: "Lencana baharu",

  // States of matter
  solid: "Pepejal",
  liquid: "Cecair",
  gas: "Gas",

  // Learn screen
  learnTitle: "Zarah dalam pepejal, cecair dan gas",
  learnLead: "Semua jirim terdiri daripada zarah yang sangat kecil. Perhatikan bagaimana zarah tersusun dan bergerak.",
  pause: "⏸ Berhenti",
  play: "▶ Mula",
  factArranged: "Susunan",
  factMove: "Gerakan",
  factExample: "Contoh",
  solidArr: "Sangat rapat dan tersusun seragam",
  solidMove: "Bergetar di tempat sendiri sahaja",
  solidEx: "Ais, batu, buku",
  liquidArr: "Rapat tetapi tidak tersusun",
  liquidMove: "Bergerak bebas dan menggelongsor antara satu sama lain",
  liquidEx: "Air, susu, jus",
  gasArr: "Sangat jauh antara satu sama lain",
  gasMove: "Bergerak laju ke semua arah dan memenuhi ruang",
  gasEx: "Wap air, udara",
  nextLab: "Seterusnya: Makmal ▶",

  // Lab screen
  labTitle: "Makmal perubahan keadaan air",
  labLead: "Gerakkan termometer atau tekan Panaskan / Sejukkan. Perhatikan apa yang berlaku kepada zarah air.",
  temperature: "Suhu",
  stateNow: "Keadaan",
  heat: "Panaskan",
  cool: "Sejukkan",
  labScale: "Air membeku dan ais melebur pada 0 °C. Air mendidih pada 100 °C.",
  gainHeat: "Menerima haba",
  loseHeat: "Kehilangan haba",
  change_melting: "Peleburan",
  change_freezing: "Pembekuan",
  change_boiling: "Pendidihan / Penyejatan",
  change_condensation: "Kondensasi",
  labWatchTitle: "Tonton 4 perubahan keadaan air",
  watch: "▶ Tonton",
  watched: "Sudah ditonton",
  nextQuiz: "Seterusnya: Kuiz ▶",

  // Words used in every quiz
  score: "Markah",
  correct: "Betul!",
  wrong: "Kurang tepat.",
  answerIs: "Jawapan betul:",
  passed: "🎉 Tahniah, anda lulus!",
  notPassed: "Belum lulus. Cuba lagi!",
  tryAgain: "↻ Cuba lagi",
  continue: "Teruskan ▶",
  check: "Semak",
  next: "Soalan seterusnya ▶",
  seeScore: "Lihat markah ▶",
  std_lo1: "Lulus: sekurang-kurangnya 4 daripada 5 betul",
  std_lo2: "Lulus: ketiga-tiga keadaan betul",
  std_lo3: "Lulus: sekurang-kurangnya 4 daripada 5 ramalan betul",
  std_lo4: "Lulus: sekurang-kurangnya 4 daripada 5 penerangan betul",

  // Quiz 1
  lo1Title: "Kuiz 1: Pepejal, cecair atau gas?",
  lo1Lead: "Seret setiap gambar ke dalam kotak yang betul (atau klik gambar, kemudian klik kotak).",

  // Quiz 2
  lo2Title: "Kuiz 2: Bagaimana zarah tersusun dan bergerak?",
  lo2Lead: "Lihat animasi zarah. Pilih susunan dan gerakan zarah yang betul.",
  arrangeQ: "Bagaimanakah zarah tersusun?",
  moveQ: "Bagaimanakah zarah bergerak?",
  why_solid: "Zarah pepejal sangat rapat dan tersusun, jadi ia hanya boleh bergetar.",
  why_liquid: "Zarah cecair rapat tetapi tidak tersusun, jadi ia boleh menggelongsor dan cecair boleh mengalir.",
  why_gas: "Zarah gas sangat jauh antara satu sama lain dan bergerak laju ke semua arah.",

  // Quiz 3
  lo3Title: "Kuiz 3: Ramal perubahan keadaan",
  lo3Lead: "Baca situasi. Ramalkan keadaan jirim yang baharu dan namakan perubahan itu.",
  startState: "Keadaan sekarang",  newStateQ: "Apakah keadaan jirim yang baharu?",
  changeQ: "Apakah nama perubahan ini?",

  // Quiz 4
  lo4Title: "Kuiz 4: Pilih penerangan yang betul",
  lo4Lead: "Baca situasi. Pilih penerangan yang BETUL daripada dua pilihan.",
  lo4Question: "Penerangan manakah yang betul?",
  lo4Vapour: "● wap air di udara",
  lo4Drop: "● titisan air",
  seeResults: "Lihat keputusan ▶",

  // Results screen
  resultsTitle: "Keputusan saya",
  resultsLead: "Markah setiap objektif pembelajaran berbanding standard lulus.",
  colObjective: "Objektif",
  colScore: "Markah",
  colStandard: "Standard",
  colStatus: "Status",
  res_lo1: "LO1: Kelaskan pepejal, cecair dan gas",
  res_lo2: "LO2: Terangkan susunan & gerakan zarah",
  res_lo3: "LO3: Ramal perubahan apabila dipanaskan atau disejukkan",
  res_lo4: "LO4: Pilih penerangan situasi harian",
  statusPass: "✅ Lulus",
  statusFail: "❌ Belum lulus",
  statusNone: "— Belum dibuat",
  totalPoints: "Jumlah mata",
  backHome: "🏠 Laman utama"
};


// -----------------------------------------------------
// SECTION: Screen text - English
// Same keys as above, in English.
// -----------------------------------------------------
TEXT.en = {
  // Top bar
  langSwitch: "Bahasa Melayu",
  soundOn: "🔊 Sound",
  soundOff: "🔇 Muted",
  points: "Points",
  stepWord: "Step",

  // Home screen
  homeTitle: "Welcome to Matter Master!",
  homeLead: "Get to know solids, liquids and gases, and see how water changes from one state to another. Pick any step to begin.",
  menu_learn: "Learn: Particles of matter",
  menu_lab: "Change of state lab",
  menu_lo1: "Quiz 1: Solid, liquid or gas?",
  menu_lo2: "Quiz 2: Particle arrangement & movement",
  menu_lo3: "Quiz 3: Predict the change",
  menu_lo4: "Quiz 4: Choose the explanation",
  menu_results: "My results",
  statusLocked: "🔒 Locked",
  statusDone: "✅ Done",
  badgesTitle: "My badges",
  reset: "↻ Start over",
  resetConfirm: "Delete all scores and start over?",
  newBadge: "New badge",

  // States of matter
  solid: "Solid",
  liquid: "Liquid",
  gas: "Gas",

  // Learn screen
  learnTitle: "Particles in a solid, a liquid and a gas",
  learnLead: "All matter is made of tiny particles. Watch how the particles are arranged and how they move.",
  pause: "⏸ Pause",
  play: "▶ Play",
  factArranged: "Arranged",
  factMove: "Movement",
  factExample: "Example",
  solidArr: "Packed very close together in neat rows",
  solidMove: "Only vibrate (shake) in place",
  solidEx: "Ice, stone, book",
  liquidArr: "Close together but not in neat rows",
  liquidMove: "Move freely and slide past each other",
  liquidEx: "Water, milk, juice",
  gasArr: "Far apart from each other",
  gasMove: "Move fast in all directions and fill the space",
  gasEx: "Steam, air",
  nextLab: "Next: Lab ▶",

  // Lab screen
  labTitle: "Water change-of-state lab",
  labLead: "Move the thermometer or press Heat / Cool. Watch what happens to the water particles.",
  temperature: "Temperature",
  stateNow: "State",
  heat: "Heat",
  cool: "Cool",
  labScale: "Water freezes and ice melts at 0 °C. Water boils at 100 °C.",
  gainHeat: "Gains heat",
  loseHeat: "Loses heat",
  change_melting: "Melting",
  change_freezing: "Freezing",
  change_boiling: "Boiling / Evaporation",
  change_condensation: "Condensation",
  labWatchTitle: "Watch the 4 changes of state of water",
  watch: "▶ Watch",
  watched: "Watched",
  nextQuiz: "Next: Quiz ▶",

  // Words used in every quiz
  score: "Score",
  correct: "Correct!",
  wrong: "Not quite.",
  answerIs: "Correct answer:",
  passed: "🎉 Well done, you passed!",
  notPassed: "Not passed yet. Try again!",
  tryAgain: "↻ Try again",
  continue: "Continue ▶",
  check: "Check",
  next: "Next question ▶",
  seeScore: "See score ▶",
  std_lo1: "Pass: at least 4 out of 5 correct",
  std_lo2: "Pass: all 3 states correct",
  std_lo3: "Pass: at least 4 out of 5 predictions correct",
  std_lo4: "Pass: at least 4 out of 5 explanations correct",

  // Quiz 1
  lo1Title: "Quiz 1: Solid, liquid or gas?",
  lo1Lead: "Drag each picture into the correct box (or click a picture, then click a box).",

  // Quiz 2
  lo2Title: "Quiz 2: How are the particles arranged and how do they move?",
  lo2Lead: "Watch the particle animation. Choose the correct arrangement and movement.",
  arrangeQ: "How are the particles arranged?",
  moveQ: "How do the particles move?",
  why_solid: "Solid particles are packed close in neat rows, so they can only vibrate.",
  why_liquid: "Liquid particles are close but not in rows, so they slide past each other and a liquid can flow.",
  why_gas: "Gas particles are far apart and move fast in all directions.",

  // Quiz 3
  lo3Title: "Quiz 3: Predict the change of state",
  lo3Lead: "Read the situation. Predict the new state of matter and name the change.",
  startState: "State now",  newStateQ: "What is the new state of matter?",
  changeQ: "What is this change called?",

  // Quiz 4
  lo4Title: "Quiz 4: Choose the correct explanation",
  lo4Lead: "Read the situation. Choose the CORRECT explanation out of the two options.",
  lo4Question: "Which explanation is correct?",
  lo4Vapour: "● water vapour in the air",
  lo4Drop: "● water drops",
  seeResults: "See results ▶",

  // Results screen
  resultsTitle: "My results",
  resultsLead: "Your score for each learning objective against its pass standard.",
  colObjective: "Objective",
  colScore: "Score",
  colStandard: "Standard",
  colStatus: "Status",
  res_lo1: "LO1: Classify solids, liquids and gases",
  res_lo2: "LO2: Describe particle arrangement & movement",
  res_lo3: "LO3: Predict changes when heated or cooled",
  res_lo4: "LO4: Choose the explanation of an everyday situation",
  statusPass: "✅ Passed",
  statusFail: "❌ Not passed",
  statusNone: "— Not done",
  totalPoints: "Total points",
  backHome: "🏠 Home"
};


// -----------------------------------------------------
// SECTION: Lab data - the 4 changes of state of water
// from / to = start and end temperature of the animation.
// captions  = the lines shown one by one while it plays.
// -----------------------------------------------------
var LAB_CHANGES = [
  {
    id: "melting", from: -10, to: 20, heating: true, icon: "🍦",
    example: { ms: "Aiskrim cair di bawah cahaya matahari", en: "Ice cream melting in the sun" },
    captions: {
      ms: ["Ini ais (pepejal). Zarahnya sangat rapat, tersusun dan hanya bergetar.",
           "Ais menerima haba daripada persekitaran. Suhu naik.",
           "Pada 0 °C, zarah bergetar lebih kuat dan mula bergerak bebas.",
           "Ais melebur menjadi air (cecair). Proses ini dipanggil PELEBURAN."],
      en: ["This is ice (solid). Its particles are packed close in rows and only vibrate.",
           "The ice gains heat from the surroundings. The temperature rises.",
           "At 0 °C the particles shake harder and start to move freely.",
           "The ice melts into water (liquid). This is called MELTING."]
    }
  },
  {
    id: "freezing", from: 20, to: -10, heating: false, icon: "🧊",
    example: { ms: "Air menjadi ais di dalam peti sejuk beku", en: "Water turning into ice in the freezer" },
    captions: {
      ms: ["Ini air (cecair). Zarahnya rapat dan bergerak bebas.",
           "Air kehilangan haba ke persekitaran, contohnya di dalam peti sejuk beku.",
           "Pada 0 °C, zarah bergerak lebih perlahan dan mula tersusun.",
           "Air membeku menjadi ais (pepejal). Proses ini dipanggil PEMBEKUAN."],
      en: ["This is water (liquid). Its particles are close and move freely.",
           "The water loses heat to the surroundings, for example in a freezer.",
           "At 0 °C the particles slow down and start to line up.",
           "The water freezes into ice (solid). This is called FREEZING."]
    }
  },
  {
    id: "boiling", from: 60, to: 110, heating: true, icon: "♨️",
    example: { ms: "Wap keluar dari cerek yang mendidih", en: "Steam coming out of a boiling kettle" },
    captions: {
      ms: ["Ini air (cecair) di dalam cerek.",
           "Air menerima haba. Zarah bergerak semakin laju.",
           "Pada 100 °C air mendidih. (Air juga menyejat perlahan-lahan pada suhu di bawah 100 °C.)",
           "Zarah terlepas dan bergerak jauh: air menjadi wap air (gas). Ini PENDIDIHAN / PENYEJATAN."],
      en: ["This is water (liquid) in a kettle.",
           "The water gains heat. The particles move faster and faster.",
           "At 100 °C the water boils. (Water also evaporates slowly below 100 °C.)",
           "The particles escape and spread far apart: water becomes water vapour (gas). This is BOILING / EVAPORATION."]
    }
  },
  {
    id: "condensation", from: 110, to: 40, heating: false, icon: "👓",
    example: { ms: "Cermin mata berkabus apabila keluar dari kereta berhawa dingin", en: "Glasses fogging up after leaving an air-conditioned car" },
    captions: {
      ms: ["Ini wap air (gas). Zarahnya jauh dan bergerak sangat laju.",
           "Wap air menyentuh sesuatu yang sejuk dan kehilangan haba.",
           "Zarah bergerak lebih perlahan dan berkumpul rapat semula.",
           "Wap air bertukar menjadi titisan air (cecair). Proses ini dipanggil KONDENSASI."],
      en: ["This is water vapour (gas). Its particles are far apart and move very fast.",
           "The water vapour touches something cold and loses heat.",
           "The particles slow down and come close together again.",
           "The water vapour turns into water drops (liquid). This is called CONDENSATION."]
    }
  }
];


// -----------------------------------------------------
// SECTION: Quiz 1 data - everyday items to classify
// Five of these are picked at random for each attempt.
// -----------------------------------------------------
var LO1_ITEMS = [
  { icon: "🧊", state: "solid",  ms: "Kiub ais",          en: "Ice cube" },
  { icon: "🪨", state: "solid",  ms: "Batu",              en: "Stone" },
  { icon: "📕", state: "solid",  ms: "Buku",              en: "Book" },
  { icon: "🥄", state: "solid",  ms: "Sudu",              en: "Spoon" },
  { icon: "🥛", state: "liquid", ms: "Susu",              en: "Milk" },
  { icon: "🧃", state: "liquid", ms: "Jus oren",          en: "Orange juice" },
  { icon: "💧", state: "liquid", ms: "Air",               en: "Water" },
  { icon: "🍯", state: "liquid", ms: "Madu",              en: "Honey" },
  { icon: "♨️", state: "gas",    ms: "Wap air",           en: "Steam" },
  { icon: "💨", state: "gas",    ms: "Udara",             en: "Air" },
  { icon: "🎈", state: "gas",    ms: "Udara dalam belon", en: "Air inside a balloon" },
  { icon: "O₂", state: "gas",    ms: "Oksigen",           en: "Oxygen" }
];


// -----------------------------------------------------
// SECTION: Quiz 3 data - heating and cooling situations
// from / to = state before and after, change = name of the change.
// Each attempt picks 5 of these, with all 4 changes included.
// -----------------------------------------------------
var LO3_SCENARIOS = [
  {
    icon: "🍦", from: "solid", to: "liquid", change: "melting",
    text: { ms: "Aiskrim (pepejal) dibiarkan di bawah cahaya matahari yang panas.", en: "An ice cream (solid) is left under the hot sun." },
    why:  { ms: "Aiskrim menerima haba dan melebur menjadi cecair. Ini peleburan.", en: "The ice cream gains heat and melts into a liquid. This is melting." }
  },
  {
    icon: "🧈", from: "solid", to: "liquid", change: "melting",
    text: { ms: "Ibu memanaskan seketul mentega (pepejal) di dalam kuali.", en: "Mother heats a block of butter (solid) in a pan." },
    why:  { ms: "Mentega menerima haba dan melebur menjadi cecair. Ini peleburan.", en: "The butter gains heat and melts into a liquid. This is melting." }
  },
  {
    icon: "🫖", from: "liquid", to: "gas", change: "boiling",
    text: { ms: "Air (cecair) di dalam cerek dipanaskan hingga 100 °C.", en: "Water (liquid) in a kettle is heated to 100 °C." },
    why:  { ms: "Air menerima haba, mendidih dan menjadi wap air (gas). Ini pendidihan.", en: "The water gains heat, boils and becomes steam (gas). This is boiling." }
  },
  {
    icon: "👕", from: "liquid", to: "gas", change: "boiling",
    text: { ms: "Baju basah dijemur di bawah cahaya matahari. Lama-kelamaan air (cecair) pada baju itu hilang.", en: "Wet clothes are hung under the sun. After a while, the water (liquid) on them is gone." },
    why:  { ms: "Air menerima haba dan menyejat menjadi wap air (gas). Ini penyejatan.", en: "The water gains heat and evaporates into water vapour (gas). This is evaporation." }
  },
  {
    icon: "♨️", from: "gas", to: "liquid", change: "condensation",
    text: { ms: "Wap air (gas) daripada cerek disejukkan hingga 50 °C.", en: "Steam (gas) from a kettle is cooled to 50 °C." },
    why:  { ms: "Wap air kehilangan haba dan menjadi air (cecair). Ini kondensasi.", en: "The steam loses heat and becomes water (liquid). This is condensation." }
  },
  {
    icon: "🧊", from: "liquid", to: "solid", change: "freezing",
    text: { ms: "Air (cecair) dalam bekas ais disejukkan hingga 0 °C di dalam peti sejuk beku.", en: "Water (liquid) in an ice tray is cooled to 0 °C in the freezer." },
    why:  { ms: "Air kehilangan haba dan membeku menjadi ais (pepejal). Ini pembekuan.", en: "The water loses heat and freezes into ice (solid). This is freezing." }
  },
  {
    icon: "🪞", from: "gas", to: "liquid", change: "condensation",
    text: { ms: "Wap air (gas) daripada mandi air panas menyentuh cermin bilik air yang sejuk.", en: "Water vapour (gas) from a hot shower touches the cold bathroom mirror." },
    why:  { ms: "Wap air menjadi sejuk dan bertukar menjadi titisan air (cecair) pada cermin. Ini kondensasi.", en: "The water vapour cools and turns into water drops (liquid) on the mirror. This is condensation." }
  },
  {
    icon: "🧃", from: "liquid", to: "solid", change: "freezing",
    text: { ms: "Jus oren (cecair) dimasukkan ke dalam peti sejuk beku pada −5 °C.", en: "Orange juice (liquid) is put in a freezer at −5 °C." },
    why:  { ms: "Jus oren kehilangan haba dan menjadi aiskrim batang (pepejal). Ini pembekuan.", en: "The juice loses heat and becomes an ice pop (solid). This is freezing." }
  },
  {
    icon: "☁️", from: "gas", to: "liquid", change: "condensation",
    text: { ms: "Wap air (gas) naik tinggi ke langit dan disejukkan oleh udara yang sejuk.", en: "Water vapour (gas) rises high into the sky and is cooled by cold air." },
    why:  { ms: "Wap air menjadi titisan air (cecair) yang membentuk awan dan hujan. Ini kondensasi.", en: "The water vapour becomes water drops (liquid) that form clouds and rain. This is condensation." }
  }
];


// -----------------------------------------------------
// SECTION: Quiz 4 data - everyday situations
// Each situation has 2 explanations: "right" is true,
// "wrong" is a common mistake. They are shown in random order.
// -----------------------------------------------------
var LO4_SCENARIOS = [
  {
    icon: "🥤",
    text:  { ms: "Pada hari yang panas, Aina meletakkan segelas air ais di atas meja. Selepas beberapa minit, titisan air terbentuk di bahagian luar gelas. Kenapa?",
             en: "On a hot day, Aina puts a glass of ice water on the table. After a few minutes, water drops form on the outside of the glass. Why?" },
    right: { ms: "Wap air di udara menyentuh gelas yang sejuk, menjadi sejuk dan terkondensasi menjadi titisan air.",
             en: "Water vapour in the air touches the cold glass, cools down and condenses into water drops." },
    wrong: { ms: "Air ais di dalam gelas meresap keluar melalui dinding gelas.",
             en: "The ice water inside the glass leaks out through the glass." }
  },
  {
    icon: "👓",
    text:  { ms: "Cermin mata Encik Borhan menjadi berkabus apabila dia keluar dari keretanya yang berhawa dingin. Kenapa?",
             en: "Encik Borhan's glasses fog up when he steps out of his air-conditioned car. Why?" },
    right: { ms: "Cermin mata itu sejuk. Wap air di udara panas di luar terkondensasi menjadi titisan air yang halus pada cermin mata.",
             en: "The glasses are cold. Water vapour in the warm air outside condenses into tiny water drops on them." },
    wrong: { ms: "Haba daripada matahari mencairkan kanta cermin mata.",
             en: "Heat from the sun melts the lenses of the glasses." }
  },
  {
    icon: "🥫",
    text:  { ms: "Ali mengambil setin minuman sejuk dari peti sejuk. Tidak lama kemudian, tin itu menjadi basah di bahagian luar. Kenapa?",
             en: "Ali takes a cold can of drink out of the fridge. Soon, the outside of the can is wet. Why?" },
    right: { ms: "Wap air di udara kehilangan haba apabila menyentuh tin yang sejuk dan bertukar menjadi cecair.",
             en: "Water vapour in the air loses heat when it touches the cold can and turns into liquid." },
    wrong: { ms: "Minuman di dalam tin berpeluh keluar melalui tin.",
             en: "The drink inside the can sweats out through the metal." }
  },
  {
    icon: "🌿",
    text:  { ms: "Pada waktu pagi yang sejuk, terdapat titisan air (embun) pada daun-daun di taman walaupun hujan tidak turun. Kenapa?",
             en: "On a cool morning, there are water drops (dew) on the leaves in the garden even though it did not rain. Why?" },
    right: { ms: "Wap air di udara menjadi sejuk pada waktu malam dan terkondensasi menjadi titisan air pada daun.",
             en: "Water vapour in the air cools down at night and condenses into water drops on the leaves." },
    wrong: { ms: "Daun-daun menghasilkan air apabila mereka bernafas pada waktu malam.",
             en: "The leaves make water when they breathe at night." }
  },
  {
    icon: "🍲",
    text:  { ms: "Ibu memasak sup di dalam periuk bertutup. Apabila tudung periuk dibuka, terdapat titisan air di bahagian dalam tudung. Kenapa?",
             en: "Mother cooks soup in a covered pot. When she lifts the lid, there are water drops on the inside of the lid. Why?" },
    right: { ms: "Wap air daripada sup yang panas menyentuh tudung yang lebih sejuk dan terkondensasi menjadi cecair.",
             en: "Water vapour from the hot soup touches the cooler lid and condenses into liquid." },
    wrong: { ms: "Tudung periuk melebur sedikit kerana terlalu panas.",
             en: "The lid melts a little because it is too hot." }
  }
];


// -----------------------------------------------------
// SECTION: Badges
// id matches the activity that gives the badge.
// -----------------------------------------------------
var BADGES = [
  { id: "lab", icon: "🔬", ms: "Penjelajah Makmal", en: "Lab Explorer" },
  { id: "lo1", icon: "🗂️", ms: "Pengelas Hebat",    en: "Super Sorter" },
  { id: "lo2", icon: "🔍", ms: "Mata Zarah",        en: "Particle Eye" },
  { id: "lo3", icon: "❄️", ms: "Pakar Penyejukan",  en: "Cooling Expert" },
  { id: "lo4", icon: "💡", ms: "Saintis Cilik",     en: "Young Scientist" }
];

// ---------- QUESTION DATA ----------
const levels = {
  "UKG-LKG": {
    items: [
      { answer: "Apple", questions: [
          { text: "Which fruit is red and grows on a tree?", keywords: ["fruit", "tree"] },
          { text: "What fruit keeps the doctor away?", keywords: ["doctor"] } ] },
      { answer: "Cow", questions: [
          { text: "Which animal says moo?", keywords: ["moo", "cow"] } ] },
      { answer: "Sun", questions: [
          { text: "What bright star shines in the day sky?", keywords: ["sun", "star", "day"] },
          { text: "What gives us light and warmth?", keywords: ["light", "warm"] } ] },
      { answer: "Fish", questions: [
          { text: "Which animal swims in water and has fins?", keywords: ["swim", "fins"] } ] },
      { answer: "Banana", questions: [
          { text: "Which yellow fruit do monkeys love to eat?", keywords: ["yellow", "monkey", "banana"] } ] },
      { answer: "Rainbow", questions: [
          { text: "What colorful arc appears after rain?", keywords: ["arc", "colorful", "colour", "color", "rain"] } ] },
      { answer: "Dog", questions: [
          { text: "Which animal is man's best friend and barks?", keywords: ["dog", "bark", "friend"] } ] },
      { answer: "Moon", questions: [
          { text: "What shines in the sky at night?", keywords: ["night", "moon"] } ] },
      { answer: "Bird", questions: [
          { text: "Which animal has feathers and can fly?", keywords: ["feather", "fly", "bird"] } ] },
      { answer: "Flower", questions: [
          { text: "What colorful plant part smells sweet and attracts bees?", keywords: ["flower", "petal", "bee"] } ] },
      { answer: "Ball", questions: [
          { text: "What round toy do we kick or throw in games?", keywords: ["round", "ball", "toy"] } ] },
      { answer: "Cat", questions: [
          { text: "Which pet says meow?", keywords: ["cat", "meow", "pet"] } ] },
      { answer: "Milk", questions: [
          { text: "Which white drink comes from cows?", keywords: ["white", "drink", "milk"] } ] },
      { answer: "Tree", questions: [
          { text: "What tall plant has leaves and a trunk?", keywords: ["tree", "trunk", "leaves"] } ] },
      { answer: "Snow", questions: [
          { text: "What white, cold thing falls from the sky in winter?", keywords: ["snow", "winter", "white"] } ] }
    ]
  },

  "Class 1-5": {
    items: [
      { answer: "Water", questions: [
          { text: "What is H2O?", keywords: ["h2o"] },
          { text: "What liquid do we drink every day?", keywords: ["liquid", "drink"] } ] },
      { answer: "Jupiter", questions: [
          { text: "Which is the largest planet in our solar system?", keywords: ["largest", "biggest"] },
          { text: "Which planet has the Great Red Spot?", keywords: ["red spot"] } ] },
      { answer: "Photosynthesis", questions: [
          { text: "What process do plants use to make food from sunlight?", keywords: ["plant", "sunlight", "food"] } ] },
      { answer: "Amazon", questions: [
          { text: "Which is the largest rainforest in the world?", keywords: ["rainforest", "forest"] },
          { text: "Which river carries the most water in the world?", keywords: ["river"] } ] },
      { answer: "Elephant", questions: [
          { text: "Which is the largest land animal?", keywords: ["largest", "land animal", "biggest"] },
          { text: "Which animal has a long trunk?", keywords: ["trunk"] } ] },
      { answer: "Penguin", questions: [
          { text: "Which bird cannot fly but is a good swimmer?", keywords: ["bird", "fly", "swim"] },
          { text: "Which bird lives in very cold Antarctica?", keywords: ["antarctica", "cold", "ice"] } ] },
      { answer: "Volcano", questions: [
          { text: "What mountain releases hot lava from inside the Earth?", keywords: ["lava", "mountain", "hot"] } ] },
      { answer: "Honey", questions: [
          { text: "What sweet food do bees make?", keywords: ["bee", "bees", "sweet"] } ] },
      { answer: "Himalayas", questions: [
          { text: "Which is the highest mountain range in the world?", keywords: ["highest", "tallest", "mountain"] } ] },
      { answer: "Sahara", questions: [
          { text: "Which is the largest hot desert in the world?", keywords: ["desert", "hot", "sahara"] } ] },
      { answer: "Oxygen", questions: [
          { text: "Which gas do humans need to breathe in?", keywords: ["gas", "breathe"] } ] },
      { answer: "Mumbai", questions: [
          { text: "Which Indian city is called the financial capital of India?", keywords: ["mumbai", "financial", "city"] } ] },
      { answer: "Cricket", questions: [
          { text: "Which sport uses a bat, a ball, and wickets?", keywords: ["cricket", "bat", "wicket"] } ] },
      { answer: "Pyramid", questions: [
          { text: "Which ancient monuments in Egypt were built as tombs for kings?", keywords: ["pyramid", "egypt", "tomb"] } ] },
      { answer: "Kangaroo", questions: [
          { text: "Which animal hops and carries its babies in a pouch?", keywords: ["kangaroo", "pouch", "hop"] } ] }
    ]
  },

  "Class 6-10": {
    items: [
      { answer: "Gravity", questions: [
          { text: "What force pulls objects toward the Earth?", keywords: ["force", "pull", "gravity"] },
          { text: "Which force keeps the Moon in orbit around Earth?", keywords: ["orbit", "moon"] } ] },
      { answer: "Mitochondria", questions: [
          { text: "Which organelle is known as the powerhouse of the cell?", keywords: ["powerhouse", "organelle", "cell"] } ] },
      { answer: "Pi", questions: [
          { text: "What is the ratio of a circle's circumference to its diameter?", keywords: ["circle", "circumference", "ratio"] },
          { text: "What is approximately 3.14159?", keywords: ["3.14", "3.1"] } ] },
      { answer: "Oxygen", questions: [
          { text: "Which gas do humans need to breathe in?", keywords: ["gas", "breathe"] },
          { text: "Which element has the symbol O?", keywords: ["symbol", "element"] } ] },
      { answer: "Shakespeare", questions: [
          { text: "Who wrote the play Romeo and Juliet?", keywords: ["romeo", "play", "writer", "wrote"] } ] },
      { answer: "Mughal", questions: [
          { text: "Which dynasty built the Taj Mahal?", keywords: ["taj", "dynasty", "mughal"] } ] },
      { answer: "Pacific", questions: [
          { text: "Which is the largest ocean on Earth?", keywords: ["ocean", "largest", "biggest"] } ] },
      { answer: "Newton", questions: [
          { text: "Which scientist formulated the three laws of motion?", keywords: ["scientist", "laws", "motion", "newton"] } ] },
      { answer: "Democracy", questions: [
          { text: "What system of government lets citizens elect their leaders?", keywords: ["government", "elect", "vote"] } ] },
      { answer: "Nile", questions: [
          { text: "Which is the longest river in Africa?", keywords: ["river", "longest", "nile"] } ] },
      { answer: "Electron", questions: [
          { text: "Which negatively charged particle orbits the nucleus?", keywords: ["negative", "particle", "electron"] } ] },
      { answer: "Hydrogen", questions: [
          { text: "Which is the lightest element in the periodic table?", keywords: ["lightest", "element", "hydrogen"] } ] },
      { answer: "Sanskrit", questions: [
          { text: "Which ancient language is the root of many Indian languages?", keywords: ["ancient", "language", "sanskrit"] } ] },
      { answer: "Chess", questions: [
          { text: "Which board game is played with a king and a queen?", keywords: ["board", "game", "chess"] } ] },
      { answer: "Ozone", questions: [
          { text: "Which layer protects us from harmful ultraviolet rays?", keywords: ["layer", "ultraviolet", "ozone"] } ] }
    ]
  },

  "Class 11-12": {
    items: [
      { answer: "Mitosis", questions: [
          { text: "What type of cell division produces two identical daughter cells?", keywords: ["identical", "division", "daughter"] },
          { text: "Which phase of the cell cycle includes mitosis?", keywords: ["phase", "cell cycle"] } ] },
      { answer: "Entropy", questions: [
          { text: "What thermodynamic quantity measures disorder in a system?", keywords: ["disorder", "thermodynamic"] } ] },
      { answer: "Derivative", questions: [
          { text: "What measures the rate of change of a function?", keywords: ["rate", "change"] },
          { text: "What is the slope of a tangent line called?", keywords: ["slope", "tangent"] } ] },
      { answer: "Osmosis", questions: [
          { text: "What is the movement of water across a semipermeable membrane called?", keywords: ["semipermeable", "membrane", "water"] } ] },
      { answer: "Keynes", questions: [
          { text: "Which economist advocated government spending during recessions?", keywords: ["economist", "government", "spending", "keynes"] } ] },
      { answer: "Constitution", questions: [
          { text: "Which document is the supreme law of India?", keywords: ["supreme", "law", "constitution"] } ] },
      { answer: "Photon", questions: [
          { text: "What is the particle of light called?", keywords: ["particle", "light", "photon"] } ] },
      { answer: "Isotope", questions: [
          { text: "What are atoms of the same element with different numbers of neutrons called?", keywords: ["neutron", "same element", "isotope"] } ] },
      { answer: "Renaissance", questions: [
          { text: "Which European cultural movement began in Italy in the 14th century?", keywords: ["european", "italy", "renaissance"] } ] },
      { answer: "Inflation", questions: [
          { text: "What economic term describes a general rise in prices over time?", keywords: ["prices", "rise", "inflation"] } ] },
      { answer: "Enzyme", questions: [
          { text: "What biological catalyst speeds up chemical reactions in living things?", keywords: ["catalyst", "biological", "enzyme"] } ] },
      { answer: "Vector", questions: [
          { text: "What quantity has both magnitude and direction?", keywords: ["magnitude", "direction", "vector"] } ] },
      { answer: "Federalism", questions: [
          { text: "What system divides power between a central government and regional governments?", keywords: ["central", "regional", "power", "federal"] } ] },
      { answer: "Covalent", questions: [
          { text: "What type of bond shares electrons between atoms?", keywords: ["share", "electrons", "covalent"] } ] },
      { answer: "Sonnet", questions: [
          { text: "What 14-line poem form did Shakespeare often use?", keywords: ["14", "poem", "sonnet"] } ] }
    ]
  }
};

// ---------- STATE ----------
let selectedLevel = null;
let roundItems = [];
let currentIndex = 0;
let score = 0;
let answered = false;

// ---------- ELEMENTS ----------
const setupScreen = document.getElementById("setup-screen");
const gameScreen = document.getElementById("game-screen");
const resultScreen = document.getElementById("result-screen");
const levelButtons = document.getElementById("level-buttons");
const countSelect = document.getElementById("count-select");
const startBtn = document.getElementById("start-btn");
const roundInfo = document.getElementById("round-info");
const scoreEl = document.getElementById("score");
const answerEl = document.getElementById("answer");
const guessForm = document.getElementById("guess-form");
const guessInput = document.getElementById("guess");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const finalScoreEl = document.getElementById("final-score");
const againBtn = document.getElementById("again-btn");
const changeBtn = document.getElementById("change-btn");

// ---------- HELPERS ----------
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function showScreen(screen) {
  setupScreen.hidden = screen !== setupScreen;
  gameScreen.hidden = screen !== gameScreen;
  resultScreen.hidden = screen !== resultScreen;
}

// ---------- LEVEL SELECTION ----------
function createLevelButtons() {
  Object.keys(levels).forEach(levelName => {
    const btn = document.createElement("button");
    btn.textContent = levelName;
    btn.className = "level-btn";
    btn.addEventListener("click", () => {
      selectedLevel = levelName;
      document.querySelectorAll(".level-btn").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      startBtn.disabled = false;
    });
    levelButtons.appendChild(btn);
  });
}

// ---------- USED-QUESTION TRACKING ----------
const STORAGE_KEY = "reverseQuizUsed";

function getUsed() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch (e) {
    return {};
  }
}

function saveUsed(used) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(used));
  } catch (e) {
    // Storage may be blocked; the quiz still works, but repeats are possible
  }
}

// Picks `count` items from a level, preferring answers not used before
function pickItems(levelName, count) {
  const pool = levels[levelName].items;
  const used = getUsed();
  const usedList = used[levelName] || [];

  let picked = shuffle(pool.filter(item => !usedList.includes(item.answer))).slice(0, count);
  let newUsedList = usedList;

  // Not enough fresh answers left: use what remains, then start a new cycle
  if (picked.length < count) {
    const pickedAnswers = picked.map(item => item.answer);
    const extra = shuffle(pool.filter(item => !pickedAnswers.includes(item.answer)))
      .slice(0, count - picked.length);
    picked = picked.concat(extra);
    newUsedList = [];
  }

  used[levelName] = newUsedList.concat(picked.map(item => item.answer));
  saveUsed(used);
  return picked;
}

// ---------- ROUND ----------
function startRound() {
  const pool = levels[selectedLevel].items;
  const choice = countSelect.value;
  const count = choice === "all" ? pool.length : Math.min(Number(choice), pool.length);

  roundItems = pickItems(selectedLevel, count);
  currentIndex = 0;
  score = 0;
  scoreEl.textContent = score;

  showScreen(gameScreen);
  showCurrent();
}

function showCurrent() {
  const item = roundItems[currentIndex];
  answered = false;

  roundInfo.textContent = `${selectedLevel} · Question ${currentIndex + 1} of ${roundItems.length}`;
  answerEl.textContent = item.answer;
  guessInput.value = "";
  guessInput.disabled = false;
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";
  nextBtn.disabled = true;
  guessInput.focus();
}

function checkGuess(event) {
  event.preventDefault();
  if (answered) return;

  const item = roundItems[currentIndex];
  const guess = guessInput.value.trim().toLowerCase();

  // Correct if the guess contains a keyword from any question for this answer
  const isCorrect = item.questions.some(q =>
    q.keywords.some(keyword => guess.includes(keyword))
  );

  if (isCorrect) {
    score++;
    scoreEl.textContent = score;
    feedbackEl.className = "feedback correct";
    feedbackEl.innerHTML = "<strong>Correct!</strong> Questions for this answer:" + questionList(item);
  } else {
    feedbackEl.className = "feedback wrong";
    feedbackEl.innerHTML = "<strong>Not quite.</strong> Questions for this answer:" + questionList(item);
  }

  answered = true;
  guessInput.disabled = true;
  nextBtn.disabled = false;
}

function questionList(item) {
  const items = item.questions.map(q => `<li>${q.text}</li>`).join("");
  return `<ul>${items}</ul>`;
}

function nextAnswer() {
  currentIndex++;
  if (currentIndex >= roundItems.length) {
    showResult();
  } else {
    showCurrent();
  }
}

function showResult() {
  finalScoreEl.textContent = `${score} / ${roundItems.length}`;
  showScreen(resultScreen);
}

// ---------- EVENTS ----------
guessForm.addEventListener("submit", checkGuess);
nextBtn.addEventListener("click", nextAnswer);
startBtn.addEventListener("click", startRound);
againBtn.addEventListener("click", startRound);
changeBtn.addEventListener("click", () => {
  showScreen(setupScreen);
});

// ---------- START ----------
createLevelButtons();
showScreen(setupScreen);
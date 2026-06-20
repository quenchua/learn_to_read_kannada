const vowels = [
  { kannada: "ಅ", english: "a", sound: "as in about", type: "vowel" },
  { kannada: "ಆ", english: "aa", sound: "long a, as in father", type: "vowel" },
  { kannada: "ಇ", english: "i", sound: "short i, as in pin", type: "vowel" },
  { kannada: "ಈ", english: "ii", aliases: ["ee"], sound: "long ee, as in see", type: "vowel" },
  { kannada: "ಉ", english: "u", sound: "short u, as in put", type: "vowel" },
  { kannada: "ಊ", english: "uu", aliases: ["oo"], sound: "long oo, as in moon", type: "vowel" },
  { kannada: "ಋ", english: "ru", aliases: ["r"], sound: "vocalic r, like ru", type: "vowel" },
  { kannada: "ಎ", english: "e", sound: "short e, as in end", type: "vowel" },
  { kannada: "ಏ", english: "ee", aliases: ["e"], sound: "long e, as in they", type: "vowel" },
  { kannada: "ಐ", english: "ai", sound: "as in aisle", type: "vowel" },
  { kannada: "ಒ", english: "o", sound: "short o", type: "vowel" },
  { kannada: "ಓ", english: "oo", aliases: ["o"], sound: "long o, as in go", type: "vowel" },
  { kannada: "ಔ", english: "au", aliases: ["ou"], sound: "as in cow", type: "vowel" },
  { kannada: "ಅಂ", english: "am", aliases: ["an"], sound: "nasal am", type: "vowel sign" },
  { kannada: "ಅಃ", english: "aha", aliases: ["ah"], sound: "breathy ah", type: "vowel sign" },
];

const consonants = [
  { kannada: "ಕ", english: "ka", sound: "ka", type: "consonant" },
  { kannada: "ಖ", english: "kha", sound: "kha, aspirated ka", type: "consonant" },
  { kannada: "ಗ", english: "ga", sound: "ga", type: "consonant" },
  { kannada: "ಘ", english: "gha", sound: "gha, aspirated ga", type: "consonant" },
  { kannada: "ಙ", english: "nga", aliases: ["ṅa"], sound: "ng as in sing", type: "consonant" },
  { kannada: "ಚ", english: "cha", sound: "cha, as in chair", type: "consonant" },
  { kannada: "ಛ", english: "chha", aliases: ["cha"], sound: "aspirated cha", type: "consonant" },
  { kannada: "ಜ", english: "ja", sound: "ja", type: "consonant" },
  { kannada: "ಝ", english: "jha", sound: "jha, aspirated ja", type: "consonant" },
  { kannada: "ಞ", english: "nya", aliases: ["ña"], sound: "ny as in canyon", type: "consonant" },
  { kannada: "ಟ", english: "ta", aliases: ["ṭa"], sound: "retroflex ta", type: "consonant" },
  { kannada: "ಠ", english: "tha", aliases: ["ṭha"], sound: "retroflex aspirated tha", type: "consonant" },
  { kannada: "ಡ", english: "da", aliases: ["ḍa"], sound: "retroflex da", type: "consonant" },
  { kannada: "ಢ", english: "dha", aliases: ["ḍha"], sound: "retroflex aspirated dha", type: "consonant" },
  { kannada: "ಣ", english: "na", aliases: ["ṇa"], sound: "retroflex na", type: "consonant" },
  { kannada: "ತ", english: "ta", sound: "dental ta", type: "consonant" },
  { kannada: "ಥ", english: "tha", sound: "dental aspirated tha", type: "consonant" },
  { kannada: "ದ", english: "da", sound: "dental da", type: "consonant" },
  { kannada: "ಧ", english: "dha", sound: "dental aspirated dha", type: "consonant" },
  { kannada: "ನ", english: "na", sound: "na", type: "consonant" },
  { kannada: "ಪ", english: "pa", sound: "pa", type: "consonant" },
  { kannada: "ಫ", english: "pha", aliases: ["fa"], sound: "pha or fa in loan words", type: "consonant" },
  { kannada: "ಬ", english: "ba", sound: "ba", type: "consonant" },
  { kannada: "ಭ", english: "bha", sound: "bha, aspirated ba", type: "consonant" },
  { kannada: "ಮ", english: "ma", sound: "ma", type: "consonant" },
  { kannada: "ಯ", english: "ya", sound: "ya", type: "consonant" },
  { kannada: "ರ", english: "ra", sound: "ra", type: "consonant" },
  { kannada: "ಲ", english: "la", sound: "la", type: "consonant" },
  { kannada: "ವ", english: "va", aliases: ["wa"], sound: "va, between va and wa", type: "consonant" },
  { kannada: "ಶ", english: "sha", aliases: ["śa"], sound: "sha", type: "consonant" },
  { kannada: "ಷ", english: "sha", aliases: ["ṣa"], sound: "retroflex sha", type: "consonant" },
  { kannada: "ಸ", english: "sa", sound: "sa", type: "consonant" },
  { kannada: "ಹ", english: "ha", sound: "ha", type: "consonant" },
  { kannada: "ಳ", english: "la", aliases: ["ḷa"], sound: "retroflex la", type: "consonant" },
  { kannada: "ಕ್ಷ", english: "ksha", aliases: ["ksa"], sound: "ksha", type: "compound" },
  { kannada: "ಜ್ಞ", english: "jna", aliases: ["gya"], sound: "jna or gya", type: "compound" },
];

const scriptSections = [
  { title: "Vowels", items: vowels, layout: "reference" },
  { title: "Velar Consonants", items: consonants.slice(0, 5), layout: "family" },
  { title: "Palatal Consonants", items: consonants.slice(5, 10), layout: "family" },
  { title: "Retroflex Consonants", items: consonants.slice(10, 15), layout: "family" },
  { title: "Dental Consonants", items: consonants.slice(15, 20), layout: "family" },
  { title: "Labial Consonants", items: consonants.slice(20, 25), layout: "family" },
  { title: "Semivowels", items: consonants.slice(25, 29), layout: "family" },
  { title: "Sibilants and Aspirate", items: consonants.slice(29, 34), layout: "family" },
  { title: "Compounds", items: consonants.slice(34), layout: "family" },
];

const words = [
  { kannada: "ಅಮ್ಮ", english: "amma", meaning: "mother" },
  { kannada: "ಅಪ್ಪ", english: "appa", meaning: "father" },
  { kannada: "ಮನೆ", english: "mane", meaning: "house" },
  { kannada: "ನೀರು", english: "neeru", aliases: ["niru"], meaning: "water" },
  { kannada: "ಹಣ್ಣು", english: "hannu", meaning: "fruit" },
  { kannada: "ಮಣ್ಣು", english: "mannu", meaning: "soil" },
  { kannada: "ಕೈ", english: "kai", meaning: "hand" },
  { kannada: "ಕಣ್ಣು", english: "kannu", meaning: "eye" },
  { kannada: "ಬಾಳೆ", english: "baale", aliases: ["bale"], meaning: "banana" },
  { kannada: "ಹೂವು", english: "hoovu", aliases: ["huuvu"], meaning: "flower" },
  { kannada: "ಊಟ", english: "oota", aliases: ["uta"], meaning: "meal" },
  { kannada: "ಬೆಳಕು", english: "belaku", meaning: "light" },
];

const allLetters = [...vowels, ...consonants];
const practiced = new Set(JSON.parse(localStorage.getItem("practicedLetters") || "[]"));

const scriptGroups = document.querySelector("#scriptGroups");
const scriptSearch = document.querySelector("#scriptSearch");
const knownCount = document.querySelector("#knownCount");
const audioStatus = document.querySelector("#audioStatus");
const tabs = document.querySelectorAll(".tab");
const views = document.querySelectorAll(".view");

const letterPrompt = document.querySelector("#letterPrompt");
const letterQuizType = document.querySelector("#letterQuizType");
const letterAnswer = document.querySelector("#letterAnswer");
const letterFeedback = document.querySelector("#letterFeedback");
const letterForm = document.querySelector("#letterForm");
let currentLetter = randomItem(allLetters);

const wordPrompt = document.querySelector("#wordPrompt");
const wordMeaning = document.querySelector("#wordMeaning");
const wordMeaningToggle = document.querySelector("#wordMeaningToggle");
const wordAnswer = document.querySelector("#wordAnswer");
const wordFeedback = document.querySelector("#wordFeedback");
const wordForm = document.querySelector("#wordForm");
let currentWord = randomItem(words);

function normalizeAnswer(value) {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z]/g, "");
}

function acceptableAnswers(item) {
  return [item.english, ...(item.aliases || [])].map(normalizeAnswer);
}

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function speak(text) {
  if (!("speechSynthesis" in window)) {
    audioStatus.textContent = "Audio is not available in this browser, but the English reading is shown for every item.";
    return false;
  }

  audioStatus.textContent = "";
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "kn-IN";
  utterance.rate = 0.72;
  const kannadaVoice = window.speechSynthesis
    .getVoices()
    .find((voice) => voice.lang.toLowerCase().startsWith("kn"));
  if (kannadaVoice) {
    utterance.voice = kannadaVoice;
  }
  window.speechSynthesis.speak(utterance);
  return true;
}

function updatePracticedCount() {
  knownCount.textContent = practiced.size;
  localStorage.setItem("practicedLetters", JSON.stringify([...practiced]));
}

function letterCard(item) {
  const card = document.createElement("article");
  card.className = "letter-card";
  card.innerHTML = `
    <span class="tag">${item.type}</span>
    <div class="letter">${item.kannada}</div>
    <div class="roman">${item.english}</div>
    <div class="sound">${item.sound}</div>
    <button type="button">Listen</button>
  `;
  card.querySelector("button").addEventListener("click", () => speak(item.kannada));
  return card;
}

function renderScript() {
  const query = normalizeAnswer(scriptSearch.value);

  scriptGroups.innerHTML = "";
  scriptSections.forEach(({ title, items, layout }) => {
    const filtered = items.filter((item) => {
      const haystack = normalizeAnswer(`${item.kannada} ${item.english} ${item.sound} ${item.type} ${(item.aliases || []).join(" ")}`);
      return !query || haystack.includes(query) || item.kannada.includes(scriptSearch.value.trim());
    });

    if (!filtered.length) {
      return;
    }

    const section = document.createElement("section");
    section.className = "script-section";
    section.innerHTML = `<h3>${title}</h3>`;
    const grid = document.createElement("div");
    grid.className = `letter-grid ${layout === "family" ? "family-grid" : "reference-grid"}`;
    filtered.forEach((item) => grid.append(letterCard(item)));
    section.append(grid);
    scriptGroups.append(section);
  });
}

function setFeedback(node, message, status) {
  node.className = `feedback ${status}`;
  node.textContent = message;
}

function showLetter() {
  currentLetter = randomItem(allLetters);
  letterPrompt.textContent = currentLetter.kannada;
  letterQuizType.textContent = currentLetter.type;
  letterAnswer.value = "";
  setFeedback(letterFeedback, "", "");
  letterAnswer.focus();
}

function checkLetter(event) {
  event.preventDefault();
  const guess = normalizeAnswer(letterAnswer.value);
  if (!guess) {
    setFeedback(letterFeedback, "Try typing the English version first.", "warn");
    return;
  }

  if (acceptableAnswers(currentLetter).includes(guess)) {
    practiced.add(currentLetter.kannada);
    updatePracticedCount();
    setFeedback(letterFeedback, `Correct: ${currentLetter.kannada} is ${currentLetter.english}.`, "good");
    window.setTimeout(showLetter, 850);
  } else {
    setFeedback(letterFeedback, `Not quite. Listen once, then try again.`, "bad");
  }
}

function showWord() {
  currentWord = randomItem(words);
  wordPrompt.textContent = currentWord.kannada;
  wordMeaning.textContent = `Meaning: ${currentWord.meaning}`;
  wordMeaning.classList.add("hidden");
  wordMeaningToggle.textContent = "Show meaning";
  wordMeaningToggle.setAttribute("aria-expanded", "false");
  wordAnswer.value = "";
  setFeedback(wordFeedback, "", "");
  wordAnswer.focus();
}

function checkWord(event) {
  event.preventDefault();
  const guess = normalizeAnswer(wordAnswer.value);
  if (!guess) {
    setFeedback(wordFeedback, "Type how you would read the word in English.", "warn");
    return;
  }

  if (acceptableAnswers(currentWord).includes(guess)) {
    setFeedback(wordFeedback, `Correct: ${currentWord.kannada} reads as ${currentWord.english}.`, "good");
    window.setTimeout(showWord, 850);
  } else {
    setFeedback(wordFeedback, "Close reading practice. Reveal it if you want the spelling.", "bad");
  }
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => item.classList.remove("active"));
    views.forEach((view) => view.classList.remove("active"));
    tab.classList.add("active");
    document.querySelector(`#${tab.dataset.view}`).classList.add("active");
    if (tab.dataset.view === "letterQuiz") letterAnswer.focus();
    if (tab.dataset.view === "wordQuiz") wordAnswer.focus();
  });
});

scriptSearch.addEventListener("input", renderScript);
letterForm.addEventListener("submit", checkLetter);
wordForm.addEventListener("submit", checkWord);

document.querySelector("#letterSpeak").addEventListener("click", () => {
  if (!speak(currentLetter.kannada)) {
    setFeedback(letterFeedback, "Audio is not available in this browser. Use the English answer shown after reveal.", "warn");
  }
});
document.querySelector("#letterReveal").addEventListener("click", () => {
  setFeedback(letterFeedback, `${currentLetter.kannada} is ${currentLetter.english}: ${currentLetter.sound}.`, "warn");
});
document.querySelector("#letterNext").addEventListener("click", showLetter);

document.querySelector("#wordSpeak").addEventListener("click", () => {
  if (!speak(currentWord.kannada)) {
    setFeedback(wordFeedback, "Audio is not available in this browser. The reading is still checked in English.", "warn");
  }
});
document.querySelector("#wordReveal").addEventListener("click", () => {
  setFeedback(wordFeedback, `${currentWord.kannada} reads as ${currentWord.english}.`, "warn");
});
document.querySelector("#wordNext").addEventListener("click", showWord);
wordMeaningToggle.addEventListener("click", () => {
  const isHidden = wordMeaning.classList.toggle("hidden");
  wordMeaningToggle.textContent = isHidden ? "Show meaning" : "Hide meaning";
  wordMeaningToggle.setAttribute("aria-expanded", String(!isHidden));
});

window.speechSynthesis?.addEventListener("voiceschanged", () => {});

renderScript();
showLetter();
showWord();
updatePracticedCount();

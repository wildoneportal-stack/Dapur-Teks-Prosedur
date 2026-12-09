"use strict";

const SCORE_ENDPOINT = "https://script.google.com/macros/s/AKfycbzytdgwjREPZ0XgxJX2IuZJTKt820eP2lvs3QbkhkCcfGbtX3NKh8C1nUm9QMfQDUQ0/exec";
const WHATSAPP_TARGET = "6289617408919";

const levels = {
  1: {
    id: 1,
    name: "Level 1 - Eksperimen Struktur",
    label: "Eksperimen Struktur",
    title: "Cara Membuat Bakso Malang",
    workspaceTitle: "Susun struktur teks",
    cardsTitle: "Pilih satu kartu",
    startFeedback: "Pilih kartu teks di bawah, lalu tap slot yang sesuai.",
    completeFeedback: "Kartu ditempatkan. Lanjutkan sampai semua slot terisi.",
    perfectFeedback: "Eksperimen berhasil. Struktur teks prosedur sudah logis.",
    nearFeedback: "Eksperimen hampir berhasil.",
    failFeedback: "Eksperimen belum berhasil.",
    expectedOrder: ["goal", "materials", "steps", "closing"],
    slots: [
      ["goal", "Tujuan"],
      ["materials", "Alat & Bahan"],
      ["steps", "Langkah-langkah"],
      ["closing", "Penutup"],
    ],
    cards: [
      { id: "steps", text: "Buat adonan bakso, isi tahu dan pangsit, rebus bakso, masak kuah kaldu, lalu sajikan bersama pelengkap." },
      { id: "goal", text: "Membuat Bakso Malang yang hangat, gurih, dan lezat untuk dinikmati bersama keluarga." },
      { id: "closing", text: "Bakso Malang siap disajikan dengan sambal cabai rawit dan perasan jeruk nipis agar rasanya semakin segar." },
      { id: "materials", text: "Daging sapi, tepung tapioka, putih telur, bumbu, tahu, kulit pangsit, mi, sawi, panci, wajan, dan saringan." },
    ],
  },
  2: {
    id: 2,
    name: "Level 2 - Laboratorium Bahasa",
    label: "Laboratorium Bahasa",
    title: "Membuat Nasi Goreng",
    sentenceSteps: [
      {
        finalText: "Siapkan nasi putih, telur, bawang putih, kecap manis, garam, dan minyak goreng di atas meja dapur.",
        slots: [["verb", "Kata kerja imperatif"], ["object", "Bahan"], ["detail", "Keterangan"]],
        expectedOrder: ["verb", "object", "detail"],
        cards: [
          { id: "verb", text: "Siapkan" },
          { id: "object", text: "nasi putih, telur, bawang putih, kecap manis, garam, dan minyak goreng" },
          { id: "detail", text: "di atas meja dapur" },
          { id: "wrongVerb", text: "Buang" },
          { id: "wrongObject", text: "air cucian beras" },
          { id: "wrongDetail", text: "selama 30 menit" },
        ],
      },
      {
        finalText: "Panaskan minyak goreng di dalam wajan dengan api sedang.",
        slots: [["verb", "Kata kerja imperatif"], ["object", "Bahan atau alat"], ["detail", "Keterangan cara"]],
        expectedOrder: ["verb", "object", "detail"],
        cards: [
          { id: "verb", text: "Panaskan" },
          { id: "object", text: "minyak goreng di dalam wajan" },
          { id: "detail", text: "dengan api sedang" },
          { id: "wrongVerb", text: "Dinginkan" },
          { id: "wrongObject", text: "piring saji" },
          { id: "wrongDetail", text: "di dalam kulkas" },
        ],
      },
      {
        finalText: "Tumis bawang putih sampai harum.",
        slots: [["verb", "Kata kerja imperatif"], ["object", "Bahan"], ["detail", "Keterangan cara"]],
        expectedOrder: ["verb", "object", "detail"],
        cards: [
          { id: "verb", text: "Tumis" },
          { id: "object", text: "bawang putih" },
          { id: "detail", text: "sampai harum" },
          { id: "wrongVerb", text: "Rebus" },
          { id: "wrongObject", text: "kecap manis" },
          { id: "wrongDetail", text: "selama 1 jam" },
        ],
      },
      {
        finalText: "Masukkan telur dan nasi putih, lalu aduk hingga tercampur rata.",
        slots: [["verb", "Kata kerja imperatif"], ["object", "Bahan"], ["detail", "Keterangan cara"]],
        expectedOrder: ["verb", "object", "detail"],
        cards: [
          { id: "verb", text: "Masukkan" },
          { id: "object", text: "telur dan nasi putih" },
          { id: "detail", text: "lalu aduk hingga tercampur rata" },
          { id: "wrongVerb", text: "Tiriskan" },
          { id: "wrongObject", text: "bawang goreng" },
          { id: "wrongDetail", text: "tanpa menyalakan kompor" },
        ],
      },
      {
        finalText: "Tambahkan kecap manis dan garam, kemudian sajikan nasi goreng selagi hangat.",
        slots: [["verb", "Kata kerja imperatif"], ["object", "Bumbu"], ["detail", "Keterangan akhir"]],
        expectedOrder: ["verb", "object", "detail"],
        cards: [
          { id: "verb", text: "Tambahkan" },
          { id: "object", text: "kecap manis dan garam" },
          { id: "detail", text: "kemudian sajikan nasi goreng selagi hangat" },
          { id: "wrongVerb", text: "Mentahkan" },
          { id: "wrongObject", text: "es batu dan gula" },
          { id: "wrongDetail", text: "sebelum nasi dimasukkan" },
        ],
      },
    ],
  },
  3: {
    id: 3,
    name: "Level 3 - Master Konjungsi",
    label: "Master Konjungsi",
    title: "Membuat Es Teh Susu Boba",
    temporal: {
      name: "Level 3 - Master Konjungsi",
      label: "Konjungsi Temporal",
      title: "Membuat Es Teh Susu Boba",
      workspaceTitle: "Isi konjungsi dan gabungkan kalimat",
      cardsTitle: "Pilih konjungsi atau kalimat efektif",
      startFeedback: "Isi slot konjungsi temporal, lalu pilih kalimat gabungan yang paling efektif.",
      completeFeedback: "Pilihan ditempatkan. Lengkapi semua slot konjungsi dan kalimat gabungan.",
      perfectFeedback: "Konjungsi temporal dan kalimat gabungan sudah tepat.",
      nearFeedback: "Konjungsi temporal hampir tepat.",
      failFeedback: "Konjungsi temporal belum tepat.",
      expectedOrder: ["first", "after", "then", "next", "last", "merge1", "merge2"],
      slots: [
        ["first", "Awal langkah"],
        ["after", "Langkah kedua"],
        ["then", "Langkah ketiga"],
        ["next", "Langkah keempat"],
        ["last", "Langkah terakhir"],
        ["merge1", "Gabungan kalimat 1"],
        ["merge2", "Gabungan kalimat 2"],
      ],
      cards: [
        { id: "then", text: "Kemudian, tuang teh ke dalam gelas." },
        { id: "first", text: "Pertama, rebus boba hingga matang." },
        { id: "merge2", text: "Tambahkan susu cair, lalu aduk hingga rata." },
        { id: "last", text: "Terakhir, sajikan es teh susu boba selagi dingin." },
        { id: "after", text: "Setelah itu, masukkan boba ke dalam gelas." },
        { id: "merge1", text: "Masukkan es batu, kemudian tuang teh ke dalam gelas." },
        { id: "next", text: "Selanjutnya, tambahkan susu cair." },
        { id: "wrong1", text: "Sebelumnya, sajikan minuman selagi dingin." },
        { id: "wrong2", text: "Akhirnya, rebus boba hingga matang." },
      ],
    },
    omission: {
      name: "Level 3 - Master Konjungsi",
      label: "Pelesapan",
      title: "Membuat Es Teh Susu Boba",
      workspaceTitle: "Tap kata yang perlu dilesapkan",
      cardsTitle: "Tidak ada kartu",
      startFeedback: "Tap kata berulang yang tidak perlu. Kata yang dipilih akan tercoret.",
      perfectFeedback: "Pelesapan tepat. Teks menjadi lebih efektif.",
      nearFeedback: "Pelesapan hampir tepat.",
      failFeedback: "Pelesapan belum tepat.",
      words: [
        "Pertama,", "siapkan", "gelas", "bersih", "dan", "masukkan", "boba", "ke", "dalam", "gelas.",
        "Setelah", "itu,", "tuang", "teh", "ke", "dalam", "gelas", "dan", "tambahkan", "susu", "ke", "dalam", "gelas.",
        "Kemudian,", "masukkan", "es", "batu", "ke", "dalam", "gelas", "dan", "aduk", "minuman", "hingga", "rata.",
        "Terakhir,", "sajikan", "minuman", "selagi", "dingin.",
      ],
      expectedOmissions: [20, 21, 22, 27, 28, 29, 32],
    },
  },
};

const state = {
  playerName: "",
  playerOrigin: "",
  currentLevel: 1,
  selectedCardId: null,
  cardOrder: [],
  startedAt: null,
  timerId: null,
  slots: {},
  lastResult: null,
  level2: {
    phase: "sentence",
    sentenceIndex: 0,
    sentenceResults: [],
  },
  level3: {
    phase: "temporal",
    temporalResult: null,
    omittedWords: [],
  },
};

const screens = {
  start: document.querySelector("#screen-start"),
  game: document.querySelector("#screen-game"),
};

const els = {
  form: document.querySelector("#player-form"),
  playerName: document.querySelector("#player-name"),
  playerOrigin: document.querySelector("#player-origin"),
  playerChip: document.querySelector("#player-chip"),
  timer: document.querySelector("#timer"),
  logicFill: document.querySelector("#logic-fill"),
  slots: document.querySelector("#slots"),
  cards: document.querySelector("#cards"),
  checkButton: document.querySelector("#check-button"),
  resetButton: document.querySelector("#reset-button"),
  clearSelectionButton: document.querySelector("#clear-selection-button"),
  hintButton: document.querySelector("#hint-button"),
  soundButton: document.querySelector("#sound-button"),
  hintDialog: document.querySelector("#hint-dialog"),
  stars: document.querySelector("#stars"),
  feedback: document.querySelector("#feedback"),
  kitchenScene: document.querySelector(".kitchen-scene"),
  cardsPanel: document.querySelector(".cards-panel"),
  workspaceHeading: document.querySelector("#workspace-heading"),
  slotsArea: document.querySelector("#slots"),
  actionRow: document.querySelector(".action-row"),
  scorePanel: document.querySelector("#score-panel"),
  finalScore: document.querySelector("#final-score"),
  finalStars: document.querySelector("#final-stars"),
  gameLevelLabel: document.querySelector(".game-header .level-label"),
  gameTitle: document.querySelector("#game-title"),
  workspaceTitle: document.querySelector("#workspace-title"),
  cardsTitle: document.querySelector("#cards-title"),
  resultName: document.querySelector("#result-name"),
  resultOrigin: document.querySelector("#result-origin"),
  resultTime: document.querySelector("#result-time"),
  resultStatus: document.querySelector("#result-status"),
  submitStatus: document.querySelector("#submit-status"),
  shareButton: document.querySelector("#share-button"),
  nextLevelButton: document.querySelector("#next-level-button"),
  playAgainButton: document.querySelector("#play-again-button"),
  kitchenMessage: document.querySelector(".kitchen-message"),
};

const sound = { enabled: localStorage.getItem("dapurTeksSound") !== "off", context: null };
let touchDrag = null;

function updateSoundButton() {
  els.soundButton.textContent = sound.enabled ? "🔊 Suara: On" : "🔇 Suara: Off";
  els.soundButton.setAttribute("aria-pressed", String(sound.enabled));
  els.soundButton.title = sound.enabled ? "Matikan suara" : "Nyalakan suara";
}

function playSound(kind) {
  if (!sound.enabled || !window.AudioContext) return;
  const patterns = {
    select: [[440, 0.06], [660, 0.07]], place: [[523, 0.07], [659, 0.09]], toggle: [[390, 0.07]],
    reset: [[330, 0.08], [247, 0.1]], incomplete: [[170, 0.14]], success: [[523, 0.08], [659, 0.08], [784, 0.16]],
    perfect: [[523, 0.08], [659, 0.08], [784, 0.09], [1047, 0.2]], fail: [[180, 0.12], [130, 0.18]],
  };
  try {
    sound.context ||= new window.AudioContext();
    if (sound.context.state === "suspended") sound.context.resume();
    let offset = 0;
    patterns[kind].forEach(([frequency, duration]) => {
      const oscillator = sound.context.createOscillator();
      const gain = sound.context.createGain();
      oscillator.type = kind === "fail" || kind === "incomplete" ? "sawtooth" : "triangle";
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, sound.context.currentTime + offset);
      gain.gain.exponentialRampToValueAtTime(0.11, sound.context.currentTime + offset + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, sound.context.currentTime + offset + duration);
      oscillator.connect(gain).connect(sound.context.destination);
      oscillator.start(sound.context.currentTime + offset);
      oscillator.stop(sound.context.currentTime + offset + duration + 0.02);
      offset += duration * 0.72;
    });
  } catch (_error) { /* Audio may be blocked by an IFP browser. */ }
}

function showScreen(name) {
  Object.entries(screens).forEach(([screenName, screen]) => {
    const isActive = screenName === name;
    screen.hidden = !isActive;
    screen.classList.toggle("active", isActive);
  });
}

function getLevel() {
  return levels[state.currentLevel];
}

function getTask() {
  const level = getLevel();

  if (state.currentLevel === 1) {
    return level;
  }

  if (state.currentLevel === 3) {
    if (state.level3.phase === "omission") {
      return {
        ...level.omission,
        type: "omission",
        expectedOrder: level.omission.expectedOmissions,
        slots: [],
        cards: [],
      };
    }

    return {
      ...level.temporal,
      type: "slots",
    };
  }

  if (state.level2.phase === "order") {
    const slots = level.sentenceSteps.map((_step, index) => [`order${index + 1}`, `Langkah ${index + 1}`]);
    const cards = level.sentenceSteps.map((step, index) => ({ id: `order${index + 1}`, text: step.finalText }));

    return {
      name: level.name,
      label: "Susun Urutan",
      title: level.title,
      workspaceTitle: "Susun langkah nasi goreng",
      cardsTitle: "Pilih kalimat langkah",
      startFeedback: "Sekarang susun kelima kalimat menjadi urutan membuat nasi goreng yang tepat.",
      completeFeedback: "Kalimat ditempatkan. Lanjutkan sampai semua langkah terisi.",
      perfectFeedback: "Eksperimen berhasil. Urutan langkah nasi goreng sudah tepat.",
      nearFeedback: "Urutan langkah hampir tepat.",
      failFeedback: "Urutan langkah belum tepat.",
      expectedOrder: slots.map(([slotId]) => slotId),
      slots,
      cards,
    };
  }

  const stepIndex = state.level2.sentenceIndex;
  const sentenceStep = level.sentenceSteps[stepIndex];
  return {
    name: level.name,
    label: `Racik Kalimat ${stepIndex + 1}/5`,
    title: level.title,
    workspaceTitle: `Racik kalimat langkah ${stepIndex + 1}`,
    cardsTitle: "Pilih blok kata",
    startFeedback: `Susun blok kata untuk membentuk kalimat imperatif langkah ${stepIndex + 1}. Gunakan urutan kata kerja, bahan atau alat, lalu keterangan.`,
    completeFeedback: "Blok kata ditempatkan. Lengkapi kalimat perintahnya.",
    perfectFeedback: "Kalimat perintah tepat. Dapur menjalankan instruksi dengan lancar.",
    nearFeedback: "Kalimat hampir tepat.",
    failFeedback: "Kalimat belum tepat.",
    expectedOrder: sentenceStep.expectedOrder,
    slots: sentenceStep.slots,
    cards: sentenceStep.cards,
  };
}

function shuffleCards() {
  if (getTask().type === "omission") {
    state.cardOrder = [];
    return;
  }

  state.cardOrder = getTask().cards
    .map((card) => card.id)
    .sort(() => Math.random() - 0.5);
}

function getCardList() {
  if (!state.cardOrder.length) {
    shuffleCards();
  }

  return state.cardOrder
    .map((id) => getTask().cards.find((card) => card.id === id))
    .filter(Boolean);
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function getElapsedSeconds() {
  if (!state.startedAt) return 0;
  return Math.max(0, Math.floor((Date.now() - state.startedAt) / 1000));
}

function startTimer() {
  clearInterval(state.timerId);
  state.startedAt = Date.now();
  els.timer.textContent = "00:00";
  state.timerId = setInterval(() => {
    els.timer.textContent = formatTime(getElapsedSeconds());
  }, 1000);
}

function stopTimer() {
  clearInterval(state.timerId);
  state.timerId = null;
}

function renderSlots() {
  const task = getTask();

  if (task.type === "omission") {
    els.slots.innerHTML = `
      <div class="omission-board" aria-label="Teks pelesapan">
        ${task.words.map((word, index) => {
          const selectedClass = state.level3.omittedWords.includes(index) ? " selected" : "";
          return `<button class="word-token${selectedClass}" type="button" data-word-index="${index}">${word}</button>`;
        }).join("")}
      </div>
    `;

    document.querySelectorAll(".word-token").forEach((wordButton) => {
      wordButton.addEventListener("click", () => toggleOmittedWord(Number(wordButton.dataset.wordIndex)));
    });
    return;
  }

  els.slots.innerHTML = task.slots.map(([slotId, label]) => {
    const cardId = state.slots[slotId];
    const card = task.cards.find((item) => item.id === cardId);
    const content = card ? card.text : "Tap slot ini setelah memilih kartu.";
    const filledClass = card ? " filled" : "";
    return `
      <button class="slot${filledClass}" type="button" data-slot-id="${slotId}">
        <span class="slot-label">${label}</span>
        <span class="slot-content">${content}</span>
      </button>
    `;
  }).join("");

  document.querySelectorAll(".slot").forEach((slot) => {
    slot.addEventListener("click", () => placeSelectedCard(slot.dataset.slotId));
    slot.addEventListener("dragover", (event) => {
      event.preventDefault();
      slot.classList.add("drop-target");
    });
    slot.addEventListener("dragleave", () => slot.classList.remove("drop-target"));
    slot.addEventListener("drop", (event) => {
      event.preventDefault();
      slot.classList.remove("drop-target");
      const cardId = event.dataTransfer.getData("text/plain");
      if (cardId) placeCardInSlot(cardId, slot.dataset.slotId);
    });
  });
}

function renderCards() {
  if (getTask().type === "omission") {
    els.cards.innerHTML = "";
    return;
  }

  const usedIds = Object.values(state.slots).filter(Boolean);
  els.cards.innerHTML = getCardList().map((card) => {
    const selectedClass = state.selectedCardId === card.id ? " selected" : "";
    const usedClass = usedIds.includes(card.id) ? " used" : "";
    return `
      <button class="card${selectedClass}${usedClass}" type="button" data-card-id="${card.id}" draggable="true">
        ${card.text}
      </button>
    `;
  }).join("");

  document.querySelectorAll(".card").forEach((cardButton) => {
    cardButton.addEventListener("click", () => {
      if (cardButton.dataset.justDragged === "true") return;
      selectCard(cardButton.dataset.cardId);
    });
    cardButton.addEventListener("dragstart", (event) => {
      event.dataTransfer.setData("text/plain", cardButton.dataset.cardId);
      event.dataTransfer.effectAllowed = "move";
      cardButton.classList.add("dragging");
    });
    cardButton.addEventListener("dragend", () => {
      cardButton.classList.remove("dragging");
      document.querySelectorAll(".slot.drop-target").forEach((slot) => slot.classList.remove("drop-target"));
    });
    cardButton.addEventListener("pointerdown", (event) => beginTouchDrag(event, cardButton));
    cardButton.addEventListener("pointermove", (event) => moveTouchDrag(event));
    cardButton.addEventListener("pointerup", (event) => endTouchDrag(event));
    cardButton.addEventListener("pointercancel", cancelTouchDrag);
  });
}

function renderAll() {
  renderSlots();
  renderCards();
  updateLogicPreview();
}

function selectCard(cardId) {
  state.selectedCardId = cardId;
  els.feedback.textContent = "Kartu dipilih. Sekarang tap slot yang sesuai.";
  previewSelectedCard(cardId);
  playSound("select");
  renderCards();
}

function placeSelectedCard(slotId) {
  if (getTask().type === "omission") {
    return;
  }

  if (!state.selectedCardId) {
    els.feedback.textContent = "Pilih kartu terlebih dahulu, lalu tap slot jawaban.";
    return;
  }

  placeCardInSlot(state.selectedCardId, slotId);
}

function placeCardInSlot(cardId, slotId) {
  Object.keys(state.slots).forEach((key) => {
    if (state.slots[key] === cardId) {
      state.slots[key] = null;
    }
  });

  state.slots[slotId] = cardId;
  state.selectedCardId = null;
  els.feedback.textContent = getTask().completeFeedback;
  playSound("place");
  renderAll();
}

function beginTouchDrag(event, cardButton) {
  if (event.pointerType !== "touch" || cardButton.classList.contains("used")) return;
  touchDrag = { cardButton, cardId: cardButton.dataset.cardId, startX: event.clientX, startY: event.clientY, moved: false, ghost: null };
}

function moveTouchDrag(event) {
  if (!touchDrag) return;
  const distance = Math.hypot(event.clientX - touchDrag.startX, event.clientY - touchDrag.startY);
  if (!touchDrag.moved && distance < 9) return;
  if (!touchDrag.moved) {
    touchDrag.moved = true;
    touchDrag.cardButton.setPointerCapture?.(event.pointerId);
    touchDrag.cardButton.classList.add("dragging");
    touchDrag.ghost = touchDrag.cardButton.cloneNode(true);
    touchDrag.ghost.className = "drag-ghost";
    document.body.append(touchDrag.ghost);
  }
  event.preventDefault();
  touchDrag.ghost.style.left = `${event.clientX}px`;
  touchDrag.ghost.style.top = `${event.clientY}px`;
  document.querySelectorAll(".slot.drop-target").forEach((slot) => slot.classList.remove("drop-target"));
  document.elementFromPoint(event.clientX, event.clientY)?.closest(".slot")?.classList.add("drop-target");
}

function endTouchDrag(event) {
  if (!touchDrag) return;
  const activeDrag = touchDrag;
  touchDrag = null;
  if (!activeDrag.moved) return;
  event.preventDefault();
  activeDrag.ghost?.remove();
  activeDrag.cardButton.classList.remove("dragging");
  const targetSlot = document.elementFromPoint(event.clientX, event.clientY)?.closest(".slot");
  document.querySelectorAll(".slot.drop-target").forEach((slot) => slot.classList.remove("drop-target"));
  if (targetSlot) placeCardInSlot(activeDrag.cardId, targetSlot.dataset.slotId);
  activeDrag.cardButton.dataset.justDragged = "true";
  setTimeout(() => { activeDrag.cardButton.dataset.justDragged = "false"; }, 80);
}

function cancelTouchDrag() {
  touchDrag?.ghost?.remove();
  touchDrag?.cardButton?.classList.remove("dragging");
  touchDrag = null;
  document.querySelectorAll(".slot.drop-target").forEach((slot) => slot.classList.remove("drop-target"));
}

function toggleOmittedWord(wordIndex) {
  if (state.level3.omittedWords.includes(wordIndex)) {
    state.level3.omittedWords = state.level3.omittedWords.filter((index) => index !== wordIndex);
  } else {
    state.level3.omittedWords.push(wordIndex);
  }

  playSound("toggle");
  renderAll();
}

function setupTaskBoard() {
  const task = getTask();
  state.selectedCardId = null;
  state.slots = Object.fromEntries(task.slots.map(([slotId]) => [slotId, null]));
  els.gameLevelLabel.textContent = task.label;
  els.gameTitle.textContent = task.title;
  els.workspaceTitle.textContent = task.workspaceTitle;
  els.cardsTitle.textContent = task.cardsTitle;
  els.workspaceHeading.hidden = false;
  els.slotsArea.hidden = false;
  els.actionRow.hidden = false;
  els.cardsPanel.hidden = task.type === "omission";
  els.scorePanel.hidden = true;
  els.nextLevelButton.hidden = true;
  els.feedback.textContent = task.startFeedback;
  els.clearSelectionButton.textContent = task.type === "omission" ? "Bersihkan Pilihan" : "Batal Pilih";
  setKitchenTheme();
  clearKitchenState();
  els.stars.textContent = "---";
  shuffleCards();
  renderAll();
}

function setKitchenTheme() {
  const isFriedRice = state.currentLevel === 2;
  const isBoba = state.currentLevel === 3;
  els.kitchenScene.classList.toggle("theme-nasi-goreng", isFriedRice);
  els.kitchenScene.classList.toggle("theme-boba", isBoba);
  els.kitchenScene.classList.remove("nasi-card-verb", "nasi-card-object", "nasi-card-detail");
  els.kitchenScene.classList.remove("boba-first", "boba-after", "boba-then", "boba-next", "boba-last", "boba-merge1", "boba-merge2", "boba-wrong", "boba-omission");
  for (let index = 0; index < 5; index += 1) {
    els.kitchenScene.classList.remove(`nasi-step-${index}`);
  }
  if (isFriedRice && state.level2.phase === "sentence") {
    els.kitchenScene.classList.add(`nasi-step-${state.level2.sentenceIndex}`);
  } else if (isFriedRice) {
    els.kitchenScene.classList.add("nasi-step-4");
  }
  if (isBoba && state.level3.phase === "omission") {
    els.kitchenScene.classList.add("boba-omission");
  }
}

function previewSelectedCard(cardId) {
  if (state.currentLevel === 2 && state.level2.phase === "sentence") {
    els.kitchenScene.classList.remove("nasi-card-verb", "nasi-card-object", "nasi-card-detail");
    const previewType = ["verb", "object", "detail"].includes(cardId) ? cardId : "wrong";
    els.kitchenScene.classList.add(`nasi-card-${previewType}`);
    return;
  }

  if (state.currentLevel === 3 && state.level3.phase === "temporal") {
    const previews = ["boba-first", "boba-after", "boba-then", "boba-next", "boba-last", "boba-merge1", "boba-merge2", "boba-wrong"];
    els.kitchenScene.classList.remove(...previews);
    const preview = ["first", "after", "then", "next", "last", "merge1", "merge2"].includes(cardId) ? `boba-${cardId}` : "boba-wrong";
    els.kitchenScene.classList.add(preview);
  }
}

function resetGameBoard() {
  playSound("reset");
  setupTaskBoard();
}

function clearKitchenState() {
  els.kitchenScene.classList.remove("success", "success-perfect", "failed", "failed-spill", "failed-burst", "failed-throw");
  els.kitchenMessage.textContent = "";
}

function updateLogicPreview() {
  if (getTask().type === "omission") {
    const result = evaluateOmissionTask();
    els.logicFill.style.width = `${Math.max(35, result.skor)}%`;
    return;
  }

  const expectedOrder = getTask().expectedOrder;
  const correctCount = expectedOrder.filter((slotId) => state.slots[slotId] === slotId).length;
  const filledCount = Object.values(state.slots).filter(Boolean).length;
  const previewScore = filledCount === 0 ? 35 : Math.max(35, Math.round((correctCount / expectedOrder.length) * 100));
  els.logicFill.style.width = `${previewScore}%`;
}

function evaluateTask() {
  const task = getTask();

  if (task.type === "omission") {
    return evaluateOmissionTask();
  }

  const mistakes = [];

  task.expectedOrder.forEach((slotId) => {
    if (state.slots[slotId] !== slotId) {
      const label = document.querySelector(`[data-slot-id="${slotId}"] .slot-label`)?.textContent || slotId;
      mistakes.push(label);
    }
  });

  const correctCount = task.expectedOrder.length - mistakes.length;
  const score = Math.round((correctCount / task.expectedOrder.length) * 100);
  const status = score >= 75 ? "Lulus" : "Perlu latihan";
  const notes = mistakes.length === 0 ? "Semua jawaban sudah tepat." : `Periksa kembali bagian: ${mistakes.join(", ")}.`;

  return {
    correctCount,
    totalCount: task.expectedOrder.length,
    skor: score,
    status,
    catatanKesalahan: notes,
    jumlahKesalahan: mistakes.length,
  };
}

function evaluateOmissionTask() {
  const task = getTask();
  const expected = [...task.expectedOrder].sort((a, b) => a - b);
  const selected = [...state.level3.omittedWords].sort((a, b) => a - b);
  const correctSelected = selected.filter((index) => expected.includes(index)).length;
  const wrongSelected = selected.filter((index) => !expected.includes(index)).length;
  const missed = expected.filter((index) => !selected.includes(index)).length;
  const mistakeCount = wrongSelected + missed;
  const score = Math.max(0, Math.round(((expected.length - mistakeCount) / expected.length) * 100));
  const status = score >= 75 ? "Lulus" : "Perlu latihan";
  const notes = mistakeCount === 0
    ? "Semua kata yang perlu dilesapkan sudah tepat."
    : `Masih ada ${mistakeCount} pilihan pelesapan yang perlu diperbaiki.`;

  return {
    correctCount: correctSelected,
    totalCount: expected.length,
    skor: score,
    status,
    catatanKesalahan: notes,
    jumlahKesalahan: mistakeCount,
  };
}

function calculateLevelOneResult(taskResult) {
  const timeBonus = taskResult.jumlahKesalahan === 0 && getElapsedSeconds() <= 120 ? 5 : 0;
  const score = Math.min(100, taskResult.skor + timeBonus);
  return buildFinalResult(score, levels[1].name, taskResult.catatanKesalahan, taskResult.jumlahKesalahan);
}

function calculateLevelTwoResult(orderResult) {
  const sentenceCorrectCount = state.level2.sentenceResults.filter((item) => item.correct).length;
  const orderCorrectCount = orderResult.correctCount;
  const totalCorrect = sentenceCorrectCount + orderCorrectCount;
  const totalCount = levels[2].sentenceSteps.length + orderResult.totalCount;
  const baseScore = Math.round((totalCorrect / totalCount) * 100);
  const timeBonus = totalCorrect === totalCount && getElapsedSeconds() <= 300 ? 5 : 0;
  const score = Math.min(100, baseScore + timeBonus);
  const wrongSentences = state.level2.sentenceResults
    .filter((item) => !item.correct)
    .map((item) => `kalimat ${item.step}`)
    .join(", ");
  const sentenceNotes = wrongSentences ? `Periksa ${wrongSentences}.` : "Semua kalimat imperatif tepat.";
  const notes = `${sentenceNotes} ${orderResult.catatanKesalahan}`;
  return buildFinalResult(score, levels[2].name, notes, totalCount - totalCorrect);
}

function calculateLevelThreeResult(omissionResult) {
  const temporalScore = state.level3.temporalResult?.skor || 0;
  const baseScore = Math.round((temporalScore + omissionResult.skor) / 2);
  const timeBonus = baseScore === 100 && getElapsedSeconds() <= 300 ? 5 : 0;
  const score = Math.min(100, baseScore + timeBonus);
  const notes = `${state.level3.temporalResult?.catatanKesalahan || ""} ${omissionResult.catatanKesalahan}`.trim();
  const mistakeCount = (state.level3.temporalResult?.jumlahKesalahan || 0) + omissionResult.jumlahKesalahan;
  return buildFinalResult(score, levels[3].name, notes, mistakeCount);
}

function buildFinalResult(score, levelName, notes, mistakeCount) {
  const stars = score >= 95 ? 3 : score >= 75 ? 2 : score >= 50 ? 1 : 0;
  const status = score >= 75 ? "Lulus" : "Perlu latihan";

  return {
    timestamp: new Date().toISOString(),
    nama: state.playerName,
    asal: state.playerOrigin,
    level: levelName,
    skor: score,
    bintang: stars,
    waktuMain: formatTime(getElapsedSeconds()),
    status,
    catatanKesalahan: notes,
    jumlahKesalahan: mistakeCount,
  };
}

function markSlots(result) {
  if (getTask().type === "omission") {
    const expected = getTask().expectedOrder;
    document.querySelectorAll(".word-token").forEach((token) => {
      const index = Number(token.dataset.wordIndex);
      const selected = state.level3.omittedWords.includes(index);
      token.classList.toggle("correct", selected && expected.includes(index));
      token.classList.toggle("wrong", selected && !expected.includes(index));
    });
    els.logicFill.style.width = `${result.skor}%`;
    const stars = result.skor >= 95 ? 3 : result.skor >= 75 ? 2 : result.skor >= 50 ? 1 : 0;
    els.stars.textContent = "*".repeat(stars).padEnd(3, "-");
    return;
  }

  document.querySelectorAll(".slot").forEach((slot) => {
    const slotId = slot.dataset.slotId;
    slot.classList.toggle("correct", state.slots[slotId] === slotId);
    slot.classList.toggle("wrong", state.slots[slotId] !== slotId);
  });

  els.logicFill.style.width = `${result.skor}%`;
  const stars = result.skor >= 95 ? 3 : result.skor >= 75 ? 2 : result.skor >= 50 ? 1 : 0;
  els.stars.textContent = "*".repeat(stars).padEnd(3, "-");
}

function animateKitchen(result) {
  clearKitchenState();

  if (result.skor === 100) {
    els.kitchenScene.classList.add("success", "success-perfect");
    els.kitchenMessage.textContent = "Hidangan sempurna!";
    playSound("perfect");
    return;
  }

  if (result.status === "Lulus") {
    els.kitchenScene.classList.add("success");
    els.kitchenMessage.textContent = "Masakan hampir sempurna!";
    playSound("success");
    return;
  }

  els.kitchenScene.classList.add("failed");
  els.kitchenMessage.textContent = "Ups, dapur perlu diperbaiki!";
  playSound("fail");

  if (result.jumlahKesalahan >= 3) {
    els.kitchenScene.classList.add("failed-burst");
  } else if (result.jumlahKesalahan === 2) {
    els.kitchenScene.classList.add("failed-throw");
  } else {
    els.kitchenScene.classList.add("failed-spill");
  }
}

function checkAnswer() {
  const task = getTask();
  const filledCount = Object.values(state.slots).filter(Boolean).length;
  if (task.type !== "omission" && filledCount < task.expectedOrder.length) {
    els.feedback.textContent = "Lengkapi semua slot sebelum mengecek jawaban.";
    playSound("incomplete");
    return;
  }

  const taskResult = evaluateTask();
  markSlots(taskResult);
  animateKitchen(taskResult);

  if (state.currentLevel === 2 && state.level2.phase === "sentence") {
    handleLevelTwoSentenceResult(taskResult);
    return;
  }

  if (state.currentLevel === 3 && state.level3.phase === "temporal") {
    handleLevelThreeTemporalResult(taskResult);
    return;
  }

  const finalResult = state.currentLevel === 3
    ? calculateLevelThreeResult(taskResult)
    : state.currentLevel === 2
      ? calculateLevelTwoResult(taskResult)
      : calculateLevelOneResult(taskResult);
  state.lastResult = finalResult;

  if (finalResult.skor === 100) {
    els.feedback.textContent = task.perfectFeedback;
  } else if (finalResult.status === "Lulus") {
    els.feedback.textContent = `${task.nearFeedback} ${finalResult.catatanKesalahan}`;
  } else {
    els.feedback.textContent = `${task.failFeedback} ${finalResult.catatanKesalahan}`;
  }

  setTimeout(() => finishGame(finalResult), 900);
}

function handleLevelThreeTemporalResult(taskResult) {
  const task = getTask();
  state.level3.temporalResult = taskResult;

  els.feedback.textContent = taskResult.jumlahKesalahan === 0
    ? `${task.perfectFeedback} Lanjut ke tahap pelesapan.`
    : `${task.failFeedback} ${taskResult.catatanKesalahan} Lanjut ke tahap pelesapan.`;

  setTimeout(() => {
    state.level3.phase = "omission";
    state.level3.omittedWords = [];
    setupTaskBoard();
  }, 1100);
}

function handleLevelTwoSentenceResult(taskResult) {
  const task = getTask();
  const stepNumber = state.level2.sentenceIndex + 1;
  const isCorrect = taskResult.jumlahKesalahan === 0;

  state.level2.sentenceResults.push({
    step: stepNumber,
    correct: isCorrect,
    mistakes: taskResult.catatanKesalahan,
  });

  els.feedback.textContent = isCorrect
    ? `${task.perfectFeedback} Lanjut ke kalimat berikutnya.`
    : `${task.failFeedback} ${taskResult.catatanKesalahan} Lanjut ke kalimat berikutnya.`;

  setTimeout(() => {
    if (state.level2.sentenceIndex < levels[2].sentenceSteps.length - 1) {
      state.level2.sentenceIndex += 1;
      setupTaskBoard();
      return;
    }

    state.level2.phase = "order";
    setupTaskBoard();
  }, 1100);
}

function finishGame(result) {
  stopTimer();
  els.finalScore.textContent = result.skor;
  els.finalStars.textContent = "*".repeat(result.bintang).padEnd(3, "-");
  els.resultName.textContent = result.nama;
  els.resultOrigin.textContent = result.asal;
  els.resultTime.textContent = result.waktuMain;
  els.resultStatus.textContent = result.status;
  els.nextLevelButton.textContent = state.currentLevel === 1 ? "Lanjut Level 2" : "Lanjut Level 3";
  els.nextLevelButton.hidden = state.currentLevel >= 3 || result.status !== "Lulus";
  els.workspaceHeading.hidden = true;
  els.slotsArea.hidden = true;
  els.actionRow.hidden = true;
  els.cardsPanel.hidden = true;
  els.scorePanel.hidden = false;
  saveLocalLog(result);
  submitScore(result);
}

function saveLocalLog(result) {
  const key = "dapurTeksProsedurLogs";
  const existing = JSON.parse(localStorage.getItem(key) || "[]");
  existing.push(result);
  localStorage.setItem(key, JSON.stringify(existing.slice(-100)));
}

async function submitScore(result) {
  if (!SCORE_ENDPOINT) {
    els.submitStatus.textContent = "Rekap lokal tersimpan. Endpoint Google Sheets belum diatur.";
    return;
  }

  els.submitStatus.textContent = "Mengirim skor ke Google Sheets...";

  try {
    await fetch(SCORE_ENDPOINT, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(result),
    });
    els.submitStatus.textContent = "Skor dikirim ke Google Sheets.";
  } catch (error) {
    els.submitStatus.textContent = "Skor tersimpan lokal, tetapi pengiriman ke Google Sheets gagal.";
  }
}

function shareScore() {
  const result = state.lastResult;
  if (!result) return;

  const message = [
    `Saya ${result.nama} dari ${result.asal}.`,
    `Skor saya di ${result.level}: ${result.skor}.`,
    `Bintang: ${result.bintang}/3.`,
    `Status: ${result.status}.`,
    result.catatanKesalahan,
  ].join("\n");

  const url = WHATSAPP_TARGET
    ? `https://wa.me/${WHATSAPP_TARGET}?text=${encodeURIComponent(message)}`
    : `https://wa.me/?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function resetLevelTwoState() {
  state.level2 = {
    phase: "sentence",
    sentenceIndex: 0,
    sentenceResults: [],
  };
}

function resetLevelThreeState() {
  state.level3 = {
    phase: "temporal",
    temporalResult: null,
    omittedWords: [],
  };
}

function beginGame(event) {
  event.preventDefault();
  state.playerName = els.playerName.value.trim();
  state.playerOrigin = els.playerOrigin.value.trim();

  if (!state.playerName || !state.playerOrigin) return;

  els.playerChip.textContent = `${state.playerName} - ${state.playerOrigin}`;
  state.currentLevel = 1;
  state.lastResult = null;
  resetLevelTwoState();
  resetLevelThreeState();
  setupTaskBoard();
  startTimer();
  showScreen("game");
}

function playAgain() {
  state.lastResult = null;
  if (state.currentLevel === 2) {
    resetLevelTwoState();
  }
  if (state.currentLevel === 3) {
    resetLevelThreeState();
  }
  setupTaskBoard();
  startTimer();
  showScreen("game");
}

function nextLevel() {
  state.currentLevel = Math.min(3, state.currentLevel + 1);
  state.lastResult = null;
  if (state.currentLevel === 2) {
    resetLevelTwoState();
  }
  if (state.currentLevel === 3) {
    resetLevelThreeState();
  }
  setupTaskBoard();
  startTimer();
  showScreen("game");
}

els.form.addEventListener("submit", beginGame);
els.checkButton.addEventListener("click", checkAnswer);
els.resetButton.addEventListener("click", resetGameBoard);
els.clearSelectionButton.addEventListener("click", () => {
  if (getTask().type === "omission") {
    state.level3.omittedWords = [];
    els.feedback.textContent = "Pilihan pelesapan dibersihkan. Tap kata yang perlu dilesapkan.";
    renderAll();
    return;
  }

  state.selectedCardId = null;
  els.feedback.textContent = "Pilihan dibatalkan. Pilih kartu lain.";
  renderCards();
});
els.hintButton.addEventListener("click", () => els.hintDialog.showModal());
els.soundButton.addEventListener("click", () => {
  sound.enabled = !sound.enabled;
  localStorage.setItem("dapurTeksSound", sound.enabled ? "on" : "off");
  updateSoundButton();
  if (sound.enabled) playSound("select");
});
els.shareButton.addEventListener("click", shareScore);
els.nextLevelButton.addEventListener("click", nextLevel);
els.playAgainButton.addEventListener("click", playAgain);

setupTaskBoard();
updateSoundButton();

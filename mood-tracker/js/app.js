console.log("app.js підключено");

const moodEntries = [
  {
    date: "2026-10-01",
    mood: 5,
    note: "Здав лабораторні вчасно, продуктивний день",
  },
  { date: "2026-09-30", mood: 3, note: "Спокійний день, без особливих подій" },
  {
    date: "2026-09-29",
    mood: 4,
    note: "Добре потренувався та розібрався з кодом",
  },
  { date: "2026-09-28", mood: 2, note: "Сильно втомився і мало поспав" },
  {
    date: "2026-09-27",
    mood: 4,
    note: "Вдалося гарно відпочити й перезавантажитись",
  },
  { date: "2026-09-26", mood: 3, note: "Звичайний робочий день" },
  {
    date: "2026-09-25",
    mood: 5,
    note: "Закрив важливі задачі й чудовий вечір",
  },
];

const listContainer = document.querySelector("#mood-history");
const avgMoodElement = document.querySelector("#avg-mood");

const staticPlaceholder = document.querySelector(".mood-card--placeholder");
if (staticPlaceholder) {
  staticPlaceholder.remove();
}

// Обчислює середнє значення настрою за переданим масивом записів і виводить підсумок у консоль
function calculateAverageMood(entries) {
  if (!entries.length) return 0;

  let sum = 0;
  for (let i = 0; i < entries.length; i++) {
    sum += entries[i].mood;
  }

  const average = sum / entries.length;
  console.log(
    `Кількість записів: ${entries.length}, середній настрій: ${average.toFixed(2)}`,
  );
  return average;
}

function updateAverageMoodView(entries) {
  const avg = calculateAverageMood(entries);
  if (avgMoodElement) {
    avgMoodElement.textContent = `Середній настрій: ${avg.toFixed(2)}`;
  }
  return avg;
}

// Перетворює числовий рівень настрою (1-5) на текстову назву за допомогою switch
const moodToLabel = (mood) => {
  switch (mood) {
    case 5:
      return "Чудовий";
    case 4:
      return "Гарний";
    case 3:
      return "Нейтральний";
    case 2:
      return "Поганий";
    case 1:
      return "Жахливий";
    default:
      return "Невідомий рівень";
  }
};

function renderMoodHistory(entries) {
  if (!listContainer) return;
  listContainer.innerHTML = "";

  entries.forEach((entry) => {
    const card = document.createElement("article");

    const dateHeading = document.createElement("h3");
    dateHeading.textContent = entry.date;

    const noteParagraph = document.createElement("p");
    noteParagraph.textContent = entry.note;

    card.append(dateHeading, noteParagraph);
    card.dataset.mood = entry.mood;

    const moodClass = entry.mood >= 4 ? "mood-good" : "mood-hard";
    card.classList.add("mood-card", moodClass);

    listContainer.append(card);
  });

  updateAverageMoodView(entries);
}

renderMoodHistory(moodEntries);

const initialAvgMood = calculateAverageMood(moodEntries);
const periodSummary =
  initialAvgMood >= 3.5 ? "гарний тиждень" : "важкий тиждень";

console.log(
  `Оцінка періоду: ${periodSummary} (середнє: ${initialAvgMood.toFixed(2)})`,
);

for (const entry of moodEntries) {
  console.log(`${entry.date}: ${moodToLabel(entry.mood)} (${entry.mood}/5)`);
}

const moodForm = document.querySelector("#mood-form");
const dateInput = document.querySelector("#mood-date");
const moodInput = document.querySelector("#mood-value");
const noteInput = document.querySelector("#mood-note");
const noteCounter = document.querySelector("#note-counter");
const maxNoteLength = 200;

// Валідація значення настрою в межах 1..5
if (moodInput) {
  moodInput.addEventListener("input", () => {
    const value = Number(moodInput.value);
    if (moodInput.value !== "" && (value < 1 || value > 5)) {
      moodInput.setCustomValidity("Оцінка настрою має бути від 1 до 5");
    } else {
      moodInput.setCustomValidity("");
    }
  });
}

// Лічильник символів для поля нотатки під час введення
if (noteInput) {
  noteInput.addEventListener("input", () => {
    const remaining = maxNoteLength - noteInput.value.length;
    if (noteCounter) {
      noteCounter.textContent = `Залишилось символів: ${remaining}`;
    }
  });
}

// Обробник надсилання форми додавання нового запису настрою
if (moodForm) {
  moodForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const dateValue = dateInput.value.trim();
    const moodValue = Number(moodInput.value);
    const noteValue = noteInput.value.trim();

    const newEntry = {
      date: dateValue,
      mood: moodValue,
      note: noteValue,
    };

    moodEntries.push(newEntry);
    renderMoodHistory(moodEntries);
    moodForm.reset();

    if (noteCounter) {
      noteCounter.textContent = `Залишилось символів: ${maxNoteLength}`;
    }
  });
}

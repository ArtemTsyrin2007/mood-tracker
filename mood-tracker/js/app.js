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
}

renderMoodHistory(moodEntries);

const avgMoodElement = document.querySelector("#avg-mood");
if (avgMoodElement) {
  avgMoodElement.textContent = `Середній настрій: ${avgMood.toFixed(2)}`;
}

// Обчислює середнє значення настрою за переданим масивом записів і виводить підсумок у консоль
function calculateAverageMood(entries) {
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

const avgMood = calculateAverageMood(moodEntries);

let periodSummary;
if (avgMood >= 3.5) {
  periodSummary = "гарний тиждень";
} else {
  periodSummary = "важкий тиждень";
}

console.log(
  `Оцінка періоду: ${periodSummary} (середнє: ${avgMood.toFixed(2)})`,
);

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

for (const entry of moodEntries) {
  console.log(`${entry.date}: ${moodToLabel(entry.mood)} (${entry.mood}/5)`);
}

const staticPlaceholder = document.querySelector(".mood-card--placeholder");
if (staticPlaceholder) {
  staticPlaceholder.remove();
}

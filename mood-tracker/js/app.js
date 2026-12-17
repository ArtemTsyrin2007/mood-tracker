console.log("app.js підключено");

const moodEntries = [
  { date: "2026-10-01", mood: 5 },
  { date: "2026-09-30", mood: 3 },
  { date: "2026-09-29", mood: 4 },
  { date: "2026-09-28", mood: 2 },
  { date: "2026-09-27", mood: 4 },
  { date: "2026-09-26", mood: 3 },
  { date: "2026-09-25", mood: 5 },
];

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

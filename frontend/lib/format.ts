export function formatRubles(kopecks: number): string {
  return (kopecks / 100).toLocaleString("ru-RU", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

export function categoryLabel(value: string): string {
  const map: Record<string, string> = {
    GRAMMAR: "Грамматика",
    VOCABULARY: "Словарь",
    GAME: "Игра",
    READING: "Чтение",
    LISTENING: "Аудирование",
    SPEAKING: "Говорение",
    MIXED: "Смешанное",
  };
  return map[value] ?? value;
}

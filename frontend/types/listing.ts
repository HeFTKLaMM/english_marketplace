export type ListingSeller = {
  id: string;
  username: string;
  avatarUrl: string | null;
};

export type Listing = {
  id: string;
  sellerId: string;
  title: string;
  description: string;
  level: string;
  category: string;
  price: number;
  coverUrl: string | null;
  previewUrl: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
  seller: ListingSeller;
};

export const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;

export const CATEGORIES = [
  { value: "GRAMMAR", label: "Грамматика" },
  { value: "VOCABULARY", label: "Словарь" },
  { value: "GAME", label: "Игра" },
  { value: "READING", label: "Чтение" },
  { value: "LISTENING", label: "Аудирование" },
  { value: "SPEAKING", label: "Говорение" },
  { value: "MIXED", label: "Смешанное" },
] as const;

export const STATUS_LABELS: Record<string, string> = {
  DRAFT: "Черновик",
  ACTIVE: "В каталоге",
  HIDDEN: "Скрыто",
  BLOCKED: "Заблокировано",
};

import type { MockDatabase } from "@/types/appointment";
import { mockData } from "./data";

const STORAGE_KEY = "cliniq-database-v1";

export function getDatabase(): MockDatabase {
  const storedData = localStorage.getItem(STORAGE_KEY);

  if (storedData) {
    try {
      return JSON.parse(storedData) as MockDatabase;
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  const initialData = structuredClone(mockData);

  saveDatabase(initialData);

  return initialData;
}

export function saveDatabase(database: MockDatabase): void {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(database),
  );
}

export function resetDatabase(): void {
  saveDatabase(structuredClone(mockData));
}
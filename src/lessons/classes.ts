export interface Repository<T> {
  add(item: T): void;
  all(): readonly T[];
  find(predicate: (item: T) => boolean): T | undefined;
  count(): number;
}

type LessonNote = {
  id: string;
  topic: string;
  completed: boolean;
  emphasis?: "low" | "medium" | "high";
};

class InMemoryRepository<T extends { id: string }> implements Repository<T> {
  private store = new Map<string, T>();

  add(item: T): void {
    this.store.set(item.id, item);
  }

  all(): readonly T[] {
    return Array.from(this.store.values());
  }

  find(predicate: (item: T) => boolean): T | undefined {
    for (const value of this.store.values()) {
      if (predicate(value)) {
        return value;
      }
    }
    return undefined;
  }

  count(): number {
    return this.store.size;
  }
}

export const classesLesson = (): string[] => {
  const notesRepo = new InMemoryRepository<LessonNote>();
  notesRepo.add({ id: "basics", topic: "Basic Types", completed: true, emphasis: "medium" });
  notesRepo.add({ id: "generics", topic: "Generic Functions", completed: false });
  notesRepo.add({ id: "classes", topic: "Classes & Interfaces", completed: false, emphasis: "high" });

  const firstIncomplete = notesRepo.find((note) => !note.completed);
  const emphasized = notesRepo.find((note) => note.emphasis === "high");

  return [
    `Repository is tracking ${notesRepo.count()} lesson notes`,
    `First incomplete lesson: ${firstIncomplete?.topic ?? "none"}`,
    `High emphasis topic: ${emphasized?.topic ?? "none"}`,
  ];
};

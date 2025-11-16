type Todo = {
  id: number;
  title: string;
  owner: string;
  completed: boolean;
};

export const identity = <T>(value: T): T => value;

export const pluck = <T, K extends keyof T>(items: readonly T[], key: K): T[K][] =>
  items.map((item) => item[key]);

export const createLookup = <T, K extends keyof T>(
  items: readonly T[],
  key: K,
): Record<string, T> => {
  return items.reduce<Record<string, T>>((acc, item) => {
    acc[String(item[key])] = item;
    return acc;
  }, {});
};

export const functionsLesson = (): string[] => {
  const todos: Todo[] = [
    { id: 1, owner: "Ada", title: "Revisit basic types", completed: true },
    { id: 2, owner: "Bob", title: "Generics warm-up", completed: false },
    { id: 3, owner: "Carol", title: "Class syntax review", completed: false },
  ];

  const owners = pluck(todos, "owner");
  const lookup = createLookup(todos, "id");
  const echoedTitle = identity(todos[0]?.title ?? "No first todo");

  return [
    `Owners in queue: ${owners.join(", ")}`,
    `Echoed title via identity(): ${echoedTitle}`,
    `Lookup exposes Todo #2 title: ${lookup["2"]?.title ?? "missing"}`,
    `Incomplete items: ${todos.filter((todo) => !todo.completed).length}`,
  ];
};

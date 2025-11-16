export type ContactInfo = {
  email: string;
  phone?: string;
};

export type Person = {
  id: number;
  name: string;
  hobbies?: string[];
  contact: ContactInfo;
};

const describePerson = (person: Person): string => {
  const hobbyList = person.hobbies?.join(", ") ?? "no listed hobbies";
  return `${person.name} (#${person.id}) enjoys ${hobbyList}`;
};

const averageScore = (scores: ReadonlyArray<number>): number => {
  const total = scores.reduce((sum, score) => sum + score, 0);
  return Number((total / scores.length).toFixed(2));
};

const trackStudyTopics = (...topics: string[]): string =>
  `Study list prepared with ${topics.length} topics: ${topics.join(", ")}`;

export const basicTypesLesson = (): string[] => {
  const ada: Person = {
    id: 1,
    name: "Ada",
    hobbies: ["reading", "piano"],
    contact: { email: "ada@example.com" },
  };

  const bob: Person = {
    id: 2,
    name: "Bob",
    contact: { email: "bob@example.com", phone: "+1-555-0101" },
  };

  const practiceScores: number[] = [10, 8.5, 9.5, 7.75];

  return [
    describePerson(ada),
    describePerson(bob),
    `Average practice score: ${averageScore(practiceScores)}`,
    trackStudyTopics("types", "functions", "classes"),
    `Phone available for Bob: ${bob.contact.phone ?? "not provided"}`,
  ];
};

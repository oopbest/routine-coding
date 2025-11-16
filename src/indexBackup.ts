import { basicTypesLesson } from "./lessons/basicTypes";
import { functionsLesson } from "./lessons/functions";
import { classesLesson } from "./lessons/classes";

type Lesson = {
  title: string;
  run: () => string[];
};

const lessons: Lesson[] = [
  { title: "Working with basic types", run: basicTypesLesson },
  { title: "Generic functions", run: functionsLesson },
  { title: "Classes and interfaces", run: classesLesson },
];

const renderLesson = ({ title, run }: Lesson): void => {
  const divider = "=".repeat(title.length + 4);
  console.log(`\n${divider}\n= ${title} =\n${divider}`);

  run().forEach((line) => console.log(` • ${line}`));
};

export const runAllLessons = (): void => {
  console.log("TypeScript Learning Playground");
  lessons.forEach(renderLesson);
};

if (require.main === module) {
  runAllLessons();
}

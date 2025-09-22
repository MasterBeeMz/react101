import { useState } from "react";
import CourseForm from "./CourseForm";
import CourseList from "./CourseList";
import GPAResult from "./GpaResult";

type Course = {
  id: number;
  name: string;
  grade: string;
};

const gradePoints: Record<string, number> = {
  A: 4.0,
  "B+": 3.5,
  B: 3.0,
  "C+": 2.5,
  C: 2.0,
  "D+": 1.5,
  D: 1.0,
  F: 0.0,
  W: 0.0,
};

export default function GPA() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [gpa, setGpa] = useState<number | null>(null);

  const addCourse = (course: Course) => setCourses([...courses, course]);
  const deleteCourse = (id: number) => setCourses(courses.filter((c) => c.id !== id));

  const calculateGPA = () => {
    const validCourses = courses.filter((c) => c.grade !== "W");
    if (validCourses.length === 0) {
      setGpa(null);
      return;
    }
    const totalPoints = validCourses.reduce((sum, c) => sum + gradePoints[c.grade], 0);
    setGpa(totalPoints / validCourses.length);
  };

  return (
    <div style={{ maxWidth: 400, margin: "20px auto", textAlign: "center" }}>
      <h1>📚 คำนวณ GPA</h1>
      <CourseForm onAdd={addCourse} />
      <CourseList courses={courses} onDelete={deleteCourse} />
      <GPAResult gpa={gpa} onCalculate={calculateGPA} />
    </div>
  );
}

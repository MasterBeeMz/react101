import { useState } from "react";

type CourseFormProps = {
  onAdd: (course: { id: number; name: string; grade: string }) => void;
};

export default function CourseForm({ onAdd }: CourseFormProps) {
  const [courseName, setCourseName] = useState("");
  const [courseGrade, setCourseGrade] = useState("A");

  const handleAdd = () => {
    if (!courseName.trim()) return;
    onAdd({ id: Date.now(), name: courseName, grade: courseGrade });
    setCourseName("");
    setCourseGrade("A");
  };

  return (
    <div style={{ marginBottom: 15 }}>
      <input
        type="text"
        placeholder="ชื่อวิชา"
        value={courseName}
        onChange={(e) => setCourseName(e.target.value)}
      />
      <select value={courseGrade} onChange={(e) => setCourseGrade(e.target.value)}>
        <option>A</option>
        <option>B+</option>
        <option>B</option>
        <option>C+</option>
        <option>C</option>
        <option>D+</option>
        <option>D</option>
        <option>F</option>
        <option>W</option>
      </select>
      <button onClick={handleAdd}>เพิ่ม</button>
    </div>
  );
}

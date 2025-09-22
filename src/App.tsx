import { useState } from "react";
import "./App.css";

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

type Course = {
  id: number;
  name: string;
  grade: string;
};

function App() {
  const [courseName, setCourseName] = useState("");
  const [courseGrade, setCourseGrade] = useState("A");
  const [courses, setCourses] = useState<Course[]>([]);
  const [gpa, setGpa] = useState<number | null>(null);

  const addCourse = () => {
    if (!courseName.trim()) return;
    setCourses([...courses, { id: Date.now(), name: courseName, grade: courseGrade }]);
    setCourseName("");
    setCourseGrade("A");
  };

  const deleteCourse = (id: number) => {
    setCourses(courses.filter((c) => c.id !== id));
  };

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
    <div className="app-container">
      <header className="header">
        <h1>📚 ระบบคำนวณ GPA</h1>
      </header>

      <main className="card">
        <h2>เพิ่มรายวิชา</h2>
        <div className="input-group">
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
          <button className="btn btn-add" onClick={addCourse}>➕ เพิ่ม</button>
        </div>

        <h2>รายวิชาที่เพิ่ม</h2>
        {courses.length === 0 ? (
          <p className="no-data">ยังไม่มีข้อมูลรายวิชา</p>
        ) : (
          <table className="course-table">
            <thead>
              <tr>
                <th>ลำดับ</th>
                <th>รายวิชา</th>
                <th>เกรด</th>
                <th>จัดการ</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((c, idx) => (
                <tr key={c.id}>
                  <td>{idx + 1}</td>
                  <td className={c.grade === "F" ? "grade-f" : ""}>{c.name}</td>
                  <td className={c.grade === "F" ? "grade-f" : ""}>{c.grade}</td>
                  <td>
                    <button className="btn btn-del" onClick={() => deleteCourse(c.id)}>ลบ</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <button className="btn btn-calc" onClick={calculateGPA}>คำนวณ GPA</button>
        {gpa !== null && <p className="gpa-result">🎯 GPA = {gpa.toFixed(2)}</p>}
      </main>

      <footer className="footer">
        <p>© 2025 ระบบคำนวณ GPA | จัดทำเพื่อการศึกษา</p>
      </footer>
    </div>
  );
}

export default App;

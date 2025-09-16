import { useState } from "react";
import { useCourseStore, type Course } from "../Store1/courseStore";

const CourseForm = () => {
  const addCourse = useCourseStore((state) => state.addCourse);

  const [code, setCode] = useState("");
  const [nameTh, setNameTh] = useState("");
  const [nameEn, setNameEn] = useState("");
  const [credit, setCredit] = useState(3);
  const [teacher, setTeacher] = useState("");
  const [grade, setGrade] = useState<number | null>(null);

  const handleAdd = () => {
    if (!code || !nameTh) return;
    const newCourse: Course = {
      id: Date.now().toString(),
      code,
      nameTh,
      nameEn,
      credit,
      teacher,
      grade,
    };
    addCourse(newCourse);
    // reset form
    setCode(""); setNameTh(""); setNameEn(""); setCredit(3); setTeacher(""); setGrade(null);
  };

  return (
    <div>
      <h2>เพิ่มรายวิชา</h2>
      <input placeholder="รหัสวิชา" value={code} onChange={(e) => setCode(e.target.value)} />
      <input placeholder="ชื่อวิชา(ไทย)" value={nameTh} onChange={(e) => setNameTh(e.target.value)} />
      <input placeholder="ชื่อวิชา(อังกฤษ)" value={nameEn} onChange={(e) => setNameEn(e.target.value)} />
      <input type="number" placeholder="หน่วยกิต" value={credit} onChange={(e) => setCredit(Number(e.target.value))} />
      <input placeholder="ชื่ออาจารย์" value={teacher} onChange={(e) => setTeacher(e.target.value)} />
      <input type="number" placeholder="เกรด" value={grade ?? ""} onChange={(e) => setGrade(Number(e.target.value))} />
      <button onClick={handleAdd}>เพิ่มรายวิชา</button>
    </div>
  );
};

export default CourseForm;

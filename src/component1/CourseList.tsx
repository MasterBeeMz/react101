import { useCourseStore } from "../Store1/courseStore";
import DropButton from "./DropButton";

const CourseList = () => {
  const courses = useCourseStore((state) => state.courses);

  return (
    <div>
      <h2>รายวิชาที่ลงทะเบียน</h2>
      {courses.length === 0 && <p>ไม่มีรายวิชา</p>}
      {courses.map((c) => (
        <div key={c.id}>
          {c.code} - {c.nameTh} ({c.nameEn}) - {c.credit} หน่วยกิต - {c.teacher} - เกรด: {c.grade ?? "-"}
          <DropButton id={c.id} />
        </div>
      ))}
    </div>
  );
};

export default CourseList;

import { useCourseStore } from "../Store1/courseStore";

const CourseDrop = () => {
  const dropped = useCourseStore((state) => state.dropped);

  return (
    <div>
      <h2>รายวิชาที่ถอน</h2>
      {dropped.length === 0 && <p>ยังไม่มีรายวิชาถอน</p>}
      {dropped.map((c) => (
        <div key={c.id}>
          {c.code} - {c.nameTh} ({c.nameEn}) - {c.credit} หน่วยกิต
        </div>
      ))}
    </div>
  );
};

export default CourseDrop;

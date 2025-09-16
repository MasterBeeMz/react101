import { useCourseStore } from "../Store1/courseStore";

const GPA = () => {
  const courses = useCourseStore((state) => state.courses);
  const totalCredit = courses.reduce((acc, c) => acc + c.credit, 0);
  const totalScore = courses.reduce((acc, c) => acc + (c.grade ?? 0) * c.credit, 0);
  const gpa = totalCredit > 0 ? totalScore / totalCredit : 0;

  return <h2>GPA รวม: {gpa.toFixed(2)}</h2>;
};

export default GPA;

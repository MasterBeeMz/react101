type Course = {
  id: number;
  name: string;
  grade: string;
};

type CourseListProps = {
  courses: Course[];
  onDelete: (id: number) => void;
};

export default function CourseList({ courses, onDelete }: CourseListProps) {
  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {courses.map((c) => (
        <li key={c.id} style={{ margin: "5px 0" }}>
          <span
            style={{
              color: c.grade === "F" ? "red" : "black",
              fontWeight: c.grade === "F" ? "bold" : "normal",
            }}
          >
            {c.name} ({c.grade})
          </span>
          <button
            onClick={() => onDelete(c.id)}
            style={{ marginLeft: 10, color: "red" }}
          >
            ลบ
          </button>
        </li>
      ))}
    </ul>
  );
}

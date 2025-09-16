import { useCourseStore } from "../Store1/courseStore";

interface DropButtonProps {
  id: string;
}

const DropButton = ({ id }: DropButtonProps) => {
  const dropCourse = useCourseStore((state) => state.dropCourse);

  return <button onClick={() => dropCourse(id)}>ถอน</button>;
};

export default DropButton;

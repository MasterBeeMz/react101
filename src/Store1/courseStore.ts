import { create } from "zustand";

export interface Course {
  id: string;
  code: string;
  nameTh: string;
  nameEn: string;
  credit: number;
  teacher: string;
  grade: number | null; // null = ยังไม่ให้เกรด
}

interface CourseState {
  courses: Course[];  // รายวิชาที่ลงทะเบียน
  dropped: Course[];  // รายวิชาที่ถอน
  addCourse: (course: Course) => void;
  dropCourse: (id: string) => void;
}

export const useCourseStore = create<CourseState>((set) => ({
  courses: [],
  dropped: [],
  addCourse: (course) =>
    set((state) => ({ courses: [...state.courses, course] })),
  dropCourse: (id) =>
    set((state) => {
      const courseToDrop = state.courses.find((c) => c.id === id);
      if (!courseToDrop) return state;
      return {
        courses: state.courses.filter((c) => c.id !== id),
        dropped: [...state.dropped, courseToDrop],
      };
    }),
}));

import { createContext, useContext, useState } from "react";

const CourseContext = createContext();

export function CourseProvider({ children }) {
  const [instructorCourses, setInstructorCourses] = useState([]);

  const addCourse = (course) => {
    setInstructorCourses((prev) => [
      {
        ...course,
        id: Date.now(),
        status: "pending",
        rating: 0,
        enrolledCount: 0,
        level: course.level || "Beginner",
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
  };

  return (
    <CourseContext.Provider value={{ instructorCourses, addCourse }}>
      {children}
    </CourseContext.Provider>
  );
}

export const useCourses = () => useContext(CourseContext);

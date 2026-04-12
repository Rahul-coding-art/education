import React from "react";
import Courses from "../../component/courses/Courses";
import { coursesData } from "../../data/coursesData";

const CoursesPage = () => {
  return (
    <div>
      <Courses coursesData={coursesData} />
    </div>
  );
};

export default CoursesPage;

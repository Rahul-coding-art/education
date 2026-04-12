import React from "react";
import { useParams } from "react-router-dom";
import { coursesData } from "../../data/coursesData";

const CourseDetails = () => {
  const { id } = useParams();

  // find course
  const course = coursesData.find((item) => item.id === parseInt(id));

  // if not found
  if (!course) {
    return <h2>Course Not Found</h2>;
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>{course.title}</h1>

      <img src={course.image} alt="" width="400" />

      <p>{course.description}</p>

      <h3>Price: ${course.price}</h3>
      <p>Old Price: ${course.oldPrice}</p>

      <p>👨‍🎓 Students: {course.students}</p>
      <p>📚 Lessons: {course.lessons}</p>
    </div>
  );
};

export default CourseDetails;

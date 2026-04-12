import React, { useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import Nav from "react-bootstrap/Nav";
import "./courses.css";
import { categories, coursesData } from "../../data/coursesData";

const Courses = () => {
  const [activeTab, setActiveTab] = useState("ALL");

  const filteredCourses =
    activeTab === "ALL"
      ? coursesData
      : coursesData.filter((cat) => cat.category === activeTab);

  return (
    <>
      <section className="courses-section spacing">
        <Container>
          <Row className="pb-5">
            <Col>
              <h2 className="hero-heading">Explore Top Courses</h2>
            </Col>
            <Col md={6} className="d-flex justify-content-end align-items-end">
              <Link className="btn btn-primary green">Find Courses</Link>
            </Col>
          </Row>

          {/* TABS */}
          <Nav className="course-tabs mb-4">
            {categories.map((cat, i) => (
              <Nav.Item key={i}>
                <Nav.Link
                  className={activeTab === cat ? "active-tab" : ""}
                  onClick={() => setActiveTab(cat)}
                >
                  {cat}
                </Nav.Link>
              </Nav.Item>
            ))}
          </Nav>

          {/* CARDS */}
          <Row>
            {filteredCourses.map((course, index) => (
              <Col lg={3} md={6} key={index} className="mb-4">
                <Link to={`/courses/${course.id}`}>
                  <div className="course-card">
                    <img src={course.image} alt="" />

                    <div className="course-body">
                      <h5>{course.title}</h5>

                      <p className="rating">⭐⭐⭐⭐⭐ (4.8 / 2.6k)</p>

                      <div className="price">
                        <span className="new">${course.price}</span>
                        <span className="old">${course.oldPrice}</span>
                      </div>

                      <div className="meta">
                        <span>
                          <i className="bi bi-person-fill"></i>{" "}
                          {course.students} Student
                        </span>
                        <span>
                          <i className="bi bi-file-earmark-text-fill"></i>{" "}
                          {course.lessons} Lessons
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </>
  );
};

export default Courses;

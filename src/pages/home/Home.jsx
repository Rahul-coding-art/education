import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import { Images } from "../../assets/Images";
import "./home.css";
import SliderText from "../../component/slider-text/SliderText";
import Courses from "../../component/courses/Courses";
import { teamMemberData } from "../../data/teamMemberData";
import { coursesCategoryData } from "../../data/coursesCategoryData";
import SliderBrand from "../../component/slider-brand/SliderBrand";
import Testinomial from "../../component/testinomial/Testinomial";

const Home = () => {
  const starIcon =
    "data:image/svg+xml;utf8,<svg width='20' height='20' viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg'><path fill-rule='evenodd' clip-rule='evenodd' d='M0 10.3883C0.294381 10.3509 0.505375 10.3017 0.71737 10.3005C3.46124 10.2863 5.60128 9.55648 7.33842 8.35709C8.78622 7.3563 9.78189 6.23457 10.1446 4.91067C10.5374 3.48005 11.0559 2.06247 11.5281 0.639555C11.5703 0.511493 11.6105 0.360307 11.7481 0.271967C11.942 0.148055 12.2434 -0.0143946 12.4675 0.00102031C12.6805 0.0158423 12.9497 0.222165 13.0191 0.372163C13.1215 0.595087 13.0552 0.842912 13.0824 1.07888C13.2491 2.49824 13.2863 3.92827 13.6259 5.33339C14.0991 7.29227 15.7529 8.8889 18.4747 10.0788C18.8695 10.2513 19.2824 10.4251 19.5889 10.6456C19.819 10.811 20.0641 11.0802 19.9848 11.2521C19.9084 11.4199 19.4563 11.5604 19.1197 11.6482C18.2275 11.8806 17.258 12.0223 16.413 12.2992C13.7113 13.1831 12.7006 14.7418 12.0555 16.3871C11.7049 17.2805 11.6346 18.2125 11.4366 19.1268C11.3583 19.4872 11.4176 19.9094 10.5816 19.993C10.0542 20.0457 9.82509 19.8044 9.66635 19.1778C9.38804 18.0827 9.18809 16.9758 8.76009 15.9003C8.42652 15.0614 7.91313 14.2296 7.27212 13.4541C6.07149 12.0003 4.08918 11.1324 1.27297 11.047C0.593784 11.0274 0.0120566 10.9936 0 10.3883ZM16.8289 11.009C16.0674 10.4772 15.3289 10.0183 14.706 9.51024C14.0539 8.97842 13.4471 8.41875 12.9397 7.83535C12.4685 7.29405 12.155 6.70532 11.6587 5.96896C10.2431 7.91657 8.29089 9.38929 5.70577 10.4162C6.76473 11.1158 7.90206 11.7258 8.73396 12.4563C9.5518 13.1736 10.0582 14.0138 10.7514 14.861C13.1045 12.097 13.4913 12.0934 16.8289 11.009Z' fill='%23F4D501'/></svg>";

  return (
    <>
      <section className="hero-section">
        <Container>
          <Row>
            <img src={Images.herosvg} alt="" className="svg" />
            <Col lg={6} className="hero-left-content">
              <h1 className="hero-heading">
                Get <span className="hero-span">2500+ </span>
                <br /> Best Online Courses <br /> From EduThink
              </h1>

              <p className="hero-passage">
                Best online education platforms offer flexible learning, quality
                courses, and expert instructors.
              </p>
              <Link className="btn btn-primary green" to="/courses">
                Find Courses
              </Link>

              <div className="instructor-hero">
                <p className="hero-passage">250+ Instructors</p>

                <div className="instructor-image-container">
                  <img src={Images.instructor1} alt="" />
                  <img src={Images.instructor2} alt="" />
                  <img src={Images.instructor3} alt="" />

                  <div className="instructor-plus-cont">
                    <i className="bi bi-plus"></i>
                  </div>
                </div>
              </div>
            </Col>
            <Col lg={6} className="hero-right-content">
              <div className="thumbnail-container">
                <img src={Images.thumbnail} alt="" />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <SliderText starIcon={starIcon} />

      <section className="learning-section">
        <Container>
          <Row>
            <Col lg={4}>
              <div className="mask-wrapper">
                <img src={Images.coursesleft} />
              </div>
              <div>
                <h4 className="text-white">
                  Learn With 200+ World className Institutions And Educators
                </h4>
              </div>
            </Col>
            <Col lg={8}>
              <Row>
                <Col md={6}>
                  <h2 className="second-heading">
                    Learning Focused on Your Goals
                  </h2>
                </Col>
                <Col md={6} className="learning-right-section">
                  <p>
                    <img src={starIcon} alt="" /> Learn from top educators in
                    your city
                  </p>
                  <p>
                    <img src={starIcon} alt="" /> In-person classes & doubt
                    solving
                  </p>
                  <p>
                    <img src={starIcon} alt="" /> Bonus access to online
                    learning
                  </p>
                </Col>
                <Col md={12}>
                  <Row>
                    <Col lg={4} md={6}>
                      <div className="learning-card">
                        <img src={Images.learning1} alt="" />
                        <h5>Daily Live Classes</h5>
                        <p>
                          Interact with educators, ask questions, participate in
                          live polls, and clear your doubts
                        </p>
                      </div>
                    </Col>
                    <Col lg={4} md={6}>
                      <div className="learning-card">
                        <img src={Images.learning2} alt="" />
                        <h5>Practice and Revise</h5>
                        <p>
                          Learning extends beyond classes with our practice
                          section, mock tests.
                        </p>
                      </div>
                    </Col>
                    <Col lg={4} md={6}>
                      <div className="learning-card">
                        <img src={Images.learning3} alt="" />
                        <h5>Learn Anytime</h5>
                        <p>
                          One subscription gives you access to all live and
                          recorded classes
                        </p>
                      </div>
                    </Col>
                  </Row>
                </Col>
              </Row>
            </Col>
          </Row>
        </Container>
      </section>

      <Courses />

      <section className="courses-Categories-section">
        <Container>
          <h2 className="heading text-center">Courses & Categories</h2>
          <Row>
            {coursesCategoryData.map((item) => (
              <Col lg={2} md={4} sm={6} xs={6} key={item.id}>
                <div className="flip-card">
                  <div className="flip-card-inner">
                    <div className="flip-card-front">
                      <i
                        className={`bi ${item.icon}`}
                        style={{ fontSize: "2rem" }}
                      ></i>
                      <h5>{item.title}</h5>
                      <p>{item.courses} Courses</p>
                    </div>

                    <div className="flip-card-back">
                      <i
                        className={`bi ${item.icon}`}
                        style={{ fontSize: "2rem" }}
                      ></i>
                      <h5>{item.title}</h5>
                      <p>{item.courses} Courses</p>
                    </div>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="team-member-section spacing">
        <Container>
          <Row>
            <Col lg={4}>
              <div>
                <h2 className="hero-heading">
                  Meet our Highly Skilled{" "}
                  <span className="hero-span">Mentors</span>
                </h2>
                <div className="stats-container">
                  <div className="stat-item">
                    <div className="circle yellow">1.2</div>
                    <h2>Millions</h2>
                    <p>Student enrolled</p>
                  </div>

                  <div className="stat-item">
                    <div className="circle green">32.2</div>
                    <h2>K</h2>
                    <p>Classes completed</p>
                  </div>

                  <div className="stat-item">
                    <div className="circle pink">99.9</div>
                    <h2>%</h2>
                    <p>Satisfaction rate</p>
                  </div>
                </div>
              </div>
            </Col>

            <Col lg={8}>
              <Row>
                {teamMemberData.map((team, idx) => (
                  <Col lg={4} md={6} key={idx}>
                    <div className="team-card">
                      <img src={team.image} alt="" />
                      <div className="team-content">
                        <h4>{team.name}</h4>
                        <p>{team.role}</p>
                      </div>
                    </div>
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>
        </Container>
      </section>

      <Testinomial />

      <SliderBrand />
    </>
  );
};

export default Home;

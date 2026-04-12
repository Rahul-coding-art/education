import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "./footer.css";
import { Images } from "../../assets/Images";
import { Link } from "react-router-dom";

const Footer = () => {
  console.log("check update");
  return (
    <footer className="footer-section">
      <Container>
        <Row>
          <Col lg={6}>
            <h2 className="hero-heading footer-heading">
              Sign Up to Receive Our Latest Updates
            </h2>
          </Col>
          <Col lg={6}>
            <input type="text" placeholder="Your Email Here" />
            <Link className="btn btn-primary green">Find Courses</Link>
          </Col>
        </Row>
        <Row className="align-items-center">
          {/* Left Content */}
          <Col lg={8}>
            <Row>
              {/* Get In Touch */}
              <Col md={4} className="footer-contact">
                <h5 className="footer-title">Get In Touch</h5>
                <p>Call us directly?</p>
                <p className="highlight">+92 (123) 456–7890</p>

                <p>Address</p>
                <p className="highlight">123 Innovation Lane</p>

                <p>Supports</p>
                <p className="highlight">info@example.com</p>
              </Col>

              {/* Popular Courses */}
              <Col md={4}>
                <h5 className="footer-title">Popular Courses</h5>
                <ul className="footer-list">
                  <ul className="footer-list">
                    <li>
                      <Link to="/business">Business Management</Link>
                    </li>
                    <li>
                      <Link to="/arts">Arts & Design</Link>
                    </li>
                    <li>
                      <Link to="/personal">Personal Development</Link>
                    </li>
                    <li>
                      <Link to="/fitness">Health & Fitness</Link>
                    </li>
                    <li>
                      <Link to="/data-science">Data Science</Link>
                    </li>
                    <li>
                      <Link to="/marketing">Marketing</Link>
                    </li>
                  </ul>
                </ul>
              </Col>

              {/* Links */}
              <Col md={4}>
                <h5 className="footer-title">Links</h5>
                <ul className="footer-list">
                  <li>
                    <Link to="/">Home</Link>
                  </li>
                  <li>
                    <Link to="/about">About us</Link>
                  </li>
                  <li>
                    <Link to="/courses">Courses</Link>
                  </li>
                  <li>
                    <Link to="/team">Team</Link>
                  </li>
                  <li>
                    <Link to="/blogs">Blogs</Link>
                  </li>
                  <li>
                    <Link to="/faqs">FAQs</Link>
                  </li>
                </ul>
              </Col>
            </Row>
          </Col>

          {/* Right Image */}
          <Col lg={4} className="text-center mt-4 mt-lg-0">
            <div className="footer-image-wrapper">
              <img
                src={Images.footerThumbnail}
                alt="students"
                className="footer-image"
              />
            </div>
          </Col>
        </Row>

        {/* Bottom */}
        <div className="footer-bottom">
          <p className="">
            Copyright © 2026 Design & Developed by
            <span className="brand">Rahul</span>
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;

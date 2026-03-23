import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import Offcanvas from "react-bootstrap/Offcanvas";
import { Images } from "../../assets/Images";
import "./header.css";
import { Link } from "react-router-dom";
import {
  coursesMenu,
  instructorsMenu,
  blogMenu,
  pagesMenu,
} from "../../data/navbarData";

const Header = () => {
  return (
    <Navbar expand="lg" className="my-header">
      <Container fluid>
        <Navbar.Brand as={Link} to="/">
          <img src={Images.Logo} alt="logo" />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="mobile-menu" className="d-lg-none" />

        {/* ================= MOBILE MENU ================= */}
        <Navbar.Offcanvas
          id="mobile-menu"
          placement="start"
          className="d-lg-none"
        >
          <Offcanvas.Header closeButton>
            <Offcanvas.Title>
              <img src={Images.Logo} alt="logo" height="40" />
            </Offcanvas.Title>
          </Offcanvas.Header>

          <Offcanvas.Body>
            <Nav className="flex-column">
              <Nav.Link as={Link} to="/">
                Home
              </Nav.Link>

              {coursesMenu.map((courses, idx) => (
                <NavDropdown title={courses.title} id="m-Courses " key={idx}>
                  {courses.submenu.map((submenu, idx) => (
                    <NavDropdown.Item as={Link} to={submenu.link} key={idx}>
                      {submenu.title}
                    </NavDropdown.Item>
                  ))}
                </NavDropdown>
              ))}

              {instructorsMenu.map((instructors, idx) => (
                <NavDropdown
                  title={instructors.title}
                  id="m-instructors "
                  key={idx}
                >
                  {instructors.submenu.map((submenu, idx) => (
                    <NavDropdown.Item as={Link} to={submenu.link} key={idx}>
                      {submenu.title}
                    </NavDropdown.Item>
                  ))}
                </NavDropdown>
              ))}

              {blogMenu.map((blog, idx) => (
                <NavDropdown title={blog.title} id="m-blog " key={idx}>
                  {blog.submenu.map((submenu, idx) => (
                    <NavDropdown.Item as={Link} to={submenu.link} key={idx}>
                      {submenu.title}
                    </NavDropdown.Item>
                  ))}
                </NavDropdown>
              ))}

              {pagesMenu.map((pages, idx) => (
                <NavDropdown title={pages.title} id="m-blog " key={idx}>
                  {pages.submenu.map((submenu, idx) => (
                    <NavDropdown.Item as={Link} to={submenu.link} key={idx}>
                      {submenu.title}
                    </NavDropdown.Item>
                  ))}
                </NavDropdown>
              ))}

              {/* <NavDropdown title="Pages" id="pages">
                <NavDropdown.Item as={Link} to="/">
                  About Us
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/">
                  Faqs
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/">
                  Testimonials
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/">
                  Pricing Plans
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/">
                  Login
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/">
                  Register
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/">
                  Error 404
                </NavDropdown.Item>
              </NavDropdown> */}
            </Nav>
          </Offcanvas.Body>
        </Navbar.Offcanvas>

        {/* ================= DESKTOP MENU ================= */}
        <Navbar.Collapse className="d-none d-lg-flex">
          <Nav className="mx-auto">
            <Nav.Link as={Link} to="/">
              Home
            </Nav.Link>
            {/* CUSTOM HOVER DROPDOWN */}

            {coursesMenu.map((courses, idx) => (
              <Nav.Item className="custom-dropdown" key={idx}>
                <span className="nav-link">
                  {courses.title} <i className="bi bi-plus"></i>
                </span>

                <div className="custom-dropdown-content">
                  {courses.submenu.map((submenu, idx) => (
                    <Nav.Link as={Link} to={submenu.link} key={idx}>
                      {submenu.title}
                    </Nav.Link>
                  ))}
                </div>
              </Nav.Item>
            ))}

            {instructorsMenu.map((instructors, idx) => (
              <Nav.Item className="custom-dropdown" key={idx}>
                <span className="nav-link">
                  {instructors.title} <i className="bi bi-plus"></i>
                </span>

                <div className="custom-dropdown-content">
                  {instructors.submenu.map((submenu, idx) => (
                    <Nav.Link as={Link} to={submenu.link} key={idx}>
                      {submenu.title}
                    </Nav.Link>
                  ))}
                </div>
              </Nav.Item>
            ))}

            {blogMenu.map((blog, idx) => (
              <Nav.Item className="custom-dropdown" key={idx}>
                <span className="nav-link">
                  {blog.title} <i className="bi bi-plus"></i>
                </span>

                <div className="custom-dropdown-content">
                  {blog.submenu.map((submenu, idx) => (
                    <Nav.Link as={Link} to={submenu.link} key={idx}>
                      {submenu.title}
                    </Nav.Link>
                  ))}
                </div>
              </Nav.Item>
            ))}

            {pagesMenu.map((pages, idx) => (
              <Nav.Item className="custom-dropdown" key={idx}>
                <span className="nav-link">
                  {pages.title} <i className="bi bi-plus"></i>
                </span>

                <div className="custom-dropdown-content">
                  {pages.submenu.map((submenu, idx) => (
                    <Nav.Link as={Link} to={submenu.link} key={idx}>
                      {submenu.title}
                    </Nav.Link>
                  ))}
                </div>
              </Nav.Item>
            ))}

            {/* CUSTOM HOVER DROPDOWN */}
            {/* <Nav.Item className="custom-dropdown">
              <span className="nav-link">
                Pages <i className="bi bi-plus"></i>
              </span>
              <div className="custom-dropdown-content">
                <Nav.Link as={Link} to="/">
                  About Us
                </Nav.Link>
                <Nav.Link as={Link} to="/">
                  Faqs
                </Nav.Link>
                <Nav.Link as={Link} to="/">
                  Testimonials
                </Nav.Link>
                <Nav.Link as={Link} to="/">
                  Pricing Plans
                </Nav.Link>
                <Nav.Link as={Link} to="/">
                  Login
                </Nav.Link>
                <Nav.Link as={Link} to="/">
                  Register
                </Nav.Link>
                <Nav.Link as={Link} to="/">
                  Error 404
                </Nav.Link>
              </div>
            </Nav.Item> */}
          </Nav>

          <Nav>
            <Nav.Link as={Link} to="/">
              <i className="bi bi-telephone"></i> +01 123 456 7890
            </Nav.Link>
            <Button className="btn btn-primary yellow">Contact Us</Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;

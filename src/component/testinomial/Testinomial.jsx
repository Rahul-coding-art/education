import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Col, Container, Row } from "react-bootstrap";
import { Images } from "../../assets/Images";
import "./testinomial.css";

const quoteIcon =
  "data:image/svg+xml,%3csvg%20width='124'%20height='88'%20viewBox='0%200%20124%2088'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M54.5016%203.78713V52.4188L38.3959%2084.6159C37.8499%2085.5836%2037.0679%2086.3973%2036.1228%2086.9815C35.1777%2087.5656%2034.1002%2087.9012%2032.9905%2087.9569H18.9505C16.8835%2087.9569%2015.9397%2086.4814%2016.8835%2084.6159L32.8891%2052.4188H3.9927C2.99995%2052.4185%202.04799%2052.0239%201.34613%2051.3218C0.644278%2050.6197%200.25%2049.6676%200.25%2048.6748V3.78583C0.250689%202.79331%200.645449%201.84168%201.34751%201.14011C2.04957%200.438532%203.00148%200.0444334%203.994%200.0444336H50.7589C51.7516%200.0444335%2052.7037%200.438712%2053.4058%201.14057C54.1079%201.84242%2054.5026%202.79439%2054.5029%203.78713H54.5016ZM123.75%203.78713V52.4188L107.656%2084.6159C107.106%2085.583%20106.321%2086.396%20105.374%2086.9799C104.427%2087.5638%20103.349%2087.8998%20102.238%2087.9569H88.2119C86.1319%2087.9569%2085.1998%2086.4814%2086.1319%2084.6159L102.15%2052.4188H73.2411C72.7494%2052.4188%2072.2626%2052.322%2071.8083%2052.1338C71.3541%2051.9457%2070.9413%2051.6699%2070.5937%2051.3222C70.246%2050.9746%2069.9702%2050.5618%2069.7821%2050.1076C69.5939%2049.6533%2069.4971%2049.1665%2069.4971%2048.6748V3.78583C69.4978%202.79331%2069.8925%201.84168%2070.5946%201.14011C71.2967%200.438532%2072.2486%200.0444334%2073.2411%200.0444336H120.006C120.999%200.0447782%20121.95%200.439208%20122.652%201.14103C123.354%201.84284%20123.75%202.79461%20123.75%203.78713Z'%20fill='%23EFD5C3'/%3e%3c/svg%3e";

const Testimonial = () => {
  const [activeIndex, setActiveIndex] = useState(1);

  const data = [
    {
      name: "Sophia Lee",
      role: "Web Development",
      img: Images.testinomialUser1,
      text: "The hands-on learning experience and collaborative environment gave me the confidence to work on real client projects successfully.",
    },
    {
      name: "Emily Davis",
      role: "UI/UX Developer",
      img: Images.testinomialUser2,
      text: "The structured curriculum and real-world projects helped me build strong practical skills. The mentors were supportive and always available for guidance.",
    },
    {
      name: "John Smith",
      role: "Frontend Developer",
      img: Images.testinomialUser3,
      text: "The interactive sessions, peer discussions, and timely mentor feedback created a collaborative learning environment that enhanced my understanding.",
    },
  ];

  return (
    <section className="testimonial-section spacing">
      <Container>
        <Row>
          {/* LEFT TEXT */}
          <Col lg={6}>
            <h2 className="hero-heading">
              What Our <span className="hero-span">Students</span> Have to Say
            </h2>
            <p className="hero-passage">
              Our students consistently praise the transformative learning
              experience we provide.
            </p>
          </Col>

          {/* RIGHT SLIDER */}
          <Col lg={6}>
            <div className="testimonial-wrapper">
              <Swiper
                modules={[Autoplay, Navigation, Pagination]}
                slidesPerView={1}
                loop={true}
                speed={1500}
                autoplay={{
                  delay: 3000,
                  disableOnInteraction: false,
                }}
                navigation={{
                  nextEl: ".custom-next",
                  prevEl: ".custom-prev",
                }}
                pagination={{
                  el: ".custom-progress",
                  type: "progressbar",
                }}
                onSlideChange={(swiper) => setActiveIndex(swiper.realIndex + 1)}
              >
                {data.map((item, index) => (
                  <SwiperSlide key={index}>
                    <div className="testimonial-card">
                      {/* Stars */}
                      <div className="stars">
                        <i className="bi bi-star-fill"></i>
                        <i className="bi bi-star-fill"></i>
                        <i className="bi bi-star-fill"></i>
                        <i className="bi bi-star-fill"></i>
                        <i className="bi bi-star-fill"></i>
                        <span>Highly Experienced Mentors</span>
                      </div>

                      {/* Text */}
                      <p className="testimonial-text">{item.text}</p>

                      {/* User */}
                      <div className="user">
                        <img src={item.img} alt="" />
                        <div>
                          <h5>{item.name}</h5>
                          <p>{item.role}</p>
                        </div>
                      </div>

                      {/* Quote */}
                      <div className="quote-icon">
                        <img src={quoteIcon} alt="" />
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* ✅ CONTROLS (FRACTION + PROGRESS + ARROWS) */}
              <div className="controls">
                <span>
                  {activeIndex}/{data.length}
                </span>

                <div className="progress-section">
                  <button className="custom-prev">←</button>
                  <div className="custom-progress"></div>
                  <button className="custom-next">→</button>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Testimonial;

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
// import "./slidertext.css";

// ✅ Import modules
import { Autoplay } from "swiper/modules";

import "swiper/css";
import { Images } from "../../assets/Images";
import { Container } from "react-bootstrap";

const SliderBrand = () => {
  return (
    <section className="brands-section spacing">
      <Container>
        <Swiper
          modules={[Autoplay]}
          slidesPerView={5}
          spaceBetween={30}
          loop={true}
          speed={5000}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          breakpoints={{
            320: { slidesPerView: 2 },
            576: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 5 },
          }}
        >
          <SwiperSlide>
            <div className="brand-item">
              <img src={Images.brand1} />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="brand-item">
              <img src={Images.brand2} />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="brand-item">
              <img src={Images.brand3} />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="brand-item">
              <img src={Images.brand4} />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="brand-item">
              <img src={Images.brand1} />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="brand-item">
              <img src={Images.brand2} />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="brand-item">
              <img src={Images.brand3} />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="brand-item">
              <img src={Images.brand4} />
            </div>
          </SwiperSlide>
        </Swiper>
      </Container>
    </section>
  );
};

export default SliderBrand;

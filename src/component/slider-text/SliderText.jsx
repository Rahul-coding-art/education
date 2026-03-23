import { Swiper, SwiperSlide } from "swiper/react";
import "./slidertext.css";

// ✅ Import modules
import { Autoplay } from "swiper/modules";

import "swiper/css";

const starIcon =
  "data:image/svg+xml,%3csvg%20width='39'%20height='38'%20viewBox='0%200%2039%2038'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M0.218262%2019.7378C0.7808%2019.6668%201.18399%2019.5733%201.5891%2019.571C6.83241%2019.544%2010.9218%2018.1573%2014.2414%2015.8785C17.008%2013.977%2018.9106%2011.8457%2019.6037%209.33027C20.3544%206.61209%2021.3451%203.91869%2022.2475%201.21515C22.3281%200.971836%2022.4049%200.684582%2022.6679%200.516738C23.0385%200.281305%2023.6145%20-0.0273497%2024.0426%200.00193859C24.4496%200.0301004%2024.9642%200.422113%2025.0966%200.707111C25.2925%201.13066%2025.1658%201.60153%2025.2176%202.04987C25.5363%204.74665%2025.6073%207.4637%2026.2563%2010.1334C27.1606%2013.8553%2030.3208%2016.8889%2035.5218%2019.1497C36.2764%2019.4775%2037.0654%2019.8076%2037.651%2020.2266C38.0907%2020.5409%2038.5592%2021.0524%2038.4075%2021.379C38.2616%2021.6978%2037.3976%2021.9648%2036.7544%2022.1315C35.0495%2022.5731%2033.1968%2022.8423%2031.5821%2023.3684C26.4195%2025.048%2024.488%2028.0095%2023.2554%2031.1354C22.5854%2032.833%2022.451%2034.6038%2022.0728%2036.3409C21.923%2037.0258%2022.0363%2037.8278%2020.4389%2037.9866C19.4309%2038.0869%2018.9932%2037.6284%2018.6899%2036.4377C18.158%2034.3571%2017.776%2032.254%2016.9581%2030.2106C16.3207%2028.6166%2015.3396%2027.0362%2014.1147%2025.5628C11.8204%2022.8006%208.03235%2021.1515%202.6508%2020.9893C1.35293%2020.9521%200.241301%2020.8879%200.218262%2019.7378ZM32.377%2020.9172C30.9217%2019.9067%2029.5105%2019.0348%2028.3202%2018.0695C27.0742%2017.059%2025.9145%2015.9956%2024.945%2014.8872C24.0445%2013.8587%2023.4455%2012.7401%2022.4971%2011.341C19.7919%2015.0415%2016.0615%2017.8397%2011.1215%2019.7907C13.1451%2021.1199%2015.3185%2022.2791%2016.9082%2023.6669C18.471%2025.0299%2019.4386%2026.6261%2020.7634%2028.2359C25.2598%2022.9843%2025.999%2022.9775%2032.377%2020.9172Z'%20fill='%23222222'/%3e%3c/svg%3e";

const SliderText = () => {
  return (
    <div className="stats-section">
      <Swiper
        modules={[Autoplay]}
        slidesPerView={4}
        spaceBetween={30}
        loop={true}
        speed={5000}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
        }}
        breakpoints={{
          320: { slidesPerView: 1 },
          576: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
        }}
      >
        <SwiperSlide>
          <div className="stat-item">
            <img src={starIcon} alt="" /> <i className="bi bi-plus"></i> Top
            Instructors
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="stat-item">
            <img src={starIcon} alt="" /> 2500 <i className="bi bi-plus"></i>
            Online Courses
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="stat-item">
            <img src={starIcon} alt="" /> 56 <i className="bi bi-plus"></i>
            Wonderful Awards
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="stat-item">
            <img src={starIcon} alt="" /> 5000 <i className="bi bi-plus"></i>
            Members
          </div>
        </SwiperSlide>

        {/* duplicate for smooth loop */}
        <SwiperSlide>
          <div className="stat-item">
            <img src={starIcon} alt="" /> Online Certifications
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default SliderText;

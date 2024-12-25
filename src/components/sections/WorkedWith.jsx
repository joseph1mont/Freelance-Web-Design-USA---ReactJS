import { styled } from "styled-components";
import workedWith from "../data/workedWith.json";

import Section from "../Section";
import Container from "../Container";

// import Swiper core and required modules
// Pagination removed
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
// import "swiper/css/pagination";
import "swiper/css/autoplay";
import "swiper/css/scrollbar";

const CompanyLogo = styled.img`
  margin-top: 2rem;
  width: auto;
  max-width: 240px;
  height: 115px;

  @media screen and (max-width: 768px) {
    max-width: 60vw;
    height: 70px;
  }
`;

export default function WorkedWith() {
  return (
    <>
      <Section
        id="WorkedWith"
        style={{ color: "#121212", backgroundColor: "#ffffff" }}
        title="Worked With"
      >
        <Container>
          <Swiper
            slidesPerView={2}
            breakpoints={{
              0: {
                slidesPerView: 1,
              },
              769: {
                slidesPerView: 2,
              },
            }}
            spaceBetween={0}
            centeredSlides={true}
            autoplay={{
              delay: 1500,
              disableOnInteraction: false,
            }}
            // pagination={{
            //   clickable: true,
            // }}
            navigation={true}
            modules={[Autoplay, Navigation]}
            className="mySwiper"
          >
            {workedWith.map((item) => (
              <SwiperSlide key={item.id}>
                <CompanyLogo
                  className="workWithLogo"
                  src={item.logo}
                  alt={item.company}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </Container>
      </Section>
    </>
  );
}

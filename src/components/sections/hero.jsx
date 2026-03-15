import Portfolio from "./Portfolio";

import { styled } from "styled-components";
import Container from "../Container";
import TypewriterMessage from "./TypewriterMessage";

import myFace from "/images/joseph-photo.webp";

const HeroWrapper = styled.div`
  position: relative;
  height: 95vh;
  margin-top: -70px;
  padding: 0;
  background: linear-gradient(135deg, #2b5ea6, #1c3b5a);
  text-align: center;
  text-transform: uppercase;

  .content {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 65%;
    color: white;
  }

  .face-wrapper {
    position: relative;
    display: inline-block;
    margin-bottom: 1rem;

    img {
      width: 150px;
      height: 150px;
      border-radius: 50%;
      // border: 5px solid white;
      // box-shadow: 0 0 5px rgba(0, 0, 0, 0.5);
    }

    &::after {
      content: "";
      position: absolute;
      bottom: -20px;
      left: 50%;
      transform: translateX(-50%);
      border-width: 10px;
      border-style: solid;
      border-color: white transparent transparent transparent;
    }
  }
`;

const Heading1 = styled.h1`
  font-size: 1rem;
  line-height: 1;
  margin-bottom: 3rem;

  @media screen and (max-width: 768px) {
    display: none;
  }
`;

const Button = styled.button`
  margin: 2rem 0.5rem;
  border: 1px solid #cccccc;
  color: #cccccc;
  border-radius: 5px;

  @media screen and (max-width: 768px) {
    margin: 0.5rem;
  }
`;

const buttonFilled = {
  color: "#ffffff",
  background: "#1c3b5a",
  border: "1px solid #ffffff",
};

const Hero = () => {
  // const contactRef = useRef();
  return (
    <HeroWrapper>
      <Container>
        <div className="content">
          <div className="face-wrapper">
            <img src={myFace} alt="Jospeh Picture " />
          </div>
          <p>Hi, my name is</p>
          <h2>Joseph Thomas</h2>
          <Heading1>
            Freelance Web Developer | WordPress, React & Shopify Development
          </Heading1>
          <TypewriterMessage />
          <Button
            style={buttonFilled}
            onClick={() => {
              const element = document.getElementById("projects");
              element?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Latest Projects
          </Button>
          <Button
            onClick={() => {
              const element = document.getElementById("contact");
              element?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Get In Touch
          </Button>
        </div>
        <Portfolio />
      </Container>
    </HeroWrapper>
  );
};

export default Hero;

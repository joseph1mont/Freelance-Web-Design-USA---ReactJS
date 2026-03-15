import { styled } from "styled-components";
import { Link } from "react-router-dom";
import Section from "../Section";
import Container from "../Container";

const Article = styled.article`
  text-align: left;

  a {
    color: #33333366;
    text-decoration: underline;
    font-weight: 500;
  }
`;

const Heading = styled.h2`
  margin-bottom: 1rem;
`;

const Paragraph = styled.p`
  margin-bottom: 1.5rem;
  line-height: 1.7;
  font-size: 16px;
`;

const About = () => {
  return (
    <Section
      id="about"
      style={{ backgroundColor: "#ffffff", color: "#121212" }}
      title="About"
    >
      <Container>
        <Article>
          <header>
            <Heading>Freelance Web Developer in Jacksonville Florida</Heading>
          </header>

          <Paragraph>
            I’m <strong>Joseph Thomas</strong>, a freelance web developer based
            in Jacksonville, Florida with a Bachelor’s degree in Computer
            Science and over 20 years of experience building websites and web
            applications. I help businesses create modern, responsive, and
            SEO-friendly websites that improve online visibility and customer
            engagement.
          </Paragraph>

          <Paragraph>
            My work focuses on{" "}
            <strong>
              WordPress development, ReactJS applications, and custom website
              design
            </strong>
            . I build scalable websites, custom themes, and fast loading
            interfaces designed to deliver excellent user experience across
            desktop and mobile devices.
          </Paragraph>

          <Paragraph>
            Many businesses search for a reliable{" "}
            <Link to="/jacksonville-web-developer">
              freelance web developer in Jacksonville
            </Link>{" "}
            who understands both development and SEO. I work with startups,
            agencies, and small businesses to create websites that perform well
            on Google and convert visitors into customers.
          </Paragraph>

          <Paragraph>
            You can explore examples of my development work and completed
            projects in my <Link to="/portfolio">Portfolio</Link>. If you need
            help with a new website, a redesign, or fixing technical issues, I’m
            available for freelance and contract development.
          </Paragraph>
        </Article>
      </Container>
    </Section>
  );
};

export default About;

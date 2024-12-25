import { useEffect, useRef } from "react";
import { styled } from "styled-components";
import projectsList from "../data/latestProjects.json";
import Section from "../Section";
import Container from "../Container";
import gifImage from "/images/vin-searching.gif";

const ProjectWrapper = styled.div`
  display: flex;
  color: #121212;
  margin: 0 0 15rem 0;

  @media screen and (max-width: 768px) {
    display: block;
  }
`;

const ScreenShotWrapper = styled.div`
  flex: 5;
  position: relative;

  img {
    width: 100%;
    height: auto;
    display: block;
    opacity: 0; /* Initial opacity */
    transition: opacity 0.6s ease; /* Smooth transition */
  }
`;

const SubHeading2 = styled.h2`
  text-align: center;
  // color: #121212;
  font-size: 0.8rem;
  margin-bottom: 3rem;
`;

const Heading3 = styled.h3`
  @media (min-width: 769px) and (max-width: 1200px) {
    font-size: 1.1rem;
    margin-bottom: 1rem;
  }
`;

const OtherUrls = styled.a`
  color: #33333366;
  text-decoration: underline;
  display: block;
  padding: 1rem 0 1rem 0;
`;

const ProjectDecriptionWrapper = styled.div`
  margin-top: 1rem;
  padding: 0 2rem;
  flex: 5;
`;
const ToolsWapper = styled.div`
  margin: 1rem 0;

  h3 {
    margin-bottom: 1rem;
  }
`;

const UnoderedList = styled.ul`
  margin-left: 2em;
`;

const Button = styled.button`
  margin: 1rem 0.5rem;
  background: transparent;
  border: 0.1rem solid #121212;
  height: 3rem;
  width: 200px;
  max-width: 100%;
  color: #121212;
  text-transform: uppercase;
`;

const MyProjects = () => {
  useEffect(() => {
    const options = {
      root: null, // viewport
      threshold: 0.8, // 10% of the element must be visible
    };

    const handleIntersection = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = 1; // Change opacity when entering viewport
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, options);

    // Observe each img element
    document.querySelectorAll(".observe-img").forEach((img) => {
      observer.observe(img);
    });

    return () => observer.disconnect(); // Cleanup observer on component unmount
  }, []); // Empty dependency array to run effect once

  return (
    <>
      <Section
        id="projects"
        style={{ backgroundColor: "#ffffff", color: "#121212" }}
        title="Latest Projects"
      >
        <SubHeading2>(No Pre-built code)</SubHeading2>
        <Container>
          {projectsList.map((item) => (
            <ProjectWrapper
              key={item.id}
              style={item.id % 2 ? { flexDirection: "row-reverse" } : {}}
            >
              <ScreenShotWrapper>
                <img
                  className="observe-img"
                  src={item.animation ? gifImage : item.image}
                  alt={item.company}
                />
                {item.moreImages &&
                  item.moreImages.map((i) => (
                    <img
                      key={i.url}
                      src={i.url}
                      style={{
                        position: "absolute",
                        width: "200px",
                        top: i.top,
                        left: i.left,
                        opacity: 0, // Initial opacity
                      }}
                      className="observe-img"
                    />
                  ))}
              </ScreenShotWrapper>
              <ProjectDecriptionWrapper>
                <Heading3>{item.company}</Heading3>
                <p>{item.Description}</p>
                <OtherUrls
                  href={
                    item.otherUrl && item.otherUrl.length > 0
                      ? item.otherUrl[0].link
                      : "#"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.otherUrl && item.otherUrl.length > 0
                    ? item.otherUrl[0].name
                    : ""}
                </OtherUrls>

                <ToolsWapper>
                  <Heading3>Technology Stack:</Heading3>
                  <span>
                    <UnoderedList>
                      {item.Tools.map((toolItem) => (
                        <li key={toolItem}>{toolItem}</li>
                      ))}
                    </UnoderedList>
                  </span>
                </ToolsWapper>

                <a
                  href={item.url}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                >
                  <Button>View Project</Button>
                </a>
              </ProjectDecriptionWrapper>
              {/* <HR /> */}
            </ProjectWrapper>
          ))}
        </Container>
      </Section>
    </>
  );
};

export default MyProjects;

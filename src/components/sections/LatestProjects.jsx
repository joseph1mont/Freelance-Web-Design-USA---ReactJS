import { styled } from "styled-components";
import projectsList from "../data/latestProjects.json";
import Section from "../Section";
import Container from "../Container";
import gifImage from "/images/vin-searching.gif";

const homeProjects = projectsList.filter((p) => p.showOnHome === true);

const CenteredContainer = styled(Container)`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const ProjectWrapper = styled.div`
  display: flex;
  color: #121212;
  margin: auto;
  margin-bottom: 15rem;
  max-width: 900px;

  @media screen and (max-width: 768px) {
    display: block;
  }
`;

const Heading3 = styled.h3`
  @media (min-width: 769px) and (max-width: 1200px) {
    font-size: 1.1rem;
    margin-bottom: 1rem;
  }
`;

const OtherUrls = styled.a`
  display: block;
  padding: 1rem 0;
`;

const ScreenShotWrapper = styled.div`
  flex: 5;
  position: relative;

  img {
    width: 100%;
    height: auto;
    display: block;
  }

  .overlay-img {
    position: absolute;
    width: 100px;
  }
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

const UnorderedList = styled.ul`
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

const renderProjects = (projects) =>
  projects.map((item) => (
    <ProjectWrapper
      key={item.id}
      style={item.id % 2 ? { flexDirection: "row-reverse" } : {}}
    >
      <ScreenShotWrapper>
        <img
          src={item.animation ? gifImage : item.image}
          alt={item.company}
          loading="lazy"
        />

        {item.moreImages?.map((i) => (
          <img
            key={i.url}
            src={i.url}
            className="overlay-img"
            alt=""
            loading="lazy"
            style={{ top: i.top, left: i.left }}
          />
        ))}
      </ScreenShotWrapper>

      <ProjectDecriptionWrapper>
        <Heading3>{item.company}</Heading3>

        <p>{item.description}</p>

        {item.otherUrl?.length > 0 && (
          <OtherUrls
            href={item.otherUrl[0].link}
            target="_blank"
            rel="noopener noreferrer"
          >
            {item.otherUrl[0].name}
          </OtherUrls>
        )}

        <ToolsWapper>
          <Heading3>Technology Stack:</Heading3>

          <UnorderedList>
            {item.tools?.map((toolItem) => (
              <li key={toolItem}>{toolItem}</li>
            ))}
          </UnorderedList>
        </ToolsWapper>

        <a
          href={item.url}
          target="_blank"
          rel={
            item.followLink
              ? "noopener noreferrer"
              : "nofollow noopener noreferrer"
          }
        >
          <Button>View Project</Button>
        </a>
      </ProjectDecriptionWrapper>
    </ProjectWrapper>
  ));

const LatestProjects = () => {
  return (
    <Section
      id="projects"
      style={{ backgroundColor: "#ffffff", color: "#121212" }}
      title="Latest Projects"
    >
      <CenteredContainer>{renderProjects(homeProjects)}</CenteredContainer>
    </Section>
  );
};

export default LatestProjects;

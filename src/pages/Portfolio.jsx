import { useState } from "react";
import { styled } from "styled-components";
import { AnimatePresence, motion } from "framer-motion";
import projectsList from "../components/data/latestProjects.json";
import Section from "../components/Section";
import Container from "../components/Container";
import BackHome from "../components/BackHome";
import gifImage from "/images/vin-searching.gif";

const activeProjects = projectsList.filter((p) => p.status !== "archived");
const archivedProjects = projectsList.filter((p) => p.status === "archived");

const TabsWrapper = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
`;

const TabButton = styled.button`
  padding: 0.5rem 1.5rem;
  font-weight: bold;
  border: 2px solid #121212;
  background: ${(props) => (props.active ? "#121212" : "transparent")};
  color: ${(props) => (props.active ? "#fff" : "#121212")};
  cursor: pointer;
`;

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

const Span = styled.span`
  color: red;
`;

const OtherUrls = styled.a`
  color: #121212;
  text-decoration: underline;
  display: block;
  padding: 1rem 0;
`;

const ScreenShotWrapper = styled.div`
  flex: 5;
  position: relative;

  img {
    width: 100%;
    height: auto;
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
        <h3>{item.company}</h3>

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
          <h3>Technology Stack:</h3>

          <UnorderedList>
            {item.tools?.map((toolItem) => (
              <li key={toolItem}>{toolItem}</li>
            ))}
          </UnorderedList>
        </ToolsWapper>

        {item.status === "active" ? (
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
        ) : (
          <Span>Demo/code available upon request.</Span>
        )}
      </ProjectDecriptionWrapper>
    </ProjectWrapper>
  ));

const Portfolio = () => {
  const [tab, setTab] = useState("active");
  const isActive = tab === "active";

  return (
    <Section title="Portfolio">
      <TabsWrapper>
        <TabButton active={isActive} onClick={() => setTab("active")}>
          Active Projects
        </TabButton>

        <TabButton active={!isActive} onClick={() => setTab("archived")}>
          Archived Projects
        </TabButton>
      </TabsWrapper>
      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ x: tab === "active" ? -100 : 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: tab === "active" ? 100 : -100, opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <CenteredContainer>
            <BackHome />
            {renderProjects(
              tab === "active" ? activeProjects : archivedProjects,
            )}
          </CenteredContainer>
        </motion.div>
      </AnimatePresence>
    </Section>
  );
};

export default Portfolio;

import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import NavBar from "./components/layout/NavBar";
import Container from "./components/Container";
import styled from "styled-components";

import Home from "./pages/Home";
import Skills from "./pages/Skills";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Portfolio from "./pages/Portfolio";
import PageNotFound from "./pages/PageNotFound";

const WordPressDeveloper = lazy(() => import("./pages/WordPressDeveloper"));
const WebsiteDesigner = lazy(() => import("./pages/WebsiteDesigner"));
const FixWebsite = lazy(() => import("./pages/FixWebsite"));
const SeoHelp = lazy(() => import("./pages/SeoHelp"));
const JacksonvilleWebDeveloper = lazy(
  () => import("./pages/JacksonvilleDeveloper"),
);

import GlobalStyle from "./GlobalStyle";

const FooterContainer = styled.footer`
  background: #333;
  color: #fff;
  padding: 40px 20px;
  text-align: center;
  line-height: 1.6;

  a {
    color: #fff;
    margin: 0 10px;
    text-decoration: underline;
  }
`;

function App() {
  const year = new Date().getFullYear();

  return (
    <>
      <GlobalStyle />
      <Router>
        <div className="App">
          <header>
            <Container>
              <NavBar />
            </Container>
          </header>
          <main>
            <Suspense fallback={<div>Loading...</div>}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/skills" element={<Skills />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/about" element={<About />} />

                {/* SEO Service Pages */}
                <Route
                  path="/wordpress-developer"
                  element={<WordPressDeveloper />}
                />
                <Route path="/website-designer" element={<WebsiteDesigner />} />
                <Route path="/fix-website" element={<FixWebsite />} />
                <Route path="/seo-help" element={<SeoHelp />} />
                <Route
                  path="/jacksonville-web-developer"
                  element={<JacksonvilleWebDeveloper />}
                />
                <Route path="/portfolio" element={<Portfolio />} />

                <Route path="*" element={<PageNotFound />} />
              </Routes>
            </Suspense>
          </main>

          <FooterContainer>
            <Container>
              <p>
                © {year} Freelance Web Design USA – Professional freelance web
                developer specializing in website design, WordPress development,
                React applications, and SEO-optimized websites for businesses.
              </p>
            </Container>
          </FooterContainer>
        </div>
      </Router>
    </>
  );
}

export default App;

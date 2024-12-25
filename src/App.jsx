// import { Normalize } from "styled-normalize";
// import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import NavBar from "./components/sections/NavBar";
import Container from "./components/Container";
import styled from "styled-components";

// Pages
import Introduction from "./pages/Introduction";
import Skills from "./pages/Skills";
import Contact from "./pages/Contact";
import About from "./pages/About";
import PageNotFound from "./pages/PageNotFound";

// import Clients from "./pages/Clients";
// import ClientsCa from "./components/sections/ClientsCa";

// import Blogs from "./pages/Blogs";

const FooterContainer = styled.footer`
  background-color: #333;
  color: #fff;
  padding: 20px;
  text-align: center;
`;

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <Container>
            <NavBar />
          </Container>
        </header>
        <Routes>
          <Route path="/" element={<Introduction />} />
          <Route path="skills" element={<Skills />} />
          <Route path="contact" element={<Contact />} />
          <Route path="about" element={<About />} />
          {/* Begin - To use later */}
          {/* Redirect Route: /admin to the homepage, used for redirect if the user loggedin, or display page only for users or redirect or <PageNotFound />*/}
          {/* <Route path="admin" element={<Navigate to="/" />} />
          <Route path="blogs/:category/:id" element={<Blogs />} />
          <Route path="clients" element={<Clients />}>
            <Route path="ca" element={<ClientsCa />} />
          </Route> */}
          {/* End - To use later */}
          <Route path="*" element={<PageNotFound />} />
        </Routes>

        <FooterContainer>
          <p>&copy; 2024 Freelance Web Design USA. All rights reserved.</p>
        </FooterContainer>
      </div>
    </Router>
  );
}

// WordPress Developer

// This is a unique role, we are looking for an individual who would consider themselves an

// expert in all things Wordpress, Our primary CMS is Wordpress, hosted via WPVIP as a

// multisite instance. We develop using Gutenberg blocks and are constantly launching new

// brands using the framework. We would like to add a team member to help us focus on brand

// launches and optimizations of existing brands.

// Accountabilities

// WordPress theme development for branch launches
// Using Gutenberg Blocks for the development of new brands and existing optimizations
// Ensuring code quality and best practices
// Optimization of existing brands

// Qualifications

// Expert knowledge of modern WordPress
// Experience working with ACF
// Experience in the cloud, we use both AWS and GCP
// Experience with Git
// Experience with React
// Experience working remotely
// Able to work EST Timezone

export default App;

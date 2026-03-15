// src/components/BackHome.jsx
import { Link } from "react-router-dom";
import { styled } from "styled-components";

const BackLink = styled(Link)`
  display: inline-block;
  margin-bottom: 2rem;
  color: #fffffff;
  font-weight: 500;
  text-decoration: underline;

  &:hover {
    color: #1d3d73;
  }
`;

const BackHome = () => <BackLink to="/">← Back to Home</BackLink>;

export default BackHome;

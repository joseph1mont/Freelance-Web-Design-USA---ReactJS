/* eslint-disable react/prop-types */
import { styled } from "styled-components";

const Title = styled.h2`
  text-align: center;
`;

const WhiteSpace = styled.section`
  padding: 20vh 0;
`;

const Section = ({ title, children, ...props }) => {
  return (
    <WhiteSpace {...props}>
      <Title>{title}</Title>
      {children}
    </WhiteSpace>
  );
};

export default Section;

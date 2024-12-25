import Typewriter from "typewriter-effect";

// import { styled } from "styled-components";

const TypewriterMessage = () => {
  return (
    <>
      <Typewriter
        options={{
          strings: [
            "Custom Wordpress Websites",
            "Custom Wordpress Plugins",
            "Reactjs, React Native",
            "ASP.NET, Sitefinity",
          ],
          autoStart: true,
          loop: true,
          delay: 10,
        }}
      />
    </>
  );
};

export default TypewriterMessage;

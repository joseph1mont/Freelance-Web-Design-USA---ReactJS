import { styled } from "styled-components";
import {
  FaApple,
  FaAndroid,
  FaReact,
  FaWordpress,
  FaExpo,
} from "react-icons/fa";

const ScreenshotsSection = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  padding: 2rem 0;
  background: #f9f9f9;
  width: 100%;

  h2 {
    font-size: 1.5rem;
    margin-bottom: 1rem;
    color: #333;
    text-align: center;
  }

  .images-container {
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    flex-wrap: wrap;
    width: 100%;
    max-width: 100%;
  }

  .backend-image,
  .mobile-image {
    position: relative;
    z-index: 1;
    border-radius: 12px;
    box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
    margin: 10px;
    width: 100%;
    max-width: 400px; /* Reduce the max width for better scaling */
    height: auto; /* Maintain aspect ratio */
  }

  .mobile-image {
    margin-left: -60px; /* Overlaps Firebase image */
    animation: shake-rotate 2s infinite;
    max-width: 100px;
  }

  .app-store-icon,
  .google-play-icon,
  .react-icon,
  .wordpress-icon,
  .expo-icon {
    font-size: 2rem; /* Adjust the icon size */
    color: #333; /* Icon color */
    margin: 10px;
    cursor: pointer;
  }

  @keyframes shake-rotate {
    0% {
      transform: rotate(0deg) translateX(0);
    }
    25% {
      transform: rotate(-5deg) translateX(-5px);
    }
    50% {
      transform: rotate(5deg) translateX(5px);
    }
    75% {
      transform: rotate(-5deg) translateX(-5px);
    }
    100% {
      transform: rotate(0deg) translateX(0);
    }
  }

  @media (max-width: 768px) {
    .images-container {
      flex-direction: column;
      align-items: center;
    }

    .mobile-image {
      margin-left: 0;
      margin-top: -40px;
      max-width: 40%; /* Reduce the width of mobile screenshot */
    }

    .backend-image {
      max-width: 80%; /* Reduce the width of Firebase screenshot */
    }
  }

  @media (max-width: 480px) {
    h2 {
      font-size: 1.2rem;
    }

    .mobile-image {
      max-width: 60%; /* Further adjustment on mobile */
    }

    .backend-image {
      max-width: 90%; /* Prevent Firebase screenshot from overflowing */
    }

    /* Adjust icon sizes on very small screens */
    .app-store-icon,
    .google-play-icon,
    .react-icon {
      font-size: 1.5rem;
    }
  }
`;

const Screenshots = () => (
  <ScreenshotsSection>
    <h2>Loyalty App: Wordpress, MySql and React Native</h2>
    <div className="images-container">
      <img
        className="backend-image"
        src="/images/loyaltyBackend.jpg"
        alt="Loyalty App Screenshot"
      />
      <img
        className="mobile-image"
        src="/images/loyaltyApp.jpg"
        alt="WordPress Backend Screenshot"
      />
    </div>
    <div className="icons">
      <a href="https://reactjs.org/" target="_blank" rel="noopener noreferrer">
        <FaReact className="react-icon" title="React" />
      </a>
      <FaExpo className="expo-icon" title="Expo" />
      <a
        href="https://www.apple.com/app-store/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaApple
          className="app-store-icon"
          title="Available on the App Store"
        />
      </a>

      <a
        href="https://play.google.com/store"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaAndroid
          className="google-play-icon"
          title="Available on Google Play"
        />
        <FaWordpress
          className="wordpress-icon"
          title="Wordpress Admin Screenshot"
        />
      </a>
    </div>

    <h2>Family Kick Off App: NoSQL (Firebase) and React Native</h2>
    <div className="images-container">
      <img
        className="backend-image"
        src="/images/firebase-screenshot.jpg"
        alt="Firebase Screenshot"
      />
      <img
        className="mobile-image"
        src="/images/mobile-app-screenshot.png"
        alt="Mobile App Screenshot"
      />

      {/* Icons for React, Android, and iOS */}
      <div className="icons">
        <a
          href="https://reactjs.org/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaReact className="react-icon" title="React" />
        </a>{" "}
        <FaExpo className="expo-icon" title="Expo" />
        <a
          href="https://www.apple.com/app-store/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaApple
            className="app-store-icon"
            title="Available on the App Store"
          />
        </a>
        <a
          href="https://play.google.com/store"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaAndroid
            className="google-play-icon"
            title="Available on Google Play"
          />
        </a>
      </div>
    </div>
  </ScreenshotsSection>
);

export default Screenshots;

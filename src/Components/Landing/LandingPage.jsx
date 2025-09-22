import React from "react";
import {
  LandingContainer,
  Header,
  Welcomesection,
  SearchBar,
} from "./LandingPageStyle";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
  const nav = useNavigate();

  return (
    <LandingContainer>
      <Header>
        <h1>NDG-Movie</h1>
        <button onClick={() => nav("/SignUp")}>Get Started</button>
      </Header>
      <Welcomesection>
        <h1>Unlimited Movies, One Click Away</h1>
        <h3>
          Discover the latest blockbusters, timeless classics, and trending
          hits. Watch anywhere, anytime, on NDG-Movie.
        </h3>

        <SearchBar>
          <input type="text" placeholder="Search for movies or shows..." />
          <button>Search</button>
        </SearchBar>
      </Welcomesection>
    </LandingContainer>
  );
};

export default LandingPage;

import styled from "styled-components";
import BG from "../../assets/BG.jpg";

export const LandingContainer = styled.div`
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: url(${BG}) no-repeat center center/cover;
  color: white;
  gap: 3rem;
  position: relative;

  &::before {
    content: "";
    position: absolute;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.6);
    top: 0;
    left: 0;
    z-index: 0;
  }
`;

export const Header = styled.div`
  width: 90%;
  height: 15vh;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: white;
  z-index: 1;

  h1 {
    font-size: 2rem;
    font-weight: bold;
    letter-spacing: 0.2rem;
  }

  button {
    font-size: 1rem;
    padding: 0.7rem 1.2rem;
    border: none;
    outline: none;
    background-color: #e50914;
    color: white;
    cursor: pointer;
    border-radius: 0.3rem;
    transition: 0.3s ease;
  }

  & button:hover {
    background-color: #f40612;
    transform: scale(1.05);
  }
`;

export const Welcomesection = styled.div`
  width: 80%;
  height: 70vh;
  display: flex;
  gap: 2rem;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  z-index: 1;

  h1 {
    font-size: 3rem;
    font-weight: bold;
  }

  h3 {
    font-size: 1.2rem;
    max-width: 700px;
    line-height: 1.5rem;
    color: #ddd;
  }
`;

export const SearchBar = styled.div`
  display: flex;
  margin-top: 1rem;
  width: 60%;
  max-width: 500px;
  background: white;
  border-radius: 5px;
  overflow: hidden;

  input {
    width: 100%;
    padding: 0.8rem;
    border: none;
    outline: none;
    font-size: 1rem;
  }

  button {
    padding: 0.8rem 1.2rem;
    border: none;
    background-color: #e50914;
    color: white;
    cursor: pointer;
    font-weight: bold;
    transition: 0.3s ease;
  }

  button:hover {
    background-color: #f40612;
  }
`;

import styled from "styled-components";
import BG from "../../assets/BG.jpg";

export const SignUp_Container = styled.div`
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: url(${BG});
  background-size: cover;
  background-position: center;

  .Form {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    width: 100%;
    height: 80vh;
    background-color: rgba(255, 255, 255, 0.3);
    border-radius: 1rem;

    & h1 {
      margin-bottom: 1rem;
    }
  }

  input {
    width: 18rem;
    height: 2.3rem;
    padding: 5rem;
  }
  Button {
    padding: 1.2rem;
    font-size: 1rem;
    outline: none;
  }
`;

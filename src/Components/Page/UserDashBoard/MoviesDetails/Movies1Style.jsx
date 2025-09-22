import styled from "styled-components";
import BG from "../../../../assets/BG.jpg";

export const Movies1Wrapper = styled.div`
  width: 100%;
  height: 100vh;
  background: url(${BG});
  background-size: cover;
  background-position: center;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;
`;

export const Image_holder = styled.div`
  width: 70%;
  height: 80vh;
  display: flex;
  gap: 2rem;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.8);
  border-radius: 16px;
  box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.3);
  padding: 2rem;

  .image-holder {
    width: 45%;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  img {
    width: 100%;
    height: 75vh;
    border-radius: 12px;
    object-fit: cover;
    box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.4);
  }

  .text-details {
    width: 50%;
    height: auto;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 1rem;
    padding: 1.5rem;
    border-radius: 12px;
    background: linear-gradient(145deg, #ffffff, #f0f0f0);
    box-shadow: inset 0px 2px 6px rgba(0, 0, 0, 0.1);

    h1 {
      font-size: 2rem;
      font-weight: bold;
      color: #333;
    }

    p {
      font-size: 1.1rem;
      color: #555;
    }
  }
`;

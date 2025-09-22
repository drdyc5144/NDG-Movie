import styled from "styled-components";

export const Movies_Container = styled.div`
  padding: 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const Movie_Holder = styled.div`
  background-color: #001529;
  border-radius: 1rem;
  padding: 1rem;
  text-align: center;
  color: #fff;
  width: 220px;
  transition: transform 0.3s ease;

  img {
    width: 100%;
    height: 250px;
    object-fit: cover;
    border-radius: 0.8rem;
    margin-bottom: 0.8rem;
  }

  h3 {
    font-size: 1rem;
    font-weight: bold;
    margin-bottom: 0.4rem;
  }

  p {
    font-size: 0.9rem;
    margin: 0.2rem;
    opacity: 0.8;
  }

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0px 8px 20px rgba(0, 0, 0, 0.3);
  }
`;

export const Movies_Middle = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
  padding: 1rem;
`;

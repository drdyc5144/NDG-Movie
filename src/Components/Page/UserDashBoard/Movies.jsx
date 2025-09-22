import React from "react";
import { Carousel } from "antd";
import { Link } from "react-router-dom";
import { Movies_Container, Movie_Holder, Movies_Middle } from "./MoviesStyle";
import { TopTrending, TopRating, popular } from "../../movie_data_full";

const Movies = () => {
  return (
    <>
      <h2>Top Trending</h2>
      <Carousel
        dots={true}
        slidesToShow={4}
        slidesToScroll={1}
        infinite={false}
      >
        {TopTrending.map((item) => (
          <Movies_Container key={item?.id}>
            <Link to={`/movies/${item?.id}`}>
              <Movie_Holder>
                <img src={item?.image} alt={item?.title} />
                <h3>{item?.title}</h3>
                <p>
                  {item?.genre} | {item?.year}
                </p>
                <p>Rating: {item?.rating}</p>
              </Movie_Holder>
            </Link>
          </Movies_Container>
        ))}
      </Carousel>

      <h2>Top Rating</h2>
      <Movies_Middle>
        {TopRating.map((item) => (
          <Movie_Holder key={item?.id}>
            <img src={item?.image} alt={item?.title} />
            <h3>{item?.title}</h3>
            <p>
              {item?.genre} | {item?.year}
            </p>
            <p>Rating: {item?.rating}</p>
          </Movie_Holder>
        ))}
      </Movies_Middle>

      <h2>Popular</h2>
      <Movies_Middle>
        {popular.map((item) => (
          <Movie_Holder className="Movie_Holders" key={item?.id}>
            <img src={item?.image} alt={item?.title} />
            <h3>{item?.title}</h3>
            <p>
              {item?.genre} | {item?.year}
            </p>
            <p>Rating: {item?.rating}</p>
          </Movie_Holder>
        ))}
      </Movies_Middle>
    </>
  );
};

export default Movies;

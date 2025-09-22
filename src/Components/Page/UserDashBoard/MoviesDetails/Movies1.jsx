import React from "react";
import { Movies1Wrapper, Image_holder } from "./Movies1Style";

const Movies1 = () => {
  return (
    <Movies1Wrapper>
      <Image_holder>
        <div className="image-holder">
          <img
            src="https://image.tmdb.org/t/p/w300//yvirUYrva23IudARHn3mMGVxWqM.jpg"
            alt=""
          />
        </div>
        <div className="text-details">
          <h1>Title: War of the Worlds</h1>
          <p>Year: 2025,</p>
          <p>Rating: 4.6,</p>
          <p>Genre: "Action"</p>
        </div>
      </Image_holder>
    </Movies1Wrapper>
  );
};

export default Movies1;

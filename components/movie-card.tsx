import React from "react";
import Image from "next/image";

function MovieCard() {
  return (
    <div className="p-2 bg-card rounded-xl">
      <Image
        src="/picture.jpg"
        alt="Movie Poster"
        width={266}
        height={400}
        className="rounded-xl object-cover w-full h-auto"
      />
      <div className="my-4 flex flex-col gap-2">
        <h2 className="body-lg">Movie 1</h2>
        <p className="body-sm">2017</p>
      </div>
    </div>
  );
}

export default MovieCard;

import React from "react";
import Button from "@/common/button";

function MovieListEmpty() {
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="flex flex-col items-center gap-10">
        <h2 className="heading2">Your movie list is empty</h2>
        <Button className="w-fit">Add a new movie</Button>
      </div>
    </div>
  );
}

export default MovieListEmpty;

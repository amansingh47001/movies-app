import React from "react";
import Button from "@/common/button";
import MovieCard from "@/components/movie-card";

function page() {
  return (
    <main className="container mx-auto z-10">
      <header className="flex justify-between items-center my-28">
        <h1 className="heading2">My movies</h1>
        <button className="body-base">Logout</button>
      </header>
      <div className="grid grid-cols-4 gap-10 mb-28">
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
      </div>
      <div className="flex justify-center gap-4 mb-60">
        <Button className="bg-transparent">Prev</Button>
        <Button>1</Button>
        <Button className="!bg-card">2</Button>
        <Button className="bg-transparent">Next</Button>
      </div>
    </main>
  );
}

export default page;

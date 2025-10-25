// src/components/MovieList.jsx
import React, { useContext } from "react";
import { MovieContext } from "../context/MovieProvider";
import MovieCard from "./MovieCard.jsx";

const MovieList = () => {
  const { movies } = useContext(MovieContext);

  return (
    <div style={listContainerStyle}>
      <h2>Tüm Filmler</h2>
      <div style={gridStyle}>
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

const listContainerStyle = {
  flex: 1,
  padding: "20px",
  backgroundColor: "#f9f9f9",
  borderRadius: "8px",
  margin: "10px",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
  gap: "20px",
  justifyItems: "center",
};

export default MovieList;

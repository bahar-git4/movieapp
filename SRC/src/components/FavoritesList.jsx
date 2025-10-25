// src/components/FavoritesList.jsx
import React, { useContext } from "react";
import MovieCard from "./MovieCard.jsx";
import { MovieContext } from "../context/MovieProvider";

const FavoritesList = () => {
  const { favorites } = useContext(MovieContext);

  return (
    <div style={listContainerStyle}>
      <h2>Favori Filmler</h2>
      <div style={gridStyle}>
        {favorites.length > 0 ? (
          favorites.map((movie) => <MovieCard key={movie.id} movie={movie} />)
        ) : (
          <p style={{ textAlign: "center", fontSize: "1.1em", color: "#555" }}>
            Henüz favori filminiz yok. Birkaç film ekleyin!
          </p>
        )}
      </div>
    </div>
  );
};

const listContainerStyle = {
  flex: 1,
  padding: "20px",
  backgroundColor: "#f0f0f0",
  borderRadius: "8px",
  margin: "10px",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
  gap: "20px",
  justifyItems: "center",
};

export default FavoritesList;

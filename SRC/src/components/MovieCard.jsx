// src/components/MovieCard.jsx
import React, { useContext, useState } from "react";
import { MovieContext } from "../context/MovieProvider";

const MovieCard = ({ movie }) => {
  const { addFavorite, removeFavorite, favorites } = useContext(MovieContext);
  const [hover, setHover] = useState(false);

  const isFavorite = favorites.some((fav) => fav.id === movie.id);

  const handleToggleFavorite = () => {
    if (isFavorite) {
      removeFavorite(movie.id);
    } else {
      addFavorite(movie);
    }
  };

  return (
    <div
      style={{ ...cardStyle, ...(hover ? cardHover : {}) }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <img
  src={movie.image}
  alt={movie.title}
  style={imageStyle}
/>

      <div style={contentStyle}>
        <h3 style={titleStyle}>{movie.title}</h3>
        <span style={badgeStyle}>{movie.genre}</span>
        <p><strong>🎬 Yönetmen:</strong> {movie.director}</p>
        <p><strong>📅 Yıl:</strong> {movie.year}</p>
        <button
          onClick={handleToggleFavorite}
          style={isFavorite ? favoriteButtonStyle : defaultButtonStyle}
        >
          {isFavorite ? "Favorilerden Çıkar" : "Favorilere Ekle"}
        </button>
      </div>
    </div>
  );
};

const cardStyle = {
  borderRadius: "15px",
  overflow: "hidden",
  margin: "10px",
  width: "300px",
  boxShadow: "0 6px 12px rgba(0,0,0,0.1)",
  backgroundColor: "#fff",
  display: "flex",
  flexDirection: "column",
  transition: "transform 0.2s ease, box-shadow 0.2s ease",
};

const cardHover = {
  transform: "translateY(-8px) scale(1.02)",
  boxShadow: "0 16px 32px rgba(0,0,0,0.2)",
};

const imageStyle = {
  width: "100%",
  height: "180px",
  objectFit: "cover",
};

const contentStyle = {
  padding: "15px",
};

const titleStyle = {
  margin: "0 0 10px",
  fontSize: "1.3rem",
  color: "#2c3e50",
};


const badgeStyle = {
  display: "inline-block",
  backgroundColor: "#e1f5fe",
  color: "#0277bd",
  padding: "4px 10px",
  borderRadius: "12px",
  fontSize: "0.8rem",
  fontWeight: "bold",
  marginBottom: "10px",
};

const defaultButtonStyle = {
  background: "linear-gradient(45deg, #4CAF50, #81C784)",
  color: "white",
  padding: "10px 15px",
  border: "none",
  borderRadius: "25px",
  cursor: "pointer",
  marginTop: "15px",
  fontSize: "15px",
  fontWeight: "bold",
  transition: "all 0.3s ease",
};

const favoriteButtonStyle = {
  ...defaultButtonStyle,
  background: "linear-gradient(45deg, #f44336, #e57373)",
};

export default MovieCard;

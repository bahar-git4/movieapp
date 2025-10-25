// src/context/MovieProvider.jsx
import React, { createContext, useState, useCallback, useMemo } from "react";

import posterInception     from "../posters/Inception.jpg";
import posterMatrix        from "../posters/Matrix.jpg";
import posterInterstellar  from "../posters/Interstellar.jpg";
import posterDarkKnight    from "../posters/dark.jpg";
import posterPulpFiction   from "../posters/pulp.jpg";
import posterForrestGump   from "../posters/forest.jpg";
import posterParasite      from "../posters/parasite.jpg";
import posterSpiritedAway  from "../posters/spiri.jpg";

export const MovieContext = createContext(null);

export const MovieProvider = ({ children }) => {
  const [movies] = useState([
    {
      id: 1,
      title: "Inception",
      director: "Christopher Nolan",
      year: 2010,
      genre: "Sci-Fi",
      image: posterInception,
    },
    {
      id: 2,
      title: "The Matrix",
      director: "Lana Wachowski",
      year: 1999,
      genre: "Sci-Fi",
      image: posterMatrix,
    },
    {
      id: 3,
      title: "Interstellar",
      director: "Christopher Nolan",
      year: 2014,
      genre: "Sci-Fi",
      image: posterInterstellar,
    },
    {
      id: 4,
      title: "The Dark Knight",
      director: "Christopher Nolan",
      year: 2008,
      genre: "Action",
      image: posterDarkKnight,
    },
    {
      id: 5,
      title: "Pulp Fiction",
      director: "Quentin Tarantino",
      year: 1994,
      genre: "Crime",
      image: posterPulpFiction,
    },
    {
      id: 6,
      title: "Forrest Gump",
      director: "Robert Zemeckis",
      year: 1994,
      genre: "Drama",
      image: posterForrestGump,
    },
    {
      id: 7,
      title: "Parasite",
      director: "Bong Joon-ho",
      year: 2019,
      genre: "Thriller",
      image: posterParasite,
    },
    {
      id: 8,
      title: "Spirited Away",
      director: "Hayao Miyazaki",
      year: 2001,
      genre: "Animation",
      image: posterSpiritedAway,
    },
  ]);

  const [favorites, setFavorites] = useState([]);

  const addFavorite = useCallback((movie) => {
    setFavorites((prev) =>
      prev.some((f) => f.id === movie.id) ? prev : [...prev, movie]
    );
  }, []);

  const removeFavorite = useCallback((movieId) => {
    setFavorites((prev) => prev.filter((m) => m.id !== movieId));
  }, []);

  const value = useMemo(
    () => ({ movies, favorites, addFavorite, removeFavorite }),
    [movies, favorites, addFavorite, removeFavorite]
  );

  return <MovieContext.Provider value={value}>{children}</MovieContext.Provider>;
};

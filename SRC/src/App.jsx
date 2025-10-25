// src/App.jsx
import React from "react";
import { MovieProvider } from "./context/MovieProvider.jsx";
import MovieList from "./components/MovieList.jsx";
import FavoritesList from "./components/FavoritesList.jsx";

export default function App() {
  return (
    <MovieProvider>
      <div style={page}>
        <h1 style={title}>🎬 Film Severler Kulübü 🍿</h1>
        <div style={row}>
          <MovieList />
          <FavoritesList />
        </div>
      </div>
    </MovieProvider>
  );
}

const page = {
  fontFamily: "system-ui, Segoe UI, Tahoma, sans-serif",
  background: "linear-gradient(135deg, #e3f2fd, #fce4ec)",
  minHeight: "100vh",
  padding: 20,
};

const title = {
  textAlign: "center",
  color: "#2c3e50",
  marginBottom: 30,
  fontSize: "2.5rem",
  fontWeight: "bold",
  textShadow: "1px 1px 3px rgba(0,0,0,0.2)",
};

const row = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: 30,
  maxWidth: 1300,
  margin: "0 auto",
};


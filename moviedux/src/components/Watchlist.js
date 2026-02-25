import React from "react";
import "../styles.css";
import MovieCard from "./MovieCard";

export default function Watchlist({ watchlist, movies, toggleWatchlist }) {
  return (
    <div>
      <h1 className="title">My Watchlist</h1>
      <div className="watchlist">
        {watchlist.map((movieId) => {
          const movie = movies.find((m) => m.id === movieId);
          return (
            <MovieCard
              key={movieId}
              movie={movie}
              isWatchlisted={true}
              toggleWatchlist={toggleWatchlist}
            />
          );
        })}
      </div>
    </div>
  );
}

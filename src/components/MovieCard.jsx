import React from 'react';

const MovieCard = ({ movie }) => {
  // OMDb returns 'N/A' if there is no poster
  const posterUrl = movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450/1e293b/FFFFFF?text=No+Image';

  return (
    <div className="movie-card">
      <div className="movie-poster-container">
        <img src={posterUrl} alt={`${movie.Title} poster`} className="movie-poster" />
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{movie.Title}</h3>
        <span className="movie-year">{movie.Year}</span>
      </div>
    </div>
  );
};

export default MovieCard;

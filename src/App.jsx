import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import MovieCard from './components/MovieCard';
import Footer from './components/Footer';

const App = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searched, setSearched] = useState(false);
  
  // Get API key from local storage or default to the user's provided key
  const [apiKey, setApiKey] = useState(localStorage.getItem('omdb_api_key') || 'f09e02d8');
  // Initialize isApiKeySet to true if there's either a saved key OR we fall back to the provided key
  const [isApiKeySet, setIsApiKeySet] = useState(!!localStorage.getItem('omdb_api_key') || true);

  useEffect(() => {
    if (isApiKeySet && !searched) {
      fetchMovies('Batman');
    }
  }, [isApiKeySet]);

  const handleSaveApiKey = (e) => {
    e.preventDefault();
    if (apiKey.trim()) {
      localStorage.setItem('omdb_api_key', apiKey.trim());
      setIsApiKeySet(true);
      setError(null);
    }
  };

  const handleResetApiKey = () => {
    localStorage.removeItem('omdb_api_key');
    setApiKey('');
    setIsApiKeySet(false);
    setMovies([]);
    setSearched(false);
    setError(null);
  };

  const fetchMovies = async (title) => {
    if (!apiKey) {
      setError("Please set your API key first.");
      return;
    }
    
    setLoading(true);
    setError(null);
    setSearched(true);
    
    try {
      const response = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(title)}`);
      const data = await response.json();

      if (data.Response === 'True') {
        setMovies(data.Search);
      } else {
        setMovies([]);
        if (data.Error === "Invalid API key!") {
           handleResetApiKey();
           setError("Invalid API key! Please check your key and try again.");
           return;
        }
        setError(data.Error || 'No movies found.');
      }
    } catch (err) {
      console.error("Error fetching movies:", err);
      setMovies([]);
      setError("Failed to fetch movies. Please check your internet connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="main-content">
        {!isApiKeySet ? (
          <div className="api-key-container">
            <h2>Welcome to Movie Search App!</h2>
            <p>To get started, please enter your free OMDb API key.</p>
            <p className="api-instructions">
              Don't have one? Get a free key at <a href="https://www.omdbapi.com/apikey.aspx" target="_blank" rel="noopener noreferrer">OMDb API</a>.
            </p>
            <form onSubmit={handleSaveApiKey} className="search-container">
              <input
                type="text"
                className="search-input"
                placeholder="Enter your OMDb API Key..."
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                required
              />
              <button type="submit" className="search-button">Save Key</button>
            </form>
            {error && <p className="message error-message">{error}</p>}
          </div>
        ) : (
          <>
            <div className="api-key-header">
              <button onClick={handleResetApiKey} className="reset-key-btn">Change API Key</button>
            </div>
            <SearchBar onSearch={fetchMovies} />

            {loading ? (
              <div className="loader-container">
                <div className="spinner"></div>
              </div>
            ) : error ? (
              <div className="message error-message">
                <p>{error}</p>
              </div>
            ) : movies.length > 0 ? (
              <div className="movie-grid">
                {movies.map((movie) => (
                  <MovieCard key={movie.imdbID} movie={movie} />
                ))}
              </div>
            ) : searched ? (
               <div className="message">
                 <p>No movies found. Please try another search.</p>
               </div>
            ) : null}
          </>
        )}
      </main>
      <Footer />
    </>
  );
};

export default App;

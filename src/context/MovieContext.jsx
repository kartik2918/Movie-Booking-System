import { createContext, useState, useEffect } from 'react';
import { movies as initialMovies } from '../data/mockData';

export const MovieContext = createContext();

export function MovieProvider({ children }) {
  const [movies, setMovies] = useState(() => {
    const savedMovies = localStorage.getItem('cinema_movies');
    if (savedMovies) {
      try {
        return JSON.parse(savedMovies);
      } catch (e) {
        console.error('Failed to parse movies from local storage', e);
      }
    }
    return initialMovies;
  });

  useEffect(() => {
    localStorage.setItem('cinema_movies', JSON.stringify(movies));
  }, [movies]);

  const addMovie = (newMovie) => {
    setMovies(prev => [newMovie, ...prev]);
  };

  const deleteMovie = (id) => {
    setMovies(prev => prev.filter(movie => movie.id !== id));
  };

  return (
    <MovieContext.Provider value={{ movies, addMovie, deleteMovie }}>
      {children}
    </MovieContext.Provider>
  );
}

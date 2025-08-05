import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import './movieDetails.css';

export const MovieDetails = () => {
  const { id } = useParams();
  const key = import.meta.env.VITE_API_KEY;
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function fetchMovieDetails() {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/${id}?api_key=${key}`
        );
        const jsonData = await res.json();
        setMovie(jsonData);
      } catch (error) {
        console.error("Fetch error:", error);
        setMovie(null);
      }
    }

    fetchMovieDetails();
  }, [id, key]);

  useEffect(() => {
    if (movie?.title) {
      document.title = movie.title;
    }
  }, [movie]);

  if (!movie) {
    return <p>Loading...</p>;
  }

  return (
    <section>
      <div className="pic-con">
        <img
        className="poster"
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />
      </div>
      
      <div className="details">
        <h2 className="title">{movie.title}</h2>
        <p className="release-date">Release Date: {movie.release_date}</p>
        <p className="rating">⭐ Rating: {movie.vote_average}</p>
        <div className="genres">
          {movie.genres?.map((g) => (
            <span className="genre" key={g.id}>
              {g.name}
            </span>
          ))}
        </div>
        <p className="runtime">🕒 Runtime: {movie.runtime} min</p>
        <p className="budget">💰 Budget: ${movie.budget?.toLocaleString()}</p>
        <p className="tagline">🎯 Tagline: <em>"{movie.tagline}"</em></p>
        <p className="overview">{movie.overview}</p>
        <a className="imdb-link" href={`https://www.imdb.com/title/${movie.imdb_id}`}> 🎬 View on IMDb</a>
      </div>
    </section>
  );
};



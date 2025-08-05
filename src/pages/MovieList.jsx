import { useEffect } from "react"
import "./movieList.css"
import { useNavigate } from "react-router-dom";
import { Card } from "../components";
import { useFetch } from "../Hookes/useFetch";

export const MovieList = ({ title, apiPath }) => {

  const { data: movies } = useFetch(apiPath)
  useEffect(() => {
    document.title = title;
  });
  const navigator = useNavigate()
  return (
    <>
      <main className="container-home">
        {
          title == "Your Guide to Great Movies" ?
            <div className="banner"><h1>welcome to Movie hub</h1>
              <p>Explore top-rated films, discover trending titles, and stay updated with the latest releases — all in one place.</p>
              <button onClick={() => { navigator("/movies/upcoming") }}>Explore Now</button></div>
            : ""
        }
        <h5 style={{ color: "Red" }}>{title}</h5>

      </main>
      <div className="Movie-list">
        {Array.isArray(movies) && movies.length > 0 ? (
          movies.map((movie) => (
            <Card key={movie.id} movie={movie} />
          ))
        ) : (
          <p>No movies found.</p>
        )}
      </div>
    </>
  )
}


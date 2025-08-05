import { useEffect } from "react"
import "./movieList.css"
import {  useSearchParams } from "react-router-dom";
import { Card } from "../components";
import { useFetch } from "../Hookes/useFetch";
export const Search = ({apiPath}) => {
  const[searchparam] = useSearchParams();
  const queryTerm = searchparam.get("q");
  const {data : movie} = useFetch(apiPath,queryTerm)

  return (
    <main className="container">
    
       <div className="Movie-list">
        {Array.isArray(movie) && movie.length > 0 ? (
          movie.map((movie) => (
            <Card key={movie.id} movie={movie} />
          ))
        ) : (
          <p>No movies found.</p>
        )}
      </div>
    </main>
  )
}



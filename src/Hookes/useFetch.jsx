import { useEffect, useState } from "react"


export const useFetch = (apiPath , queryTerm = "") => {
    const[data , setData] = useState([]);
    const key = import.meta.env.VITE_API_KEY;


     const url = queryTerm
    ? `https://api.themoviedb.org/3/${apiPath}?api_key=${key}&query=${queryTerm}`
    : `https://api.themoviedb.org/3/${apiPath}?api_key=${key}`;

    useEffect(() => {
  async function fetchMovies() {
    try {
      const res = await fetch(url);
      const jsonData = await res.json();


      if (jsonData.results) {
        setData(jsonData.results);
      } else {
        setData([]);
      }
    } catch (error) {
      setData([]);
    }
  }

  fetchMovies();
}, [url]);


    return { data }
}


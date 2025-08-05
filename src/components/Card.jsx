import { Link } from "react-router-dom";
import "./card.css"

export const Card = ({movie}) => {
  const {poster_path , id ,overview , title , vote_average , vote_count} = movie;
  const dummy = "https://picsum.photos/300/450"
  const image = poster_path ? `https://image.tmdb.org/t/p/original${poster_path}` : dummy;
  return (
   <div className="movie-card">
  <img
    src={image}
    alt="Movie Poster"
    className="movie-image"
  />

  <div className="movie-content" onClick={()=>console.log("hii")}>
    <h2 className="movie-title">{title}</h2>
    <p className="movie-description">
     {overview}
    </p>

    <div className="movie-rating">
      <span className="star">★</span> {vote_average}
      <span className="review-count"> • {vote_count} reviews</span>
    </div>

    <Link to={`/movie/${id}`} className="read-more">Read More</Link>
  </div>
</div>

  )
}


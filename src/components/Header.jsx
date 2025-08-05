import { NavLink, useNavigate } from "react-router-dom"
import "./Header.css"
export const Header = () => {
  const navigate = useNavigate();
  

    const handleSearch = (e) => {
    e.preventDefault(); // ✅ Prevents appending to current path
    const queryTerm = e.target.search.value.trim();

    if (queryTerm) {
      navigate(`/search?q=${queryTerm}`); // ✅ Always go to /search
      e.target.reset();
    }
  };
  return (
   <header className="header">
      <div className="container">
        <div className="logo">
          <h1>Movie Hub</h1>
          <ion-icon name="videocam"></ion-icon>
        </div>

        <nav className="nav">
          <ul>
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/movies/top">Top Rated</NavLink></li>
            <li><NavLink to="/movies/popular">Popular</NavLink></li>
            <li><NavLink to="/movies/upcoming">Upcoming</NavLink></li>
          </ul>
        </nav>

        <form className="search-box"  onSubmit={handleSearch} >
          <input type="search" name="search" placeholder="Search movies..."/>
        </form>
      </div>
    </header>
  )
}


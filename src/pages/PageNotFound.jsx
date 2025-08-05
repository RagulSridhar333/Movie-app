import notfound from "../assets/pageerr.png"
import './pagenotFound.css'
import { Link } from "react-router-dom"
export const PageNotFound = () => {
  return (
    <div className="block">
      <img src={notfound} alt="" />
      <p className="btn">
        <Link to="/"> Go  to Home Page</Link>
      </p>
    </div>
  )
}



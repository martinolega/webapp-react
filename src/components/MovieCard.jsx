import ImageNotFound from "../img/ImageNotFound.png";
import {Link} from "react-router-dom";

function MovieCard({ movie }) {
    return (
        <div className="card h-100">
            <img src={movie.image !== null ? `${import.meta.env.VITE_BACKEND_URL}/img/${movie.image}` : ImageNotFound} className="card-img-top" alt={movie.image !== null ? `${movie.title} poster` : "Placeholder"} />
            <div className="card-body">
                <h5 className="card-title">{movie.title}</h5>
                <p className="card-text">
                Director: {movie.director}<br />
                Release year: {movie.release_year}<br />
                Plot: {movie.abstract}<br />
                </p>
                <Link className="btn btn-outline-primary" to={`/movies/${movie.id}`}>Vedi dettagli</Link>
            </div>
        </div>
    )
}

export default MovieCard;
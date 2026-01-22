import axios from "axios";
import MovieCard from "../components/MovieCard";
import {useState, useEffect} from "react";

function Movies() {
    const [movies, setMovies] = useState([]);

    const backendBaseUrl = import.meta.env.VITE_BACKEND_URL;

    useEffect(() => {
        axios
        .get(`${backendBaseUrl}/api/movies`)
        .then((resp) => {
            setMovies(resp.data.results);
        })
        .catch((err) => {
            console.log(err);
        });
    }, []);

    return (
        <>
            <section className="py-5 mt-5 container">
                <h1>Movie list</h1>
                <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xxl-4 g-3">
                    {movies.map((movie) => (
                        <div className="col d-flex" key={movie.id}>
                            <MovieCard movie={movie}/>
                        </div>
                    ))}
                </div>
            </section>
        </>
    )
}

export default Movies;
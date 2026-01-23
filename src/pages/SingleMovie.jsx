import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import ReviewForm from "../components/ReviewForm.jsx";

function SingleMovie() {
    const [movies, setMovies] = useState(null);
    const { id } = useParams();

    function fetchMovie() {
        axios
            .get(`${import.meta.env.VITE_BACKEND_URL}/api/movies/${id}`)
            .then((resp) => {
                setMovies(resp.data)
                //console.log(resp.data);
            })

            .catch((err) => {
                console.log(err);
            });
    }

    useEffect(() => {
        fetchMovie();
    }, [id]);

    // useEffect(() => {
    //     axios
    //         .get(`${import.meta.env.VITE_BACKEND_URL}/api/movies/${id}`)
    //         .then((resp) => {
    //             setMovies(resp.data)
    //             console.log(resp.data);
    //         })

    //         .catch((err) => {
    //             console.log(err);
    //         });
    // }, [id])

    if (!movies) {
        return <p>Loading...</p>
    }

    return (
        <>
            <section>
                <div className="mx-3">
                    <h1>Details about movie {id}</h1>
                    <p>Director: {movies.movie.director}<br />
                    Plot: {movies.movie.abstract}<br />
                    Genre: {movies.movie.genre}<br />
                    Release year: {movies.movie.release_year}</p>
                    <h2>Reviews</h2>
                    {
                    movies.reviews.length === 0 ? 
                    <p>There are no reviews</p> :
                    <div>
                        {movies.reviews.map((review, index) => (
                            <p key={index}>
                            Username: {review.name}<br />
                            Comment: {review.text}<br />
                            vote: {review.vote}<br />
                            </p>
                        ))}
                    </div>
                    }

                    <div className="container my-5 py-5">
                    <ReviewForm movieId={id} createReview={fetchMovie}/>
                    </div>
                </div>
            </section>
        </>
    );
}

export default SingleMovie;
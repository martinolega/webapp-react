import { useState } from "react";
import axios from "axios";

function ReviewForm({ movieId, createReview }) {
  const [name, setName] = useState("");
  const [vote, setVote] = useState(1);
  const [text, setText] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    axios
      .post(`${import.meta.env.VITE_BACKEND_URL}/api/movies/${movieId}`, {
        name,
        vote,
        text,
      })
      .then(() => {
        setName("");
        setVote(1);
        setText("");
        createReview();
      })
      .catch((err) => {
        console.log(err);
      });
  }

  return (
    <div className="review-form">
      <h2>Add a Review</h2>

      <form onSubmit={handleSubmit}>
        <div className="mt-2 d-flex flex-column">
          <label htmlFor="name">
            Your name:
          </label>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            id="name"
            required
          />
        </div>

        <div className="mt-2 d-flex flex-column">
          <label htmlFor="vote">
            Vote:
          </label>
          <select
            value={vote}
            id="vote"
            onChange={(event) => setVote(event.target.value)}
          >
            {[1, 2, 3, 4, 5].map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-2 d-flex flex-column">
          <label htmlFor="comment">
            Comment:
          </label>
          <textarea
            value={text}
            id="comment"
            onChange={(event) => setText(event.target.value)}
            required
          />
        </div>

        <button className="mt-2" type="submit">Submit Review</button>
      </form>
    </div>
  );
}

export default ReviewForm;
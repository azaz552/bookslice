import { useDispatch } from "react-redux";
import { deleteBook, addLike, setRating } from "./booksSlice";

export default function BookCard({ book }) {
  const dispatch = useDispatch();

  return (
    <div data-testid="book-card">
      {book.imageUrl && (
        <img 
          src={book.imageUrl} 
          alt={book.title} 
          style={{ width: "200px", height: "auto", objectFit: "cover" }}
        />
      )}

      <h3 >{book.title}</h3>
      <p>{book.author}</p>

      <div>
        {[1, 2, 3, 4, 5].map(star => (
          <span 
            key={star}
            onClick={() =>
              dispatch(setRating({ id: book.id, rating: star }))
            }
            style={{
              cursor: "pointer",
              fontSize: "20px",
              color: star <= (book.rating || 0) ? "gold" : "gray"
            }}
          >
            ★
          </span>
        ))}
      </div>

      <button data-testid="like-button" onClick={() => dispatch(addLike(book.id))}>
        👍 {book.likes || 0}
      </button>

      <button data-testid="delete-button"
       onClick={() => dispatch(deleteBook(book.id))}>
        Supprimer
      </button>
    </div>
  );
}

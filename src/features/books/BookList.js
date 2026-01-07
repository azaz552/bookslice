import { useSelector } from "react-redux";
import BookCard from "./BookCard";

export default function BookList() {
  const { items, search } = useSelector(state => state.books);

  // FILTRAGE selon search
  const filteredBooks = items.filter(b =>
    b.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="books-list">
      {filteredBooks.length === 0 && <p style={{ color: "white" }}>No books found</p>}
      {filteredBooks.map(book => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}

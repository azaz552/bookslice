import { Provider, useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { store } from "./app/store";
import BookForm from "./features/books/BookForm";
import BookList from "./features/books/BookList";
import { fetchBooks, setSearch } from "./features/books/booksSlice";
import "./App.css";
import { FaBook, FaBookOpen, FaHeart } from "react-icons/fa";

export default function App() {
  return (
    <Provider store={store}>
      <Main />
    </Provider>
  );
}

function Main() {
  const dispatch = useDispatch();
  const search = useSelector(state => state.books.search);

  // ===== fetch books عند load =====
  useEffect(() => {
    dispatch(fetchBooks());
  }, [dispatch]);

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        backgroundImage: `url('/wood-bg2.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "20px",
        boxSizing: "border-box"
      }}
    >
      <h1
        style={{
          color: "white",
          textShadow: "1px 1px 4px black",
          marginBottom: "20px"
        }}
      >
        📚 Gestion des Livres
      </h1>

      {/* ===== SEARCH INPUT ===== */}
      <input
        placeholder="Recherche"
        value={search}
        onChange={e => dispatch(setSearch(e.target.value))}
        style={{
          marginBottom: "20px",
          padding: "8px",
          width: "250px",
          borderRadius: "8px",
          border: "none",
          fontSize: "1rem"
        }}
      />

      {/* ===== FORM + LIST ===== */}
      <BookForm />
      <BookList />
    </div>
  );
}

import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import booksReducer from "./booksSlice";
import BookCard from "./BookCard";

function renderWithStore(book) {
  const store = configureStore({
    reducer: { books: booksReducer },
    preloadedState: {
      books: {
        items: [book],
        status: "idle",
        search: ""
      }
    }
  });

  render(
    <Provider store={store}>
      <BookCard book={book} />
    </Provider>
  );

  return store;
}

describe("BookCard", () => {
  const book = {
    id: 1,
    title: "Test Book",
    author: "Test Author",
    likes: 0,
    rating: 0
  };

  test("renders book title and author", () => {
    renderWithStore(book);

    expect(screen.getByText("Test Book")).toBeInTheDocument();
    expect(screen.getByText("Test Author")).toBeInTheDocument();
  });

  test("increments likes when clicking like button", () => {
    const store = renderWithStore(book);

    fireEvent.click(screen.getByText(/👍/));

    const state = store.getState();
    expect(state.books.items[0].likes).toBe(1);
  });

  test("sets rating when clicking star", () => {
    const store = renderWithStore(book);

    const stars = screen.getAllByText("★");
    fireEvent.click(stars[3]); 

    const state = store.getState();
    expect(state.books.items[0].rating).toBe(4);
  });
});

import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import booksReducer from "./booksSlice";
import BookList from "./BookList";

describe("BookList", () => {
  test("renders filtered books", () => {
    const store = configureStore({
      reducer: { books: booksReducer },
      preloadedState: {
        books: {
          items: [
            { id: 1, title: "React Book", author: "A", likes: 0, rating: 3 },
            { id: 2, title: "Vue Book", author: "B", likes: 0, rating: 2 }
          ],
          search: "react",
          status: "idle"
        }
      }
    });

    render(
      <Provider store={store}>
        <BookList />
      </Provider>
    );

    expect(screen.getByText("React Book")).toBeInTheDocument();
    expect(screen.queryByText("Vue Book")).toBeNull();
  });
});

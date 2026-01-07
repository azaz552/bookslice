import reducer, {
  addBook,
  deleteBook,
  addLike,
  setRating
} from "./booksSlice";

describe("booksSlice", () => {
  const initialState = {
    items: [],
    status: "idle",
    search: ""
  };

  test("should add a book with likes=0 and rating=0", () => {
    const action = addBook({
      id: 1,
      title: "Book 1",
      author: "Author 1"
    });

    const state = reducer(initialState, action);

    expect(state.items.length).toBe(1);
    expect(state.items[0].likes).toBe(0);
    expect(state.items[0].rating).toBe(0);
  });

  test("should delete a book", () => {
    const state = {
      ...initialState,
      items: [{ id: 1, title: "Book", likes: 0, rating: 0 }]
    };

    const newState = reducer(state, deleteBook(1));
    expect(newState.items.length).toBe(0);
  });

  test("should add like to a book", () => {
    const state = {
      ...initialState,
      items: [{ id: 1, title: "Book", likes: 0, rating: 0 }]
    };

    const newState = reducer(state, addLike(1));
    expect(newState.items[0].likes).toBe(1);
  });

  test("should set rating", () => {
    const state = {
      ...initialState,
      items: [{ id: 1, title: "Book", likes: 0, rating: 0 }]
    };

    const newState = reducer(
      state,
      setRating({ id: 1, rating: 4 })
    );

    expect(newState.items[0].rating).toBe(4);
  });
});

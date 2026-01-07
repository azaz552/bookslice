import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchBooksApi } from "./booksApi";

export const fetchBooks = createAsyncThunk(
  "books/fetchBooks",
  async () => {
    return await fetchBooksApi();
  }
);

const booksSlice = createSlice({
  name: "books",
  initialState: {
    items: [],
    status: "idle",
    search: "" 
  },
  reducers: {
    addBook: (state, action) => {
      state.items.push({ ...action.payload, likes: 0, rating: 0 });
    },
    editBook: (state, action) => {
      const index = state.items.findIndex(b => b.id === action.payload.id);
      state.items[index] = action.payload;
    },
    deleteBook: (state, action) => {
      state.items = state.items.filter(b => b.id !== action.payload);
    },
    addLike: (state, action) => {
      const book = state.items.find(b => b.id === action.payload);
      book.likes++;
    },
    setRating: (state, action) => {
      const { id, rating } = action.payload;
      const book = state.items.find(b => b.id === id);
      if (book) book.rating = rating;
    },
    setSearch: (state, action) => {
      state.search = action.payload; 
    }
  },
  extraReducers: builder => {
    builder.addCase(fetchBooks.fulfilled, (state, action) => {
      state.items = action.payload;
      state.status = "success";
    });
  }
});

export const { addBook, editBook, deleteBook, addLike, setRating, setSearch } =
  booksSlice.actions;

export default booksSlice.reducer;

import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import booksReducer from "./booksSlice";
import BookForm from "./BookForm";

function renderWithStore() {
  const store = configureStore({
    reducer: {
      books: booksReducer
    }
  });

  render(
    <Provider store={store}>
      <BookForm />
    </Provider>
  );

  return store;
}

describe("BookForm", () => {
  test("renders form inputs", () => {
    renderWithStore();

    expect(screen.getByPlaceholderText("Titre")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Auteur")).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("URL de l'image")
    ).toBeInTheDocument();
  });

  test("adds a book when form is submitted", () => {
    const store = renderWithStore();

    fireEvent.change(screen.getByPlaceholderText("Titre"), {
      target: { value: "React Testing" }
    });

    fireEvent.change(screen.getByPlaceholderText("Auteur"), {
      target: { value: "Jest Author" }
    });

    fireEvent.change(screen.getByPlaceholderText("URL de l'image"), {
      target: { value: "http://image.jpg" }
    });

    fireEvent.click(screen.getByText("Ajouter"));

    const state = store.getState();

    expect(state.books.items.length).toBe(1);
    expect(state.books.items[0].title).toBe("React Testing");
    expect(state.books.items[0].author).toBe("Jest Author");
    expect(state.books.items[0].imageUrl).toBe("http://image.jpg");
    expect(state.books.items[0].likes).toBe(0);
    expect(state.books.items[0].rating).toBe(0);
  });

  test("resets inputs after submit", () => {
    renderWithStore();

    const titleInput = screen.getByPlaceholderText("Titre");
    const authorInput = screen.getByPlaceholderText("Auteur");
    const imageInput = screen.getByPlaceholderText("URL de l'image");

    fireEvent.change(titleInput, {
      target: { value: "Book" }
    });
    fireEvent.change(authorInput, {
      target: { value: "Author" }
    });
    fireEvent.change(imageInput, {
      target: { value: "img.jpg" }
    });

    fireEvent.click(screen.getByText("Ajouter"));

    expect(titleInput.value).toBe("");
    expect(authorInput.value).toBe("");
    expect(imageInput.value).toBe("");
  });
});























// نشوفو واش حقول الفورم باينة:

// العنوان (Titre)

// الكاتب (Auteur)

// رابط الصورة (URL de l'image)


}


// هادي خدمة صغيرة كتدير:

// نسخة صغيرة من Redux store.

// كتخلي BookForm يقدر يشوف store ويدير actions.

// كتعود store باش نقدر نشوف state بعد ما نديرو submit أو click.

// فكرة: "نسخة مصغرة من اللعبة باش نقدر نجربو الفورم بدون ما نبدلو التطبيق كامل".

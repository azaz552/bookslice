import { fetchBooksApi } from "./booksApi";

global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve([{ id: 1, title: "Book API" }])
  })
);

test("fetchBooksApi returns books", async () => {
  const books = await fetchBooksApi();
  expect(books.length).toBe(1);
  expect(books[0].title).toBe("Book API");
});

import { useState } from "react";
import { useDispatch } from "react-redux";
import { addBook } from "./booksSlice";

export default function BookForm() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const dispatch = useDispatch();
  const[search, setSearch] = useState("");

  const submit = e => {
    e.preventDefault();
    dispatch(addBook({
      id: Date.now(),
      title,
      author,
      imageUrl
    }));
    setTitle("");
    setAuthor("");
    setImageUrl("");
  };

  return (
    <form className="book-form" onSubmit={submit}>
      <input
        placeholder="Titre"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <input 
        placeholder="Auteur"
        value={author} 
        onChange={e => setAuthor(e.target.value)}
      />
      <input
        placeholder="URL de l'image"
        value={imageUrl}
        onChange={e => setImageUrl(e.target.value)}
      />

      <button>Ajouter</button>
    </form>
  );
}












import { useEffect, useState } from "react";
import { FavoritesContext } from "./FavoritesContext";

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favoris");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("favoris", JSON.stringify(favorites));
  }, [favorites]);

  const isFavorite = (id) => favorites.some((post) => post.id === id);

  const toggleFavorite = (post) => {
    setFavorites((previous) =>
      previous.some((favorite) => favorite.id === post.id)
        ? previous.filter((favorite) => favorite.id !== post.id)
        : [...previous, post],
    );
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, isFavorite, toggleFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

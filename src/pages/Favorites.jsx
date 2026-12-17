import PostCard from "../components/PostCard";
import { useFavorites } from "../context/FavoritesContext";

export default function Favorites() {
  const { favorites } = useFavorites();

  return (
    <div>
      {favorites.length > 0 ? (
        favorites.map((favorite) => (
          <PostCard key={favorite.id} {...favorite} />
        ))
      ) : (
        <p>Aucun favori pour le moment</p>
      )}
    </div>
  );
}

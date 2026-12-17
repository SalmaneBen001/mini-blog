import PostCard from "../components/PostCard";
import { useFavorites } from "../context/useFavorites";

export default function Favorites() {
  const { favorites } = useFavorites();

  return (
    <section className="posts-page">
      <header className="page-heading">
        <p className="eyebrow">VOTRE SÉLECTION</p>
        <h1>Mes favoris</h1>
        <p>Retrouvez ici les articles que vous souhaitez relire.</p>
      </header>
      {favorites.length > 0 ? (
        <div className="posts-grid">
          {favorites.map((favorite) => (
            <PostCard key={favorite.id} {...favorite} />
          ))}
        </div>
      ) : (
        <p className="empty-state">Aucun favori pour le moment</p>
      )}
    </section>
  );
}

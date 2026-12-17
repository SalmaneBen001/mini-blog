import { useParams, useNavigate, Link } from "react-router";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { useFavorites } from "../context/FavoritesContext";

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: post, loading, error } = useFetch(`${API_URL}/posts/${id}`);
  const { data: comments } = useFetch(`${API_URL}/posts/${id}/comments`);
  const { isFavorite, toggleFavorite } = useFavorites();

  if (loading) return <Loader />;
  if (error) return <ErrorMessage error={error} />;

  return (
    <article>
      <button onClick={() => navigate(-1)}>← Retour</button>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
      <button onClick={() => toggleFavorite(post)}>
        {isFavorite(Number(id))
          ? "★ Retirer des favoris"
          : "☆ Ajouter aux favoris"}
      </button>
      <Link to={"/auteurs/" + post.userId}>Voir l'auteur</Link>

      <h2>Commentaires ({comments?.length ?? 0})</h2>
      {comments?.map((c) => (
        <div key={c.id} className="commentaire">
          <strong>{c.email}</strong>
          <p>{c.body}</p>
        </div>
      ))}
    </article>
  );
}

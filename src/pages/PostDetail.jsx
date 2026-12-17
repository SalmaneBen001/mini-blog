import { useParams, useNavigate, Link } from "react-router";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { useFavorites } from "../context/useFavorites";

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: post, loading, error } = useFetch(`${API_URL}/posts/${id}`);
  const {
    data: comments,
    loading: commentsLoading,
    error: commentsError,
  } = useFetch(`${API_URL}/posts/${id}/comments`);
  const { isFavorite, toggleFavorite } = useFavorites();

  if (loading) return <Loader />;
  if (error) return <ErrorMessage error={error} />;

  return (
    <article className="post-detail">
      <button onClick={() => navigate(-1)}>← Retour</button>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
      <div className="post-actions">
        <button
          className="favorite-button"
          onClick={() => toggleFavorite(post)}
        >
          {isFavorite(Number(id))
            ? "★ Retirer des favoris"
            : "☆ Ajouter aux favoris"}
        </button>
        <Link className="author-link" to={`/auteurs/${post.userId}`}>
          Voir l’auteur <span aria-hidden="true">→</span>
        </Link>
      </div>

      <section className="comments-section">
        <h2>Commentaires</h2>
        {commentsLoading ? (
          <Loader />
        ) : commentsError ? (
          <ErrorMessage error={commentsError} />
        ) : (
          <>
            <p>{(comments ?? []).length} commentaire(s)</p>
            {(comments ?? []).map((comment) => (
              <div key={comment.id} className="commentaire">
                <strong>{comment.email}</strong>
                <p>{comment.body}</p>
              </div>
            ))}
          </>
        )}
      </section>
    </article>
  );
}

import { Link, useNavigate, useParams } from "react-router";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function UserProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: user, loading, error } = useFetch(`${API_URL}/users/${id}`);
  const {
    data: posts,
    loading: postsLoading,
    error: postsError,
  } = useFetch(`${API_URL}/users/${id}/posts`);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage error={error} />;

  return (
    <article>
      <button onClick={() => navigate(-1)}>← Retour</button>
      <h1>{user.name}</h1>
      <p>
        {user.address.city} - {user.email}
      </p>
      <h2>Articles de cet auteur</h2>
      {postsLoading ? (
        <Loader />
      ) : postsError ? (
        <ErrorMessage error={postsError} />
      ) : (posts ?? []).length > 0 ? (
        <div className="posts-grid">
          {posts.map((post) => (
            <article className="post-card" key={post.id}>
              <Link to={`/articles/${post.id}`}>
                <h3>{post.title}</h3>
              </Link>
              <p>{post.body}</p>
            </article>
          ))}
        </div>
      ) : (
        <p className="empty-state">
          Cet auteur n’a pas encore publié d’article.
        </p>
      )}
    </article>
  );
}

import { Link, useNavigate, useParams } from "react-router";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function UserProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: user, loading, error } = useFetch(`${API_URL}/users/${id}`);
  const { data: posts } = useFetch(`${API_URL}/users/${id}/posts`);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage error={error} />;

  return (
    <article>
      <button onClick={() => navigate(-1)}>← Retour</button>
      <h1>{user.name}</h1>
      <p>
        {user.address.city} - {user.email}
      </p>
      <h2>Articles ({posts?.length ?? 0})</h2>
      {posts?.map((p) => (
        <div key={p.id}>
          <Link to={`/articles/${p.id}`}>
            <strong>{p.title}</strong>
          </Link>
          <p>{p.body}</p>
        </div>
      ))}
    </article>
  );
}

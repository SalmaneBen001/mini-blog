import { Link } from "react-router";
import { API_URL } from "../api";
import ErrorMessage from "../components/ErrorMessage";
import Loader from "../components/Loader";
import useFetch from "../hooks/useFetch";

export default function UsersList() {
  const { data: users, loading, error } = useFetch(API_URL + "/users");

  if (loading) return <Loader />;
  if (error) return <ErrorMessage error={error} />;

  return (
    <div>
      {(users ?? []).length > 0 ? (
        <ul className="users-grid">
          {(users ?? []).map((user) => (
            <li key={user.id}>
              <Link className="user-card" to={`/auteurs/${user.id}`}>
                <span className="user-avatar" aria-hidden="true">
                  {user.name.charAt(0)}
                </span>
                <span>
                  <strong>{user.name}</strong>
                  <span>{user.address.city}</span>
                  <span>{user.email}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p>Aucun auteur pour le moment.</p>
      )}
    </div>
  );
}

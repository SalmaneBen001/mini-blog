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
      {users.length > 0 ? (
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              <Link to={`/auteurs/${user.id}`}>
                <h3>{user.name}</h3>
              </Link>
              <p>
                {user.address.city} - {user.email}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p>Aucun auteur pour le moment.</p>
      )}
    </div>
  );
}

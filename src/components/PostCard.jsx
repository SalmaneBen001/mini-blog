import { Link } from "react-router";

export default function PostCard({ id, title, body }) {
  const summary = body.length > 100 ? `${body.slice(0, 100)}...` : body;

  return (
    <article className="post-card">
      <h4>{title}</h4>
      <p>{summary}</p>
      <Link to={`/articles/${id}`}>Lire la suite</Link>
    </article>
  );
}

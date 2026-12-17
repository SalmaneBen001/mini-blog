import { useMemo } from "react";
import { useSearchParams } from "react-router";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import PostCard from "../components/PostCard";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";

export default function PostsList() {
  const { data: posts, loading, error } = useFetch(API_URL + "/posts");
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("q") ?? "";

  const filtered = useMemo(() => {
    return (posts ?? []).filter((post) =>
      post.title.toLowerCase().includes(search.toLowerCase()),
    );
  }, [posts, search]);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage error={error} />;

  return (
    <section className="posts-page">
      <header className="page-heading">
        <p className="eyebrow">LE MAGAZINE</p>
        <h1>Tous les articles</h1>
        <p>Parcourez les idées et histoires partagées par nos auteurs.</p>
      </header>
      <label className="search-field" htmlFor="post-search">
        <span>Rechercher par titre</span>
        <input
          id="post-search"
          type="search"
          placeholder="Rechercher un article…"
          value={search}
          onChange={(e) => {
            const query = e.target.value;
            setSearchParams((currentParams) => {
              const params = new URLSearchParams(currentParams);
              if (query) params.set("q", query);
              else params.delete("q");
              return params;
            });
          }}
        />
      </label>
      <p className="results-count">{filtered.length} article(s) trouvé(s)</p>
      {filtered.length > 0 ? (
        <div className="posts-grid">
          {filtered.map((post) => (
            <PostCard key={post.id} {...post} />
          ))}
        </div>
      ) : (
        <p className="empty-state">Aucun article correspondant.</p>
      )}
    </section>
  );
}

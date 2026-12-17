import { useSearchParams } from "react-router";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import PostCard from "../components/PostCard";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";
import { useMemo } from "react";

export default function PostsList() {
  const { data: posts, loading, error } = useFetch(API_URL + "/posts");
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("q") ?? "";

  const filtered = useMemo(() => {
    return (posts ?? []).filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase()),
    );
  }, [posts, search]);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage error={error} />;

  return (
    <>
      <input
        type="search"
        placeholder="Rechercher un article…"
        value={search}
        onChange={(e) => {
          const params = new URLSearchParams();
          const query = e.target.value;
          if (query) {
            params.set("q", query);
          } else {
            params.delete("q");
          }
          setSearchParams(params);
        }}
      />
      <p>{filtered.length} article(s) trouvé(s)</p>
      {filtered.length > 0 ? (
        <div>
          {filtered.map((post) => (
            <PostCard key={post.id} {...post} />
          ))}
        </div>
      ) : (
        <p>Aucun article correspondant.</p>
      )}
    </>
  );
}

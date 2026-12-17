import { useEffect, useState } from "react";
import axios from "axios";

export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchData() {
      setLoading(true);
      setError(null);

      try {
        const response = await axios.get(url, {
          signal: controller.signal,
        });
        setData(response.data);
      } catch (err) {
        if (!axios.isCancel(err)) {
          const status = err.response?.status;
          setError(
            status === 404
              ? "Ressource introuvable (404)."
              : status
                ? `Erreur HTTP ${status}.`
                : err.message || "Impossible de charger les données.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => controller.abort();
  }, [url]);
  
  return { data, loading, error };
}

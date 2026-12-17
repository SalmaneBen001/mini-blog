import { useEffect, useState } from "react";
import { API_URL } from "../api";

export default function useFetch({ url }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function getData() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(API_URL + url);
        if (!response.ok) throw new Error("Unable to fetch data");
        setData(await response.json());
      } catch (error) {
        setError("HTTP: " + error.message);
      } finally {
        setLoading(false);
      }
    }

    getData();
  }, [url]);

  return { data, loading, error };
}

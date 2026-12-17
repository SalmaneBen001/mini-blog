import { useState } from "react";
import { API_URL } from "../api";
import axios from "axios";
import { useNavigate } from "react-router";

export default function NewPost() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) {
      setMessage("Tous les champs sont obligatoires.");
      setMessageType("error");
      return;
    }
    setMessage("");
    setMessageType("");
    setSending(true);
    try {
      const response = await axios.post(
        API_URL + "/posts",
        { title: title.trim(), body: body.trim(), userId: 1 },
        { headers: { "Content-Type": "application/json" } },
      );
      const created = response.data;
      setMessage(`Article créé avec l'id ${created.id} (simulation).`);
      setMessageType("success");
      setTimeout(() => navigate("/articles"), 1500);
    } catch {
      setMessage("Échec de l'envoi, réessayez.");
      setMessageType("error");
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Titre"
      />
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Contenu"
      />
      <button disabled={sending}>{sending ? "Envoi…" : "Publier"}</button>
      {message && (
        <p
          className={`form-message ${messageType}`}
          role={messageType === "error" ? "alert" : "status"}
        >
          {message}
        </p>
      )}
    </form>
  );
}

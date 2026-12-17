import { Link } from "react-router";

export default function NotFound() {
  return (
    <section className="not-found">
      <p className="eyebrow">ERREUR 404</p>
      <h1>Cette page est introuvable.</h1>
      <p>Le lien est peut-être incorrect ou la page a été déplacée.</p>
      <Link className="button button-primary" to="/">
        Retour à l’accueil
      </Link>
    </section>
  );
}

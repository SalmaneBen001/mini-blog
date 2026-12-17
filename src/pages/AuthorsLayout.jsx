import { Outlet } from "react-router";

export default function AuthorsLayout() {
  return (
    <section className="authors-section">
      <header className="page-heading">
        <p className="eyebrow">LA COMMUNAUTÉ</p>
        <h1>Les auteurs</h1>
        <p>Découvrez les personnes derrière les articles.</p>
      </header>
      <Outlet />
    </section>
  );
}

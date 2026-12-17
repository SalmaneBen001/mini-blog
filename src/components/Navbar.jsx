import { NavLink } from "react-router";

export default function Navbar() {
  const style = ({ isActive }) => (isActive ? "lien actif" : "lien");

  return (
    <nav>
      <NavLink to="/" end className={style}>
        Accueil
      </NavLink>
      <NavLink to="/articles" className={style}>
        Articles
      </NavLink>
      <NavLink to="/auteurs" className={style}>
        Auteurs
      </NavLink>
      <NavLink to="/nouveau" className={style}>
        Nouvel article
      </NavLink>
      <NavLink to="/favoris" className={style}>
        Favoris
      </NavLink>
    </nav>
  );
}

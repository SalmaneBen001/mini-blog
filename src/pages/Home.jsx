import { Link } from "react-router";

export default function Home() {
  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="hero-copy">
          <p className="eyebrow">MINIBLOG EXPLORER</p>
          <h1>Des idées à lire, des auteurs à découvrir.</h1>
          <p className="hero-description">
            Explorez des histoires, découvrez les personnes qui les écrivent et
            gardez vos lectures préférées à portée de main.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/articles">
              Explorer les articles
            </Link>
            <Link className="button button-secondary" to="/auteurs">
              Rencontrer les auteurs
            </Link>
          </div>
          <div className="hero-stats" aria-label="Le blog en quelques chiffres">
            <span>
              <strong>100</strong> articles à découvrir
            </span>
            <span>
              <strong>10</strong> auteurs à rencontrer
            </span>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="hero-note note-one">une idée</div>
          <div className="hero-note note-two">une histoire</div>
          <div className="hero-center">M.</div>
        </div>
      </section>

      <section className="home-features" aria-labelledby="features-title">
        <div className="section-heading">
          <p className="eyebrow">PRENEZ LE TEMPS DE LIRE</p>
          <h2 id="features-title">Votre prochaine lecture commence ici.</h2>
        </div>
        <div className="feature-grid">
          <article className="feature-card">
            <span className="feature-number">01</span>
            <h3>Explorez les articles</h3>
            <p>
              Parcourez les publications et trouvez rapidement un sujet qui vous
              inspire.
            </p>
            <Link to="/articles">
              Voir les articles <span aria-hidden="true">→</span>
            </Link>
          </article>
          <article className="feature-card">
            <span className="feature-number">02</span>
            <h3>Découvrez les auteurs</h3>
            <p>
              Faites connaissance avec les auteurs et retrouvez leurs
              publications.
            </p>
            <Link to="/auteurs">
              Voir les auteurs <span aria-hidden="true">→</span>
            </Link>
          </article>
          <article className="feature-card">
            <span className="feature-number">03</span>
            <h3>Gardez vos favoris</h3>
            <p>Enregistrez les articles que vous souhaitez relire plus tard.</p>
            <Link to="/favoris">
              Ouvrir mes favoris <span aria-hidden="true">→</span>
            </Link>
          </article>
        </div>
      </section>

      <section className="home-cta">
        <div>
          <p className="eyebrow">UNE HISTOIRE À PARTAGER ?</p>
          <h2>Publiez votre prochain article.</h2>
        </div>
        <Link className="button button-light" to="/nouveau">
          Écrire un article <span aria-hidden="true">→</span>
        </Link>
      </section>
    </div>
  );
}

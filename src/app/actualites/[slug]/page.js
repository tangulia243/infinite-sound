import Link from 'next/link';
import { notFound } from 'next/navigation';

// Base de données d'articles (à remplacer par un CMS plus tard)
const articlesData = {
    'lancement-single-lumiere-du-matin': {
        title: 'Sortie du single "Lumière du matin"',
        date: '15 Mars 2025',
        category: 'Sortie',
        image: '/img/albums/album1.jpg',
        author: 'Infinite Sound',
        content: `
      <p>C'est avec une immense joie que nous annonçons la sortie de notre tout premier single : <strong>"Lumière du matin"</strong>.</p>
      
      <p>Ce titre est né d'un matin de prière, alors que les premiers rayons du soleil traversaient la fenêtre du studio. Les notes se sont imposées comme une évidence, les paroles ont coulé naturellement.</p>
      
      <h3>L'histoire derrière le titre</h3>
      
      <p>"Lumière du matin" parle de renouveau, d'espoir et de cette lumière divine qui vient percer nos nuits les plus sombres. C'est un message universel qui résonne avec chacun, croyant ou non.</p>
      
      <p>L'enregistrement a duré trois semaines dans notre studio, avec la participation de musiciens talentueux qui ont su capturer l'essence du morceau.</p>
      
      <h3>Écoutez maintenant</h3>
      
      <p>Le single est disponible sur toutes les plateformes de streaming :</p>
      
      <ul>
        <li><strong>Spotify</strong> - <a href="#" rel="noopener noreferrer">Écouter sur Spotify</a></li>
        <li><strong>Apple Music</strong> - <a href="#" rel="noopener noreferrer">Écouter sur Apple Music</a></li>
        <li><strong>YouTube</strong> - <a href="#" rel="noopener noreferrer">Voir le clip</a></li>
        <li><strong>Deezer</strong> - <a href="#" rel="noopener noreferrer">Écouter sur Deezer</a></li>
      </ul>
      
      <p>Merci à tous ceux qui ont participé de près ou de loin à cette aventure. Ce n'est que le début !</p>
    `,
        tags: ['single', 'sortie', 'spotify', 'apple music'],
    },
    'ouverture-studio-enregistrement': {
        title: 'Notre studio d\'enregistrement ouvre ses portes',
        date: '10 Avril 2025',
        category: 'Studio',
        image: '/img/studio/studio-hero.jpg',
        author: 'Infinite Sound',
        content: `
      <p>Après des mois de travaux et d'investissement, notre studio professionnel est enfin opérationnel !</p>
      
      <h3>Des installations modernes</h3>
      
      <p>Notre studio est équipé pour répondre à tous vos besoins :</p>
      <ul>
        <li>Cabine d'enregistrement traitée acoustiquement</li>
        <li>Table de mixage numérique haut de gamme</li>
        <li>Microphones professionnels</li>
        <li>Station de travail avec les derniers logiciels</li>
      </ul>
      
      <h3>Des tarifs accessibles</h3>
      
      <p>Nous proposons des forfaits adaptés à tous les budgets. Contactez-nous pour un devis personnalisé.</p>
    `,
        tags: ['studio', 'enregistrement', 'équipement'],
    },
    // Ajoutez les autres articles ici...
};

export async function generateMetadata({ params }) {
    const article = articlesData[params.slug];
    if (!article) return { title: 'Article non trouvé' };
    return {
        title: `${article.title} | Infinite Sound`,
        description: article.content.replace(/<[^>]*>/g, '').substring(0, 160),
    };
}

export default function ArticlePage({ params }) {
    const article = articlesData[params.slug];

    if (!article) {
        notFound();
    }

    return (
        <>
            {/* Hero Article */}
            <section style={{ position: 'relative', height: '50vh', overflow: 'hidden' }}>
                <img
                    src={article.image}
                    alt={article.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div
                    style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        background: 'linear-gradient(transparent, var(--bg))',
                        height: '50%',
                    }}
                />
                <div className="container position-absolute bottom-0 start-50 translate-middle-x pb-4" style={{ zIndex: 1 }}>
          <span className="badge mb-3" style={{ background: 'var(--gold)', color: '#0a0a0f' }}>
            {article.category}
          </span>
                    <h1 className="display-4 fw-bold" style={{ color: '#fff' }}>{article.title}</h1>
                    <p style={{ color: 'rgba(255,255,255,0.8)' }}>
                        {article.date} • Par {article.author}
                    </p>
                </div>
            </section>

            {/* Contenu */}
            <section className="section-padding">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8 mx-auto">
                            <div
                                className="article-content"
                                dangerouslySetInnerHTML={{ __html: article.content }}
                            />

                            {/* Tags */}
                            <div className="d-flex gap-2 flex-wrap mt-5 pt-4" style={{ borderTop: '1px solid var(--glass-border)' }}>
                                {article.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="badge"
                                        style={{
                                            background: 'var(--glass-bg)',
                                            color: 'var(--text-muted)',
                                            padding: '8px 16px',
                                            fontSize: '0.85rem',
                                        }}
                                    >
                    #{tag}
                  </span>
                                ))}
                            </div>

                            {/* Navigation */}
                            <div className="d-flex justify-content-between mt-5">
                                <Link href="/actualites" className="btn btn-outline-gold">
                                    <i className="fas fa-arrow-left me-2"></i>Toutes les actualités
                                </Link>
                                <button className="btn btn-gold">
                                    <i className="fas fa-share me-2"></i>Partager
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
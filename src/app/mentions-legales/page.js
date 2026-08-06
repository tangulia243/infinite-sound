export const metadata = {
    title: 'Mentions Légales',
    description: 'Mentions légales et politique de confidentialité d\'Infinite Sound.',
};

export default function MentionsLegales() {
    return (
        <section className="section-padding">
            <div className="container">
                <div className="row">
                    <div className="col-lg-8 mx-auto">
                        <h1 className="section-title mb-5">Mentions <span className="gold">Légales</span></h1>

                        <div className="glass-card p-5">
                            <h3 className="mb-3" style={{ color: 'var(--gold)' }}>1. Éditeur du site</h3>
                            <p>
                                <strong>Infinite Sound</strong><br />
                                Orchestre & Maison de Production<br />
                                Siège social : [Votre adresse complète]<br />
                                Email : contact@infinitesound.com<br />
                                Téléphone : +243 XX XXX XX XX<br />
                                RCCM : [Numéro RCCM si applicable]
                            </p>

                            <h3 className="mb-3 mt-4" style={{ color: 'var(--gold)' }}>2. Hébergement</h3>
                            <p>
                                Ce site est hébergé par <strong>Vercel Inc.</strong><br />
                                340 S Lemon Ave #4133, Walnut, CA 91789, USA<br />
                                Site web : <a href="https://vercel.com" style={{ color: 'var(--gold)' }}>vercel.com</a>
                            </p>

                            <h3 className="mb-3 mt-4" style={{ color: 'var(--gold)' }}>3. Propriété intellectuelle</h3>
                            <p>
                                L&apos;ensemble du contenu de ce site (textes, images, logos, vidéos, musiques)
                                est la propriété exclusive d&apos;Infinite Sound, sauf mention contraire.
                                Toute reproduction, distribution ou utilisation sans autorisation est interdite.
                            </p>
                            <p>
                                Les marques et logos reproduits sur ce site sont déposés par Infinite Sound.
                                Toute reproduction totale ou partielle de ces marques ou logos sans autorisation
                                expresse est prohibée.
                            </p>

                            <h3 className="mb-3 mt-4" style={{ color: 'var(--gold)' }}>4. Protection des données personnelles (RGPD)</h3>
                            <p>
                                Conformément au Règlement Général sur la Protection des Données (RGPD),
                                vous disposez d&apos;un droit d&apos;accès, de rectification, de suppression et
                                de portabilité de vos données personnelles.
                            </p>
                            <p>
                                <strong>Données collectées :</strong> Nous collectons uniquement les données
                                que vous nous fournissez via nos formulaires (nom, email, téléphone, message).
                            </p>
                            <p>
                                <strong>Utilisation des données :</strong> Vos données sont utilisées exclusivement
                                pour répondre à vos demandes et vous informer de nos actualités (si vous y avez consenti).
                            </p>
                            <p>
                                <strong>Durée de conservation :</strong> Vos données sont conservées pendant 3 ans
                                à compter du dernier contact.
                            </p>
                            <p>
                                Pour exercer vos droits, contactez-nous à : <strong>privacy@infinitesound.com</strong>
                            </p>

                            <h3 className="mb-3 mt-4" style={{ color: 'var(--gold)' }}>5. Cookies</h3>
                            <p>
                                Ce site utilise des cookies essentiels au fonctionnement (session, préférences de thème).
                                Aucun cookie publicitaire ou de tracking n&apos;est utilisé sans votre consentement.
                            </p>

                            <h3 className="mb-3 mt-4" style={{ color: 'var(--gold)' }}>6. Limitation de responsabilité</h3>
                            <p>
                                Infinite Sound s&apos;efforce de fournir des informations exactes et à jour,
                                mais ne peut garantir l&apos;absence d&apos;erreurs. L&apos;utilisateur reconnaît
                                utiliser le site sous sa propre responsabilité.
                            </p>

                            <h3 className="mb-3 mt-4" style={{ color: 'var(--gold)' }}>7. Droit applicable</h3>
                            <p>
                                Les présentes mentions légales sont soumises au droit congolais (RDC).
                                En cas de litige, les tribunaux de [Votre ville] seront seuls compétents.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
import { ThemeProvider } from '@/context/ThemeContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollToTop from "@/components/ScrollToTop";
import CookieConsent from "@/components/CookieConsent";
import NewsletterModal from "@/components/NewsletterModal";
import 'bootstrap/dist/css/bootstrap.min.css';
import '@/styles/globals.css';

export const metadata = {
    title: {
        default: 'Infinite Sound | Connecter la terre au ciel par la musique',
        template: '%s | Infinite Sound',
    },
    description: 'Orchestre & Maison de Production – Studio d\'enregistrement, réalisation de clips, captation live. 50 titres harmonisés prêts à prendre vie.',
    keywords: ['musique', 'orchestre', 'studio', 'enregistrement', 'production', 'clips', 'live', 'gospel', 'louange', 'Congo', 'Afrique'],
    authors: [{ name: 'Infinite Sound' }],
    creator: 'Infinite Sound',
    publisher: 'Infinite Sound',
    metadataBase: new URL('https://infinitesound.com'),
    alternates: {
        canonical: '/',
    },
    openGraph: {
        type: 'website',
        locale: 'fr_FR',
        url: 'https://infinitesound.com',
        siteName: 'Infinite Sound',
        title: 'Infinite Sound | Connecter la terre au ciel par la musique',
        description: 'Orchestre & Maison de Production – Studio, Live, Clips. 50 titres harmonisés.',
        images: [
            {
                url: '/img/og-image.jpg',
                width: 1200,
                height: 630,
                alt: 'Infinite Sound',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Infinite Sound | Connecter la terre au ciel',
        description: 'Orchestre & Maison de Production – Studio, Live, Clips.',
        images: ['/img/og-image.jpg'],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    icons: {
        icon: '/img/favicon.ico',
        shortcut: '/img/favicon-16x16.png',
        apple: '/img/apple-touch-icon.png',
    },
    manifest: '/manifest.json',
};

export default function RootLayout({ children }) {
    return (
        <html lang="fr" suppressHydrationWarning>
        <head>
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css" />
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js" defer></script>
            {/* Structured Data */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'MusicGroup',
                        name: 'Infinite Sound',
                        description: 'Orchestre & Maison de Production – Connecter la terre au ciel par la musique.',
                        url: 'https://infinitesound.com',
                        logo: 'https://infinitesound.com/img/logo-dark.png',
                        sameAs: [
                            'https://instagram.com/infinitesound',
                            'https://youtube.com/@infinitesound',
                            'https://facebook.com/infinitesound',
                        ],
                        genre: 'Gospel',
                        address: {
                            '@type': 'PostalAddress',
                            addressLocality: 'Votre Ville',
                            addressCountry: 'CD',
                        },
                    }),
                }}
            />
        </head>
        <body>
        <ThemeProvider>
            <div className="ambient-shape shape-top-right"></div>
            <div className="ambient-shape shape-bottom-left"></div>
            <Navbar />
            <main style={{ paddingTop: '76px' }}>{children}</main>
            <Footer />
            <ScrollToTop />
            <CookieConsent />
            <NewsletterModal />
        </ThemeProvider>
        </body>
        </html>
    );
}
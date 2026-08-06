export default function sitemap() {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://infinitesound.com';

    const routes = [
        { url: '/', lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
        { url: '/vision', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
        { url: '/studio', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
        { url: '/orchestre', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
        { url: '/compositions', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
        { url: '/actualites', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
        { url: '/evenements', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
        { url: '/presse', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
        { url: '/contact', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
        { url: '/mentions-legales', lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
    ];

    return routes.map((route) => ({
        url: `${baseUrl}${route.url}`,
        lastModified: route.lastModified,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
    }));
}
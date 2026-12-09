// Central content loader. Every page imports from here so the content model
// lives in one place. Uses Vite's import.meta.glob (works in Astro 4 and later).

const byOrder = (a, b) => (a.order ?? 99) - (b.order ?? 99);

function load(modules) {
  return Object.entries(modules)
    .map(([path, mod]) => ({
      ...mod.frontmatter,
      slug: path.split('/').pop().replace(/\.md$/, ''),
      Content: mod.Content,
      getHeadings: mod.getHeadings,
    }))
    .filter((item) => !item.draft)
    .sort(byOrder);
}

export const trips = load(import.meta.glob('../content/trips/*.md', { eager: true }));
export const fishingTrips = trips.filter((t) => t.category !== 'crabbing');
export const crabbingTrips = trips.filter((t) => t.category === 'crabbing');

export const locations = load(import.meta.glob('../content/locations/*.md', { eager: true }));
export const testimonials = load(import.meta.glob('../content/testimonials/*.md', { eager: true }));
export const faqs = load(import.meta.glob('../content/faq/*.md', { eager: true }));
export const videos = load(import.meta.glob('../content/videos/*.md', { eager: true })).filter((v) => v.video);
export const gallery = load(import.meta.glob('../content/gallery/*.md', { eager: true })).filter((g) => g.photo);

const pages = load(import.meta.glob('../content/pages/*.md', { eager: true }));
export const page = (name) => pages.find((p) => p.slug === name) ?? {};

export { default as site } from '../content/settings/site.json';

// Australian numbers → international format so tap-to-call works for overseas visitors too
export const telHref = (phone) => {
  if (!phone) return '/#contact';
  const digits = phone.replace(/[^\d+]/g, '');
  return `tel:${digits.startsWith('0') ? '+61' + digits.slice(1) : digits}`;
};

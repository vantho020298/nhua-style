import { menu } from '../data/menu';
import productsJson from '../data/products.json';
import postsJson from '../data/posts.json';
import pagesJson from '../data/pages.json';
import videosJson from '../data/videos.json';
import reviewsJson from '../data/reviews.json';
import { LANG_META, type Lang } from '../i18n/langs';
import { ui } from '../i18n/ui';
import { branches } from '../config/site';

type Localized<T> = Record<Lang, T>;

export type ServiceGroup = 'signature' | 'relax' | 'chemical' | 'single';
export interface Service {
  key: string;
  group: ServiceGroup;
  order: number;
  price: number | null;
  priceTo: number | null;
  duration: number | null;
  durationTo: number | null;
  image: string | null;
  t: Localized<{ name: string; summary: string; includes: string[]; body: string }>;
}
export interface Product {
  key: string;
  brand: string | null;
  price: number | null;
  order: number;
  image: string | null;
  t: Localized<{ name: string; summary: string; body: string }>;
}
export interface Post {
  key: string;
  date: string;
  image: string | null;
  t: Localized<{ title: string; excerpt: string; body: string }>;
}

// Services come from the printed menu (src/data/menu.ts); the page text is built from its lines.
const SUMMARY: Record<Lang, (name: string) => string> = {
  vi: (n) => `${n} tại Nhựa Style Barber Shop, Đà Nẵng.`,
  en: (n) => `${n} at Nhựa Style Barber Shop, Đà Nẵng.`,
  ja: (n) => `Nhựa Style Barber Shop（ダナン）の${n}。`,
  ko: (n) => `다낭 Nhựa Style Barber Shop의 ${n}.`,
  zh: (n) => `岘港 Nhựa Style Barber Shop 的${n}。`,
  ru: (n) => `${n} в Nhựa Style Barber Shop, Дананг.`,
};
const GROUP_ORDER: ServiceGroup[] = ['signature', 'single'];
export const services: Service[] = menu
  .map((m, i) => ({
    key: m.key,
    group: m.group,
    order: i,
    price: m.price,
    priceTo: m.priceTo ?? null,
    duration: null,
    durationTo: null,
    image: m.image,
    t: Object.fromEntries((Object.keys(m.name) as Lang[]).map((lang) => {
      const summary = SUMMARY[lang](m.name[lang]);
      return [lang, { name: m.name[lang], summary, includes: m.includes?.map((x) => x[lang]) ?? [], body: `<p>${summary}</p>` }];
    })) as Service['t'],
  }))
  .sort((a, b) => GROUP_ORDER.indexOf(a.group) - GROUP_ORDER.indexOf(b.group) || a.order - b.order);

export const products = (productsJson as Product[]).sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
export const posts = postsJson as Post[];
export const pages = pagesJson as Record<'about' | 'privacy' | 'booking', Partial<Localized<{ title: string; body: string }>>>;
export const videos = videosJson as { youtube: string; title: string; thumb: string | null }[];
export const reviews = reviewsJson as { name: string; text: string; source: string }[];

export { branches };
export type Branch = (typeof branches)[number];

// Groups that have services on the current menu (the menu has no relax or chemical section).
export const SERVICE_GROUPS = (['signature', 'relax', 'single', 'chemical'] as ServiceGroup[]).filter((g) => services.some((s) => s.group === g));

// In the order printed on the menu; haircut comes first among the single services.
export const servicesIn = (group: ServiceGroup) => services.filter((s) => s.group === group);
export const serviceByKey = (key: string) => services.find((s) => s.key === key)!;


export function formatPrice(n: number | null, lang: Lang): string {
  if (n == null) return '';
  return `${new Intl.NumberFormat(LANG_META[lang].number).format(n)}₫`;
}

/** "320.000₫", or "450.000 – 650.000₫" for services with options. */
export function servicePrice(s: Service, lang: Lang): string {
  if (s.priceTo && s.priceTo !== s.price) {
    const fmt = new Intl.NumberFormat(LANG_META[lang].number);
    return `${fmt.format(s.price ?? 0)} – ${fmt.format(s.priceTo)}₫`;
  }
  return formatPrice(s.price, lang);
}

/** "0908401384" -> "0908 401 384" for display (links keep the raw number). */
export const formatPhone = (p: string) => p.replace(/^(\d{4})(\d{3})(\d{3})$/, '$1 $2 $3');
/** International form so the link also works from a foreign SIM. */
export const telHref = (p: string) => `tel:+84${p.replace(/^0/, '')}`;

/** The chat app a visitor most likely has: Zalo for Vietnamese, WhatsApp (with a prefilled text) otherwise. */
export function chatLink(lang: Lang, branch: { whatsapp: string; zalo: string }, text = '') {
  return lang === 'vi'
    ? { label: 'Zalo', href: `https://zalo.me/${branch.zalo}` }
    : { label: 'WhatsApp', href: `https://wa.me/${branch.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}` };
}

export function formatDate(iso: string, lang: Lang): string {
  return new Intl.DateTimeFormat(LANG_META[lang].number, { dateStyle: 'long' }).format(new Date(iso));
}

function isShouting(s: string) {
  return s === s.toUpperCase() && /\p{Lu}/u.test(s);
}

/** "HOT TOWEL BEARD SHAVE" -> "Hot towel beard shave" (non-Latin text is left alone). */
export function sentence(s: string) {
  return isShouting(s) ? s.charAt(0) + s.slice(1).toLowerCase() : s;
}

const stripTags = (html: string) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

/** First sentence of a paragraph, for cards and price rows. */
export function firstSentence(text: string): string {
  const m = text.match(/^.+?[.!?。！？](?=\s|$)/);
  return (m ? m[0] : text).trim();
}

/** Remove the closing "Book …" / "Ask us …" section WordPress pages end with (the template has its own buttons). */
export const dropClosingSection = (html: string) =>
  (html.match(/<h2>/g) ?? []).length >= 3 ? html.replace(/<h2>(?:(?!<h2>).)*$/s, '') : html;

/**
 * A service's WordPress body split for the detail page: the opening paragraph becomes the intro,
 * the "Included / Duration / Price" blocks (shown in the sidebar) and the closing booking section are
 * removed, and the ALL-CAPS service name is re-cased wherever it appears.
 */
const PRICE_SENTENCE = /\s*(?:Giá dịch vụ|Giá|Price|料金|가격|价格|Цена)\s*[:：]?\s*[\d.,\s  –-]+₫\s*[.。]?/g;

export function serviceText(s: Service, lang: Lang): { intro: string; body: string } {
  const tr = s.t[lang];
  const name = displayName(tr.name);
  let body = tr.body.replace(/<p><strong>[^<]*<\/strong><\/p>/g, '');
  const first = body.match(/<p>((?:(?!<\/p>).)*)<\/p>/s);
  const intro = first ? stripTags(first[1]) : '';
  if (first) body = body.replace(first[0], '');
  body = body.replace(/<h3>(?:(?!<h[23]>).)*/gs, '');
  body = dropClosingSection(body);
  // The price box already shows the price, and some bodies repeat the intro word for word.
  const opening = intro.slice(0, 30);
  body = body
    .replace(PRICE_SENTENCE, '')
    .replace(/<p>(?:(?!<\/p>).)*<\/p>/gs, (p) => (opening && stripTags(p).trim().startsWith(opening) ? '' : p))
    .replace(/<p>\s*<\/p>/g, '');
  const recase = (t: string) => (tr.name && tr.name !== name ? t.split(tr.name).join(name) : t);
  return { intro: recase(intro), body: recase(body) };
}

/** "60 min", "60–120 min", "12 services" for the VIP package, or '' when WordPress has no duration. */
export function durationLabel(s: Service, lang: Lang): string {
  // Korean, Japanese and Chinese write the unit straight after the number: "60분", "60分".
  const unit = `${['ko', 'ja', 'zh'].includes(lang) ? '' : ' '}${ui.minutes[lang]}`;
  if (s.duration && s.durationTo) return `${s.duration}–${s.durationTo}${unit}`;
  if (s.duration) return `${s.duration}${unit}`;
  return '';
}

/**
 * Short description for cards: the included items for packages (at most `maxItems`, then "+N").
 * Single services show only name and price, as on the printed menu.
 */
export function cardText(s: Service, lang: Lang, maxItems = Infinity): string {
  const tr = s.t[lang];
  if ((s.group === 'signature' || s.group === 'relax') && tr.includes.length) {
    const items = tr.includes.map(sentence);
    const shown = items.slice(0, maxItems).join(' · ');
    return items.length > maxItems ? `${shown} · +${items.length - maxItems}` : shown;
  }
  return '';
}

/**
 * WordPress page-builder pages leave loose labels and button text between blocks
 * ("View ServicesChoose a Branch"); keep only proper headings, paragraphs and lists.
 */
export function tidyPage(html: string, { dropFirstParagraph = false } = {}): string {
  let out = html.replace(/(<\/(?:h2|h3|h4|p|ul|ol|blockquote)>|^)([^<]+)(?=<|$)/g, '$1').replace(/<a[^>]*>[\s\S]*?<\/a>/g, (m) => (m.includes('<h3>') ? '' : m));
  // The page's own title is rendered by the template.
  out = out.replace(/^<h2>[^<]*<\/h2>/, '');
  if (dropFirstParagraph) out = out.replace(/<p>[\s\S]*?<\/p>/, '');
  return out.trim();
}

/** Re-case the ALL-CAPS names WordPress uses for some services: Title Case for Latin, sentence case for Cyrillic. */
export function displayName(name: string): string {
  if (!isShouting(name)) return name;
  if (/\p{Script=Cyrillic}/u.test(name)) return sentence(name).replace(/\bNhua\b/gi, 'Nhựa').replace(/\bvip\b/gi, 'VIP').replace(/\bpro\b/gi, 'Pro');
  return name
    .toLowerCase()
    .replace(/(^|[\s(/&-])(\p{L})/gu, (_, sep, ch) => sep + ch.toUpperCase())
    .replace(/vip/gi, 'VIP')
    .replace(/\bNhua\b/g, 'Nhựa')
    .replace(/\bPro\b/g, 'Pro');
}

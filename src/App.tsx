import { useEffect, useMemo, useRef, useState } from 'react';
import products from './products.json';
import Plate3D from './Plate3D';

/* ------------------------------------------------------------------ */
/* data                                                                */
/* ------------------------------------------------------------------ */

type Product = {
  id: number;
  title: string;
  handle: string;
  price: string;
  description: string;
  image: string;
  variants: string[];
};

const STORE_URL = 'https://ride-culture-decals-store.myshopify.com';
const TIKTOK = 'https://www.tiktok.com/@rideculturedecals';
const YOUTUBE = 'https://www.youtube.com/@rideculturedecals';
const HANDLE = '@rideculturedecals';

const all = products as Product[];

type Category = 'All' | 'Decals' | 'Plates' | 'Apparel' | 'Lighting';
const CATEGORIES: Category[] = ['All', 'Decals', 'Plates', 'Apparel', 'Lighting'];

function categorize(title: string): Category {
  const t = title.toUpperCase();
  if (/T[ -]?SHIRT|HOODIE|LONG SLEEVE|\bBLACK T\b|\bT\b/.test(t)) return 'Apparel';
  if (/BAJA|KIT|LIGHT/.test(t)) return 'Lighting';
  if (/PLATE/.test(t)) return 'Plates';
  return 'Decals';
}

const PLATE =
  all.find((p) => p.handle === 'vented-plate-with-real-titanium') ?? all[0];

const GALLERY: { src: string; cap: string; tag: string; rot: number }[] = [
  { src: 'images/products/p3.jpg', cap: 'RCD VENTED PLATE — FITTED', tag: 'ON THE BIKE', rot: -3 },
  { src: 'https://images.pexels.com/photos/36811596/pexels-photo-36811596.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', cap: 'SUNRISE SEND-IT', tag: 'SUR-RON', rot: 2 },
  { src: 'images/products/p7.jpg', cap: 'MOTOCUTZ PLATE + DECAL', tag: 'ON THE BIKE', rot: -2 },
  { src: 'https://images.pexels.com/photos/36811597/pexels-photo-36811597.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', cap: 'BEACH LAPS', tag: 'SUR-RON', rot: 3 },
  { src: 'images/products/p12.jpg', cap: 'PLATE & DECAL COMBO', tag: 'ON THE BIKE', rot: 2 },
  { src: 'https://images.pexels.com/photos/36811565/pexels-photo-36811565.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', cap: 'LAKESIDE CHARGE', tag: 'LIGHT BEE', rot: -3 },
  { src: 'https://images.pexels.com/photos/36811567/pexels-photo-36811567.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', cap: 'RIVER PIT STOP', tag: 'LIGHT BEE', rot: -1 },
  { src: 'images/products/p2.jpg', cap: 'VENTED CUT DECAL', tag: 'FRESH PRESS', rot: 3 },
];

const TICKER = [
  'VENTED PLATES W/ REAL TITANIUM',
  'HOLOGRAM + GLOSSY FINISHES',
  'BUILT FOR THE SUR-RON LIGHT BEE',
  '100% COTTON APPAREL — NO SHRINK',
  'RIDER PROGRAM OPEN — 10% OFF FIRST ORDER',
  '@RIDECULTUREDECALS ON TIKTOK + YOUTUBE',
];

/* ------------------------------------------------------------------ */
/* icons                                                               */
/* ------------------------------------------------------------------ */

const IconTikTok = ({ className = 'h-5 w-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
  </svg>
);

const IconYouTube = ({ className = 'h-5 w-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" />
  </svg>
);

const IconCart = ({ className = 'h-5 w-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <circle cx="9" cy="21" r="1.5" />
    <circle cx="19" cy="21" r="1.5" />
    <path d="M2.5 3h3l2.7 12.4a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L21.5 8H6.2" />
  </svg>
);

const IconUser = ({ className = 'h-5 w-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c1.5-3.6 4.4-5 8-5s6.5 1.4 8 5" />
  </svg>
);

const IconSearch = ({ className = 'h-5 w-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

const IconX = ({ className = 'h-5 w-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
    <path d="M5 5l14 14M19 5L5 19" />
  </svg>
);

const IconArrow = ({ className = 'h-4 w-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M4 12h16M13 5l7 7-7 7" />
  </svg>
);

const LogoPlate = () => (
  <svg viewBox="0 0 40 48" className="h-9 w-8" aria-hidden>
    <path
      d="M6 2h28a4 4 0 0 1 4 4v36a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4Z M8 8a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z M32 8a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z M8 35a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z M32 35a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z"
      fillRule="evenodd"
      fill="#f04e12"
      stroke="#191611"
      strokeWidth="2"
    />
    <text x="20" y="27" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="11" fill="#191611">RCD</text>
  </svg>
);

/* ------------------------------------------------------------------ */
/* reveal-on-scroll                                                    */
/* ------------------------------------------------------------------ */

function Reveal({
  children,
  delay = 0,
  rot = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  rot?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('is-in');
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ '--rev-delay': `${delay}ms`, '--rev-rot': `${rot}deg` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* small pieces                                                        */
/* ------------------------------------------------------------------ */

type CartItem = { id: number; title: string; price: number; image: string; qty: number };

function Marquee({ items, className = '' }: { items: string[]; className?: string }) {
  const row = [...items, ...items];
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div className="marquee inline-flex w-max">
        {row.map((t, i) => (
          <span key={i} className="inline-flex items-center gap-4 px-4">
            {t}
            <span className="inline-block h-2 w-2 rotate-45 bg-flame" />
          </span>
        ))}
      </div>
    </div>
  );
}

function ProductCard({
  product,
  onOpen,
  onAdd,
}: {
  product: Product;
  onOpen: () => void;
  onAdd: () => void;
}) {
  const holo = product.variants.some((v) => /holo/i.test(v));
  return (
    <div className="group relative flex flex-col overflow-hidden border-2 border-ink/15 bg-[#141414] transition duration-300 hover:-translate-y-1.5 hover:border-ink hover:shadow-[8px_8px_0_0_rgba(255,255,255,0.22)]">
      <button onClick={onOpen} className="relative block aspect-square overflow-hidden bg-paper text-left">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-2 top-2 bg-panel px-2 py-0.5 font-display text-[10px] uppercase tracking-widest text-light">
          {categorize(product.title)}
        </span>
        {holo && (
          <span
            className="absolute right-2 top-2 px-2 py-0.5 font-display text-[10px] uppercase tracking-widest text-ink shadow-sm"
            style={{ background: 'linear-gradient(120deg,#ffd6ec,#d4efff,#dcffd4,#fff0c8)' }}
          >
            Holo ✦
          </span>
        )}
      </button>
      <button
        onClick={onAdd}
        aria-label={`Add ${product.title} to cart`}
        className="absolute bottom-16 right-3 z-10 grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-flame text-light opacity-0 shadow-lg transition duration-300 hover:scale-110 hover:bg-ember group-hover:translate-y-0 group-hover:opacity-100"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>
      <button onClick={onOpen} className="flex flex-1 flex-col gap-1.5 p-3.5 text-left">
        <h3 className="line-clamp-2 font-display text-sm uppercase leading-snug tracking-wide">
          {product.title}
        </h3>
        <div className="mt-auto flex items-center justify-between pt-1">
          <span className="font-display text-lg">${product.price}</span>
          <span className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-ember opacity-0 transition group-hover:opacity-100">
            Details <IconArrow className="h-3.5 w-3.5" />
          </span>
        </div>
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* app                                                                 */
/* ------------------------------------------------------------------ */

export default function App() {
  const [category, setCategory] = useState<Category>('All');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [accountDone, setAccountDone] = useState(false);
  const [contactDone, setContactDone] = useState(false);
  const [toast, setToast] = useState<{ id: number; msg: string } | null>(null);
  const catalogSearchRef = useRef<HTMLInputElement>(null);

  const cartCount = cart.reduce((n, i) => n + i.qty, 0);
  const cartTotal = cart.reduce((n, i) => n + i.qty * i.price, 0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return all.filter(
      (p) =>
        (category === 'All' || categorize(p.title) === category) &&
        (!q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)),
    );
  }, [category, query]);

  const notify = (msg: string) => setToast({ id: Date.now(), msg });

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(t);
  }, [toast]);

  const addToCart = (p: Product, qty = 1) => {
    setCart((c) => {
      const hit = c.find((i) => i.id === p.id);
      if (hit) return c.map((i) => (i.id === p.id ? { ...i, qty: i.qty + qty } : i));
      return [...c, { id: p.id, title: p.title, price: parseFloat(p.price), image: p.image, qty }];
    });
    notify(`Added to cart — ${p.title.slice(0, 28)}${p.title.length > 28 ? '…' : ''}`);
  };

  const setQty = (id: number, qty: number) =>
    setCart((c) => (qty <= 0 ? c.filter((i) => i.id !== id) : c.map((i) => (i.id === id ? { ...i, qty } : i))));

  const anyModal = !!selected || cartOpen || accountOpen;
  useEffect(() => {
    document.body.style.overflow = anyModal ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [anyModal]);

  const goCatalog = (focusSearch = false) => {
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    if (focusSearch) setTimeout(() => catalogSearchRef.current?.focus(), 600);
  };

  const inputCls =
    'w-full border-2 border-ink/20 bg-paper px-4 py-3 text-sm font-medium outline-none transition placeholder:text-ink/40 focus:border-flame';

  return (
    <div id="top" className="min-h-screen bg-cream font-body text-ink">
      {/* ============ ticker ============ */}
      <div className="bg-panel py-2 text-[11px] font-bold uppercase tracking-[0.25em] text-light">
        <Marquee items={TICKER} />
      </div>

      {/* ============ nav ============ */}
      <header className="sticky top-0 z-40 border-b-2 border-ink bg-cream/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 md:px-6">
          <a href="#top" className="flex items-center gap-2.5">
            <LogoPlate />
            <span className="font-display text-lg uppercase leading-none tracking-wide md:text-xl">
              Ride Culture <span className="text-flame">Decals</span>
            </span>
          </a>

          <nav className="ml-4 hidden items-center gap-5 text-[13px] font-bold uppercase tracking-widest md:flex">
            <a href="#top" className="border-b-2 border-transparent pb-0.5 transition hover:border-flame hover:text-ember">Home</a>
            <a href="#catalog" className="border-b-2 border-transparent pb-0.5 transition hover:border-flame hover:text-ember">Catalog</a>
            <a href="#contact" className="border-b-2 border-transparent pb-0.5 transition hover:border-flame hover:text-ember">Contact</a>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <div className="relative hidden lg:block">
              <IconSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/50" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && goCatalog()}
                placeholder="Search gear…"
                className="w-52 border-2 border-ink/20 bg-paper py-2 pl-9 pr-3 text-sm font-medium outline-none transition placeholder:text-ink/40 focus:w-64 focus:border-flame"
              />
            </div>

            <a
              href={TIKTOK}
              target="_blank"
              rel="noreferrer"
              title={`TikTok ${HANDLE}`}
              className="grid h-9 w-9 place-items-center border-2 border-ink/20 bg-paper transition hover:-rotate-6 hover:border-ink hover:bg-panel hover:text-light"
            >
              <IconTikTok className="h-4 w-4" />
            </a>
            <a
              href={YOUTUBE}
              target="_blank"
              rel="noreferrer"
              title={`YouTube ${HANDLE}`}
              className="hidden h-9 w-9 place-items-center border-2 border-ink/20 bg-paper transition hover:rotate-6 hover:border-ink hover:bg-panel hover:text-light sm:grid"
            >
              <IconYouTube className="h-4 w-4" />
            </a>

            <button
              onClick={() => { setAccountDone(false); setAccountOpen(true); }}
              aria-label="Account"
              className="grid h-9 w-9 place-items-center border-2 border-ink/20 bg-paper transition hover:border-ink hover:bg-panel hover:text-light"
            >
              <IconUser className="h-4.5 w-4.5" />
            </button>

            <button
              onClick={() => setCartOpen(true)}
              aria-label={`Cart, ${cartCount} items`}
              className="relative grid h-9 w-9 place-items-center border-2 border-ink bg-panel text-light transition hover:bg-flame"
            >
              <IconCart className="h-4.5 w-4.5" />
              {cartCount > 0 && (
                <span key={cartCount} className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-flame px-1 text-[10px] font-black text-light shadow ring-2 ring-light">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        <nav className="flex justify-around border-t border-ink/10 py-2 text-[11px] font-bold uppercase tracking-widest md:hidden">
          <a href="#top" className="text-ember">Home</a>
          <button onClick={() => goCatalog(true)} className="flex items-center gap-1"><IconSearch className="h-3.5 w-3.5" />Search</button>
          <a href="#catalog">Catalog</a>
          <a href="#surron">Sur-Ron</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* ============ hero ============ */}
      <section className="relative overflow-hidden bg-grid-faint">
        <div className="pointer-events-none absolute -left-10 top-8 select-none font-display text-[38vw] leading-none text-outline md:text-[26rem]">
          RCD
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-12 md:grid-cols-[1.05fr_0.95fr] md:px-6 md:pb-24 md:pt-16">
          <div className="space-y-7">
            <Reveal>
              <div className="inline-flex flex-wrap gap-2">
                <span className="inline-block -rotate-2 bg-panel px-3 py-1.5 font-display text-xs uppercase tracking-widest text-light">
                  Est. by riders
                </span>
                <span className="inline-block rotate-1 bg-flame px-3 py-1.5 font-display text-xs uppercase tracking-widest text-light">
                  Sur-Ron ready
                </span>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <h1 className="font-display uppercase leading-[0.88] tracking-tight">
                <span className="block text-[clamp(3.5rem,9vw,7.5rem)]">Vented.</span>
                <span className="block text-[clamp(3.5rem,9vw,7.5rem)] text-outline">Holo.</span>
                <span className="mt-2 inline-block -rotate-1 bg-flame px-4 pb-1 pt-3 text-[clamp(3.5rem,9vw,7.5rem)] text-light">
                  Loud.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={180}>
              <p className="max-w-md text-lg font-medium leading-relaxed text-ink/70">
                Custom decals, vented number plates with real titanium mesh, Baja light kits and
                cotton apparel — built so your ride never blends in.
              </p>
            </Reveal>

            <Reveal delay={260}>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#catalog"
                  className="group inline-flex items-center gap-3 border-2 border-ink bg-panel px-6 py-3.5 font-display text-sm uppercase tracking-widest text-light transition hover:bg-flame hover:shadow-[6px_6px_0_0_rgba(255,255,255,0.22)]"
                >
                  Shop the catalog
                  <IconArrow className="h-4 w-4 transition group-hover:translate-x-1" />
                </a>
                <a
                  href={TIKTOK}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border-2 border-ink bg-cream px-6 py-3.5 font-display text-sm uppercase tracking-widest transition hover:bg-paper hover:shadow-[6px_6px_0_0_rgba(255,255,255,0.22)]"
                >
                  <IconTikTok className="h-4 w-4" /> {HANDLE}
                </a>
              </div>
            </Reveal>

            <Reveal delay={330}>
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-ink/50">
                <span className="inline-block h-2 w-2 animate-ping rounded-full bg-flame" />
                That plate is draggable — grab it and spin it
              </p>
            </Reveal>
          </div>

          <Reveal delay={150} className="relative">
            <div className="float-y">
              <Plate3D />
            </div>
            <button
              onClick={() => setSelected(PLATE)}
              className="absolute -left-2 bottom-2 hidden w-36 -rotate-6 border-2 border-ink bg-cream p-2 shadow-[6px_6px_0_0_rgba(255,255,255,0.22)] transition hover:rotate-0 md:block"
            >
              <img src={PLATE.image} alt="Vented plate product photo" className="aspect-[4/5] w-full border border-ink/20 object-cover" />
              <span className="mt-2 block text-center font-display text-[11px] uppercase tracking-widest">
                ${PLATE.price} — view it
              </span>
            </button>
          </Reveal>
        </div>

        <div className="hazard h-4 w-full" />
      </section>

      {/* ============ big marquee ============ */}
      <div className="border-b-2 border-ink bg-paper py-5">
        <div className="marquee-slow overflow-hidden whitespace-nowrap">
          <div className="marquee inline-flex w-max items-center">
            {[...Array(2)].map((_, k) => (
              <span key={k} className="inline-flex items-center font-display text-5xl uppercase tracking-wide md:text-7xl">
                <span className="px-6">Vented plates</span>
                <span className="px-6 text-outline">Hologram decals</span>
                <span className="px-6 text-flame">Sur-Ron ready</span>
                <span className="px-6 text-outline">Baja kits</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ============ plate spotlight ============ */}
      <section className="relative overflow-hidden bg-panel py-20 text-light">
        <div className="pointer-events-none absolute right-0 top-0 select-none font-display text-[20vw] leading-none text-outline-light">
          Ti
        </div>
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 md:grid-cols-2 md:px-6">
          <Reveal rot={-1}>
            <div className="relative">
              <div className="absolute -inset-3 border-2 border-dashed border-flame/50" />
              <img
                src={PLATE.image}
                alt={PLATE.title}
                className="relative aspect-[4/5] w-full border-2 border-light/20 object-cover"
              />
              <span className="absolute -bottom-4 -right-4 rotate-3 bg-flame px-4 py-2 font-display text-sm uppercase tracking-widest text-light shadow-lg">
                $25 — two finishes
              </span>
            </div>
          </Reveal>
          <div className="space-y-6">
            <Reveal>
              <p className="font-display text-sm uppercase tracking-[0.35em] text-flame">Product spotlight</p>
              <h2 className="mt-2 font-display text-5xl uppercase leading-none md:text-6xl">
                Vented plate<br /><span className="text-outline-light">w/ real titanium</span>
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="max-w-lg leading-relaxed text-light/70">
                The vented mesh design directs air through the front of your bike — cleaner look,
                better airflow, built to take a beating on every ride. Premium gloss finish over
                real titanium mesh.
              </p>
            </Reveal>
            <Reveal delay={160}>
              <ul className="space-y-2.5 text-sm font-bold uppercase tracking-widest">
                {['Real titanium vent mesh', 'Glossy white or hologram', 'Fits the Sur-Ron Light Bee', 'Hardware included'].map((s) => (
                  <li key={s} className="flex items-center gap-3">
                    <span className="inline-block h-3 w-3 rotate-45 bg-flame" /> {s}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={220}>
              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => addToCart(PLATE)}
                  className="inline-flex items-center gap-3 border-2 border-flame bg-flame px-7 py-3.5 font-display text-sm uppercase tracking-widest text-light transition hover:bg-panel hover:shadow-[6px_6px_0_0_#f04e12]"
                >
                  <IconCart className="h-4 w-4" /> Add to cart
                </button>
                <a
                  href={`${STORE_URL}/products/${PLATE.handle}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border-2 border-light/40 px-7 py-3.5 font-display text-sm uppercase tracking-widest transition hover:border-light hover:bg-cream hover:text-ink"
                >
                  Buy on the store <IconArrow />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ sur-ron gallery ============ */}
      <section id="surron" className="relative overflow-hidden py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-display text-sm uppercase tracking-[0.35em] text-ember">Where the plates live</p>
              <h2 className="mt-2 font-display text-5xl uppercase leading-none md:text-7xl">
                Sur-Ron <span className="text-flame">territory</span>
              </h2>
            </div>
            <p className="max-w-xs text-sm font-semibold uppercase tracking-widest text-ink/50">
              RCD plates in the wild + Light Bee sessions from the crew
            </p>
          </Reveal>

          <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
            {GALLERY.map((g, i) => (
              <Reveal key={g.src + i} delay={i * 70} rot={0} className={i % 2 === 1 ? 'md:translate-y-8' : ''}>
                <figure
                  className="group relative border-2 border-ink bg-cream p-2.5 pb-4 shadow-[6px_6px_0_0_rgba(255,255,255,0.22)] transition duration-300 hover:rotate-0 hover:shadow-[10px_10px_0_0_#f04e12]"
                  style={{ transform: `rotate(${g.rot}deg)` }}
                >
                  <span className="absolute -top-3 left-1/2 z-10 h-6 w-16 -translate-x-1/2 rotate-[-4deg] bg-paper/90 shadow-sm ring-1 ring-ink/10" />
                  <div className="overflow-hidden">
                    <img
                      src={g.src}
                      alt={g.cap}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                  </div>
                  <figcaption className="mt-3 flex items-center justify-between gap-2 px-1">
                    <span className="font-display text-[11px] uppercase tracking-wider">{g.cap}</span>
                    <span className="shrink-0 bg-panel px-1.5 py-0.5 font-display text-[9px] uppercase tracking-widest text-light">{g.tag}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ catalog ============ */}
      <section id="catalog" className="border-t-2 border-ink bg-paper py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Reveal className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-display text-sm uppercase tracking-[0.35em] text-ember">The full lineup</p>
              <h2 className="mt-2 font-display text-5xl uppercase leading-none md:text-7xl">
                Catalog <span className="text-flame">/{filtered.length}</span>
              </h2>
            </div>
            <div className="relative w-full lg:w-80">
              <IconSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/50" />
              <input
                ref={catalogSearchRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search decals, plates, hoodies…"
                className="w-full border-2 border-ink bg-cream py-3.5 pl-10 pr-4 text-sm font-semibold outline-none transition placeholder:text-ink/40 focus:border-flame focus:shadow-[5px_5px_0_0_rgba(255,255,255,0.22)]"
              />
            </div>
          </Reveal>

          <Reveal delay={80} className="mb-10 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`border-2 border-ink px-5 py-2 font-display text-sm uppercase tracking-widest transition ${
                  category === c
                    ? 'bg-panel text-light shadow-[4px_4px_0_0_#f04e12]'
                    : 'bg-cream hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_rgba(255,255,255,0.22)]'
                }`}
              >
                {c}
              </button>
            ))}
          </Reveal>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
              {filtered.map((p, i) => (
                <Reveal key={p.id} delay={(i % 4) * 60}>
                  <ProductCard
                    product={p}
                    onOpen={() => setSelected(p)}
                    onAdd={() => addToCart(p)}
                  />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="border-2 border-dashed border-ink/30 py-24 text-center">
              <p className="font-display text-2xl uppercase">Nothing matches “{query}”</p>
              <button onClick={() => setQuery('')} className="mt-4 font-bold uppercase tracking-widest text-ember underline">
                Clear search
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ============ rider program ============ */}
      <section id="rider" className="relative overflow-hidden bg-flame py-20 text-ink">
        <div className="pointer-events-none absolute -bottom-10 left-0 select-none whitespace-nowrap font-display text-[18vw] leading-none text-outline-light opacity-60">
          RIDE CULTURE — RIDE CULTURE — RIDE CULTURE
        </div>
        <div className="relative mx-auto max-w-7xl px-4 md:px-6">
          <Reveal className="mb-12 max-w-2xl">
            <p className="font-display text-sm uppercase tracking-[0.35em]">Rider program</p>
            <h2 className="mt-2 font-display text-5xl uppercase leading-[0.95] md:text-7xl">
              Get paid to <span className="text-light">send it</span>
            </h2>
            <p className="mt-4 font-semibold uppercase tracking-wider text-ink/70">
              Four steps between you and the RCD squad. Acceptance does not guarantee free products — the 10% welcome discount applies to one order.
            </p>
          </Reveal>

          <div className="grid gap-px overflow-hidden border-2 border-ink bg-panel sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['01', 'Create', 'Short-form or long-form content featuring RCD gear and your riding.'],
              ['02', 'Share', 'Selected riders get a unique RCD link to share with their audience.'],
              ['03', 'Grow', 'Strong, consistent creators unlock perks, free gear and early drops.'],
              ['04', 'Save', 'Every selected rider gets 10% off their first order. Welcome to the crew.'],
            ].map(([n, t, d], i) => (
              <Reveal key={n} delay={i * 90} className="h-full">
                <div className="group h-full bg-flame p-7 transition duration-300 hover:bg-panel hover:text-light">
                  <p className="font-display text-6xl text-light transition group-hover:text-flame">{n}</p>
                  <h3 className="mt-4 font-display text-2xl uppercase tracking-wide">{t}</h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed opacity-80">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200} className="mt-10">
            <a
              href={STORE_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 border-2 border-ink bg-panel px-8 py-4 font-display text-sm uppercase tracking-widest text-light transition hover:bg-cream hover:text-ink hover:shadow-[6px_6px_0_0_rgba(255,255,255,0.22)]"
            >
              Apply on the store <IconArrow />
            </a>
          </Reveal>
        </div>
      </section>

      {/* ============ contact ============ */}
      <section id="contact" className="bg-grid-faint py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 md:px-6 lg:grid-cols-2">
          <div className="space-y-6">
            <Reveal>
              <p className="font-display text-sm uppercase tracking-[0.35em] text-ember">Contact</p>
              <h2 className="mt-2 font-display text-5xl uppercase leading-none md:text-6xl">
                Talk to the <span className="text-flame">crew</span>
              </h2>
              <p className="mt-4 max-w-md font-medium leading-relaxed text-ink/70">
                Questions about a custom decal, a plate fitment, or the rider program? Drop a
                message or slide into the DMs — fastest reply is on TikTok.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <a
                href={TIKTOK}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 border-2 border-ink bg-cream p-5 transition hover:-translate-y-1 hover:shadow-[6px_6px_0_0_rgba(255,255,255,0.22)]"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center bg-panel text-light transition group-hover:bg-flame">
                  <IconTikTok className="h-6 w-6" />
                </span>
                <span>
                  <span className="block font-display text-lg uppercase tracking-wide">TikTok</span>
                  <span className="block text-sm font-bold uppercase tracking-widest text-ember">{HANDLE}</span>
                </span>
                <IconArrow className="ml-auto h-5 w-5 transition group-hover:translate-x-1" />
              </a>
            </Reveal>
            <Reveal delay={160}>
              <a
                href={YOUTUBE}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 border-2 border-ink bg-cream p-5 transition hover:-translate-y-1 hover:shadow-[6px_6px_0_0_rgba(255,255,255,0.22)]"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center bg-panel text-light transition group-hover:bg-flame">
                  <IconYouTube className="h-6 w-6" />
                </span>
                <span>
                  <span className="block font-display text-lg uppercase tracking-wide">YouTube</span>
                  <span className="block text-sm font-bold uppercase tracking-widest text-ember">{HANDLE}</span>
                </span>
                <IconArrow className="ml-auto h-5 w-5 transition group-hover:translate-x-1" />
              </a>
            </Reveal>
            <Reveal delay={220}>
              <a
                href={STORE_URL}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 border-2 border-ink bg-cream p-5 transition hover:-translate-y-1 hover:shadow-[6px_6px_0_0_rgba(255,255,255,0.22)]"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center bg-flame text-light">
                  <IconCart className="h-6 w-6" />
                </span>
                <span>
                  <span className="block font-display text-lg uppercase tracking-wide">Official store</span>
                  <span className="block text-sm font-bold uppercase tracking-widest text-ember">ride-culture-decals.myshopify.com</span>
                </span>
                <IconArrow className="ml-auto h-5 w-5 transition group-hover:translate-x-1" />
              </a>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setContactDone(true);
              }}
              className="relative border-2 border-ink bg-cream p-7 shadow-[8px_8px_0_0_rgba(255,255,255,0.22)] md:p-9"
            >
              <span className="absolute -top-3 left-6 bg-flame px-3 py-1 font-display text-xs uppercase tracking-widest text-light">
                Drop a line
              </span>
              {contactDone ? (
                <div className="flex h-full min-h-64 flex-col items-center justify-center gap-4 text-center">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-flame text-light">
                    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 6" /></svg>
                  </span>
                  <p className="font-display text-3xl uppercase">Message sent!</p>
                  <p className="text-sm font-semibold uppercase tracking-widest text-ink/60">The crew will hit you back — or DM {HANDLE} for speed.</p>
                  <button type="button" onClick={() => setContactDone(false)} className="font-bold uppercase tracking-widest text-ember underline">
                    Send another
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-black uppercase tracking-widest text-ink/60">Name</span>
                      <input required placeholder="Johnny Sendit" className={inputCls} />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-black uppercase tracking-widest text-ink/60">Email</span>
                      <input required type="email" placeholder="you@trail.com" className={inputCls} />
                    </label>
                  </div>
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-black uppercase tracking-widest text-ink/60">What do you ride?</span>
                    <input placeholder="Sur-Ron Light Bee X, Talaria MX4…" className={inputCls} />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-black uppercase tracking-widest text-ink/60">Message</span>
                    <textarea required rows={5} placeholder="Custom decal request, plate fitment, rider program…" className={`${inputCls} resize-none`} />
                  </label>
                  <button
                    type="submit"
                    className="group inline-flex w-full items-center justify-center gap-3 border-2 border-ink bg-panel px-6 py-4 font-display text-sm uppercase tracking-widest text-light transition hover:bg-flame"
                  >
                    Send it <IconArrow className="transition group-hover:translate-x-1" />
                  </button>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </section>

      {/* ============ footer ============ */}
      <footer className="border-t-2 border-ink bg-panel text-light">
        <div className="mx-auto max-w-7xl px-4 py-14 md:px-6">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-xl font-display text-5xl uppercase leading-[0.9] md:text-6xl">
              Ride Culture<br />Decals<span className="text-flame">.</span>
            </p>
            <div className="flex gap-3">
              <a href={TIKTOK} target="_blank" rel="noreferrer" className="group flex items-center gap-2 border-2 border-light/30 px-4 py-2.5 font-display text-xs uppercase tracking-widest transition hover:border-flame hover:bg-flame">
                <IconTikTok className="h-4 w-4" /> {HANDLE}
              </a>
              <a href={YOUTUBE} target="_blank" rel="noreferrer" className="group flex items-center gap-2 border-2 border-light/30 px-4 py-2.5 font-display text-xs uppercase tracking-widest transition hover:border-flame hover:bg-flame">
                <IconYouTube className="h-4 w-4" /> {HANDLE}
              </a>
            </div>
          </div>

          <div className="mt-10 grid gap-8 border-t border-light/15 pt-8 text-sm font-semibold uppercase tracking-widest sm:grid-cols-3">
            <div className="space-y-3">
              <p className="font-display text-xs tracking-[0.3em] text-flame">Explore</p>
              <a href="#top" className="block text-light/70 hover:text-light">Home</a>
              <a href="#catalog" className="block text-light/70 hover:text-light">Catalog</a>
              <a href="#surron" className="block text-light/70 hover:text-light">Sur-Ron gallery</a>
              <a href="#rider" className="block text-light/70 hover:text-light">Rider program</a>
              <a href="#contact" className="block text-light/70 hover:text-light">Contact</a>
            </div>
            <div className="space-y-3">
              <p className="font-display text-xs tracking-[0.3em] text-flame">Shop</p>
              <a href={`${STORE_URL}/collections/all`} target="_blank" rel="noreferrer" className="block text-light/70 hover:text-light">Official Shopify store</a>
              <button onClick={() => goCatalog()} className="block text-left text-light/70 hover:text-light">Decals from $15</button>
              <button onClick={() => { setCategory('Plates'); goCatalog(); }} className="block text-left text-light/70 hover:text-light">Vented plates $25</button>
              <button onClick={() => { setCategory('Apparel'); goCatalog(); }} className="block text-left text-light/70 hover:text-light">Apparel $30+</button>
            </div>
            <div className="space-y-3">
              <p className="font-display text-xs tracking-[0.3em] text-flame">Follow the ride</p>
              <p className="text-light/70">TikTok — {HANDLE}</p>
              <p className="text-light/70">YouTube — {HANDLE}</p>
            </div>
          </div>

          <p className="mt-10 border-t border-light/15 pt-6 text-center text-[11px] font-semibold uppercase tracking-[0.25em] text-light/40">
            © {new Date().getFullYear()} Ride Culture Decals — built for riders. Bike shots via Pexels.
          </p>
        </div>
      </footer>

      {/* ============ product modal ============ */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-panel/70 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="grid max-h-[90vh] w-full max-w-4xl overflow-y-auto border-2 border-ink bg-cream shadow-[12px_12px_0_0_#f04e12] md:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-paper">
              <img src={selected.image} alt={selected.title} className="h-full max-h-[46vh] w-full object-cover md:max-h-[90vh]" />
              <span className="absolute left-3 top-3 bg-panel px-2.5 py-1 font-display text-[11px] uppercase tracking-widest text-light">
                {categorize(selected.title)}
              </span>
            </div>
            <div className="flex flex-col gap-5 p-7 md:p-9">
              <div className="flex items-start justify-between gap-4">
                <h2 className="font-display text-3xl uppercase leading-tight md:text-4xl">{selected.title}</h2>
                <button
                  onClick={() => setSelected(null)}
                  aria-label="Close"
                  className="grid h-9 w-9 shrink-0 place-items-center border-2 border-ink transition hover:bg-panel hover:text-light"
                >
                  <IconX className="h-4 w-4" />
                </button>
              </div>
              <p className="font-display text-4xl text-flame">${selected.price}</p>
              {selected.description && (
                <p className="text-sm font-medium leading-relaxed text-ink/70">{selected.description}</p>
              )}
              {selected.variants.length > 0 && (
                <div>
                  <p className="mb-2 text-xs font-black uppercase tracking-widest text-ink/50">Options</p>
                  <div className="flex flex-wrap gap-2">
                    {selected.variants.map((v) => (
                      <span key={v} className="border-2 border-ink/20 bg-paper px-3 py-1 text-xs font-bold uppercase tracking-wider">
                        {v}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              <div className="mt-auto flex flex-col gap-3 pt-2">
                <button
                  onClick={() => { addToCart(selected); setSelected(null); }}
                  className="inline-flex items-center justify-center gap-3 border-2 border-ink bg-panel px-6 py-4 font-display text-sm uppercase tracking-widest text-light transition hover:bg-flame"
                >
                  <IconCart className="h-4 w-4" /> Add to cart
                </button>
                <a
                  href={`${STORE_URL}/products/${selected.handle}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 border-2 border-ink px-6 py-4 font-display text-sm uppercase tracking-widest transition hover:bg-paper"
                >
                  Buy on the store <IconArrow />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============ cart drawer ============ */}
      <div
        className={`fixed inset-0 z-50 bg-panel/60 backdrop-blur-sm transition-opacity duration-300 ${cartOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={() => setCartOpen(false)}
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l-2 border-ink bg-cream transition-transform duration-300 ${cartOpen ? 'translate-x-0' : 'translate-x-full'}`}
        aria-label="Shopping cart"
      >
        <div className="flex items-center justify-between border-b-2 border-ink bg-paper px-6 py-4">
          <p className="font-display text-2xl uppercase">
            Cart <span className="text-flame">/{cartCount}</span>
          </p>
          <button
            onClick={() => setCartOpen(false)}
            aria-label="Close cart"
            className="grid h-9 w-9 place-items-center border-2 border-ink transition hover:bg-panel hover:text-light"
          >
            <IconX className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <IconCart className="h-12 w-12 text-ink/25" />
              <p className="font-display text-2xl uppercase">Cart’s empty</p>
              <button
                onClick={() => { setCartOpen(false); goCatalog(); }}
                className="border-2 border-ink bg-panel px-5 py-2.5 font-display text-xs uppercase tracking-widest text-light transition hover:bg-flame"
              >
                Hit the catalog
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {cart.map((i) => (
                <li key={i.id} className="flex gap-4 border-2 border-ink/15 bg-[#141414] p-3">
                  <img src={i.image} alt={i.title} className="h-20 w-20 shrink-0 border border-ink/20 object-cover" />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <p className="line-clamp-2 font-display text-sm uppercase leading-snug">{i.title}</p>
                    <p className="mt-0.5 font-display text-flame">${(i.price * i.qty).toFixed(2)}</p>
                    <div className="mt-auto flex items-center gap-2">
                      <button onClick={() => setQty(i.id, i.qty - 1)} aria-label="Decrease" className="grid h-7 w-7 place-items-center border-2 border-ink/30 font-black transition hover:border-ink hover:bg-panel hover:text-light">−</button>
                      <span className="w-6 text-center font-black">{i.qty}</span>
                      <button onClick={() => setQty(i.id, i.qty + 1)} aria-label="Increase" className="grid h-7 w-7 place-items-center border-2 border-ink/30 font-black transition hover:border-ink hover:bg-panel hover:text-light">+</button>
                      <button onClick={() => setQty(i.id, 0)} className="ml-auto text-[11px] font-black uppercase tracking-widest text-ember underline">
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t-2 border-ink bg-paper px-6 py-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-widest text-ink/60">Subtotal</span>
              <span className="font-display text-3xl">${cartTotal.toFixed(2)}</span>
            </div>
            <a
              href={STORE_URL}
              target="_blank"
              rel="noreferrer"
              className="group flex w-full items-center justify-center gap-3 border-2 border-ink bg-flame px-6 py-4 font-display text-sm uppercase tracking-widest text-light transition hover:bg-panel"
            >
              Checkout on Shopify <IconArrow className="transition group-hover:translate-x-1" />
            </a>
            <p className="mt-3 text-center text-[11px] font-semibold uppercase tracking-widest text-ink/50">
              Payment is completed on the official store
            </p>
          </div>
        )}
      </aside>

      {/* ============ account modal ============ */}
      {accountOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-panel/70 p-4 backdrop-blur-sm"
          onClick={() => setAccountOpen(false)}
        >
          <div
            className="w-full max-w-sm border-2 border-ink bg-cream p-8 shadow-[10px_10px_0_0_#f04e12]"
            onClick={(e) => e.stopPropagation()}
          >
            {accountDone ? (
              <div className="flex flex-col items-center gap-4 text-center">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-flame text-light">
                  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 6" /></svg>
                </span>
                <p className="font-display text-3xl uppercase">Welcome in!</p>
                <p className="text-sm font-semibold uppercase tracking-widest text-ink/60">
                  Your cart on this page stays right here. Checkout happens on the official Shopify store.
                </p>
                <button
                  onClick={() => setAccountOpen(false)}
                  className="border-2 border-ink bg-panel px-6 py-3 font-display text-xs uppercase tracking-widest text-light transition hover:bg-flame"
                >
                  Back to the shop
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setAccountDone(true);
                }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between">
                  <p className="font-display text-3xl uppercase">Account</p>
                  <button
                    type="button"
                    onClick={() => setAccountOpen(false)}
                    aria-label="Close"
                    className="grid h-9 w-9 place-items-center border-2 border-ink transition hover:bg-panel hover:text-light"
                  >
                    <IconX className="h-4 w-4" />
                  </button>
                </div>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-black uppercase tracking-widest text-ink/60">Email</span>
                  <input required type="email" placeholder="you@trail.com" className={inputCls} />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-black uppercase tracking-widest text-ink/60">Password</span>
                  <input required type="password" placeholder="••••••••" className={inputCls} />
                </label>
                <button
                  type="submit"
                  className="w-full border-2 border-ink bg-panel px-6 py-4 font-display text-sm uppercase tracking-widest text-light transition hover:bg-flame"
                >
                  Sign in
                </button>
                <p className="text-center text-[11px] font-semibold uppercase tracking-widest text-ink/50">
                  Demo login — real accounts live on the Shopify store
                </p>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ============ toast ============ */}
      {toast && (
        <div
          key={toast.id}
          className="fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-3 border-2 border-ink bg-panel px-5 py-3 text-light shadow-[6px_6px_0_0_#f04e12]"
        >
          <span className="grid h-6 w-6 place-items-center rounded-full bg-flame">
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 6" /></svg>
          </span>
          <span className="font-display text-sm uppercase tracking-wider">{toast.msg}</span>
          <button onClick={() => setCartOpen(true)} className="ml-2 text-xs font-black uppercase tracking-widest text-flame underline">
            View cart
          </button>
        </div>
      )}
    </div>
  );
}

import React, { useMemo, useState, useEffect } from "react";

// --- Mock data ---
const PRODUCTS = [
  {
    id: "imperial-blanco-croco",
    name: "Imperial Blanco Croco (Base Alpaca)",
    price: 30000,
    previousPrice: null,
    category: "Imperial",
    // royalty‑free placeholder
    image:
      "https://images.unsplash.com/photo-1558389874-18f913f3e629?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "torpedo-croco-bronce",
    name: "Mate Torpedo Croco con Bolitas de Bronce",
    price: 25000,
    previousPrice: 29760,
    category: "Torpedo",
    image:
      "https://images.unsplash.com/photo-1602524819301-bdef88f36041?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "camionero-rosa",
    name: "Mate camionero rosa",
    price: 30000,
    previousPrice: null,
    category: "Camionero",
    image:
      "https://images.unsplash.com/photo-1603296753311-2a1a616d9f85?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "imperial-madera",
    name: "Imperial madera y alpaca",
    price: 38000,
    previousPrice: 42000,
    category: "Imperial",
    image:
      "https://images.unsplash.com/photo-1615485733449-47a8cbc9f248?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "torpedo-tradicional",
    name: "Torpedo tradicional",
    price: 22000,
    previousPrice: null,
    category: "Torpedo",
    image:
      "https://images.unsplash.com/photo-1514512364185-4c2b2b21c0cc?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "camionero-negro",
    name: "Camionero negro",
    price: 31000,
    previousPrice: 34000,
    category: "Camionero",
    image:
      "https://images.unsplash.com/photo-1610384104074-4f2a75c9c4cf?q=80&w=1200&auto=format&fit=crop",
  },
];

const CATEGORIES = ["Todos", "Imperial", "Torpedo", "Camionero"];

const peso = (v) =>
  v.toLocaleString("es-AR", { style: "currency", currency: "ARS" });

function getCartCount() {
  try {
    const raw = localStorage.getItem("mc_cart");
    if (!raw) return 0;
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr.reduce((a, i) => a + (i.qty || 0), 0) : 0;
  } catch {
    return 0;
  }
}

export default function Home() {
  const [category, setCategory] = useState("Todos");
  const [query, setQuery] = useState("");
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => setCartCount(getCartCount()), []);

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const byCat = category === "Todos" || p.category === category;
      const byText = p.name.toLowerCase().includes(query.toLowerCase());
      return byCat && byText;
    });
  }, [category, query]);

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-neutral-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <a href="#/" className="flex items-center gap-2">
              <span className="text-2xl font-black tracking-tight">
                <span className="text-neutral-900">MAT</span>
                <span className="text-neutral-900">É</span>
                <span className="text-neutral-900">CITO</span>
              </span>
            </a>

            {/* Nav */}
            <nav className="hidden md:flex items-center gap-6 text-sm">
              <a href="#/" className="hover:text-neutral-700">
                Home
              </a>

              <div className="relative group">
                <button className="inline-flex items-center gap-1 hover:text-neutral-700">
                  Productos
                  <svg
                    viewBox="0 0 20 20"
                    className="h-4 w-4 opacity-70"
                    fill="currentColor"
                  >
                    <path d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" />
                  </svg>
                </button>
                <div className="absolute left-0 mt-2 hidden w-44 rounded-xl border border-neutral-200 bg-white p-2 shadow-xl group-hover:block">
                  {CATEGORIES.slice(1).map((c) => (
                    <button
                      key={c}
                      onClick={() => setCategory(c)}
                      className="w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-neutral-50"
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </nav>

            {/* Right icons */}
            <div className="flex items-center gap-4">
              {/* Search */}
              <div className="hidden sm:block">
                <input
                  className="w-56 rounded-xl border border-neutral-300 bg-white px-3 py-2 text-sm outline-none ring-0 focus:border-neutral-400"
                  placeholder="Buscar…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>

              {/* Cart */}
              <a
                href="#/carrito"
                className="relative inline-flex items-center justify-center rounded-xl border border-neutral-300 p-2 hover:bg-neutral-50"
                title="Carrito"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                  <path d="M3 3h2l.4 2M7 13h9l3-8H6.4M7 13L5.4 5M7 13l-2 9m12-9 2 9M9 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm8 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 rounded-full bg-neutral-900 px-2 text-[10px] font-bold leading-5 text-white">
                    {cartCount}
                  </span>
                )}
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="border-b border-neutral-200 bg-neutral-100/70">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-2 sm:items-center">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-neutral-200 shadow-sm sm:aspect-[5/3]">
              <img
                src="https://images.unsplash.com/photo-1617985177304-86e70b72b433?q=80&w=1600&auto=format&fit=crop"
                alt="mates"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="flex items-center">
              <h1 className="text-4xl font-semibold tracking-tight text-neutral-800 sm:text-5xl">
                Cada mate es único.
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* Filters row (mobile) */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mt-6 flex flex-col items-start gap-3 sm:hidden">
          <input
            className="w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 text-sm"
            placeholder="Buscar…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 text-sm"
          >
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Product grid */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-end justify-between pt-8">
          <div>
            <h2 className="text-2xl font-semibold">Nuestros Productos</h2>
            <p className="mt-1 text-sm text-neutral-500">Filtrá por categoría o buscá por nombre.</p>
          </div>
          <button
            onClick={() => {
              setCategory("Todos");
              setQuery("");
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 px-3 py-2 text-sm hover:bg-neutral-50"
          >
            Ver todos
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
              <path d="M7.293 14.707a1 1 0 0 1 0-1.414L9.586 11 7.293 8.707a1 1 0 1 1 1.414-1.414L12.414 11l-3.707 3.707a1 1 0 0 1-1.414 0z" />
            </svg>
          </button>
        </div>

        {/* Category chips */}
        <div className="mt-4 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-4 py-1.5 text-sm border transition ${{
                true: "bg-neutral-900 text-white border-neutral-900",
                false: "bg-white text-neutral-700 border-neutral-300 hover:bg-neutral-50",
              }[String(category === c)]}`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <a
              key={p.id}
              href={`#/producto/${p.id}`}
              className="group rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm transition hover:shadow-md"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-neutral-100">
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="px-1 pb-2 pt-3">
                <h3 className="line-clamp-2 text-sm font-medium text-neutral-800 group-hover:underline">
                  {p.name}
                </h3>
                <div className="mt-2 flex items-baseline gap-2">
                  {p.previousPrice && (
                    <span className="text-xs text-neutral-400 line-through">
                      {peso(p.previousPrice)}
                    </span>
                  )}
                  <span className="text-base font-semibold">{peso(p.price)}</span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Footer spacing */}
        <div className="h-16" />
      </section>

      <footer className="border-t border-neutral-200 bg-white py-8 text-center text-sm text-neutral-500">
        © {new Date().getFullYear()} Matecito. Hecho con ♥.
      </footer>
    </div>
  );
}

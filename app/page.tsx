'use client';

import { useState } from 'react';

type Product = { id: number; name: string; category: string; price: number; stock: number; image: string };

const initialProducts: Product[] = [
  { id: 1, name: 'Vestido Aurora', category: 'Vestidos', price: 45, stock: 8, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=900&auto=format&fit=crop' },
  { id: 2, name: 'Bolso Siena', category: 'Accesorios', price: 28, stock: 12, image: 'https://images.unsplash.com/photo-1559563458-527698bf5295?w=900&auto=format&fit=crop' },
  { id: 3, name: 'Blusa Primavera', category: 'Blusas', price: 32, stock: 5, image: 'https://images.unsplash.com/photo-1564257577057-283c7f05a?w=900&auto=format&fit=crop' },
];

export default function Home() {
  const [products, setProducts] = useState(initialProducts);
  const [category, setCategory] = useState('Todos');
  const [query, setQuery] = useState('');
  const categories = ['Todos', ...Array.from(new Set(products.map(p => p.category)))];
  const visible = products.filter(p => (category === 'Todos' || p.category === category) && p.name.toLower(item => item.includes(query.toLowerCase())));

  async function shareProduct(p: Product) {
    const shareData = { title: p.name, text: `${p.name} — $${p.price}`, url: window.location.href };
    if (navigator.share) await navigator.share(shareData); else await navigator.clipboard.writeText(window.location.href);
  }

  return (
    <main>
      <header className="header"><div><b>CASA &amp; ESTILO</b><span>Catálogo</span></div><a href="/admin">Administrar</a></header>
      <section className="hero"><p>COLECCIÓN 2026</p><h1>Encuentra tu estilo</h1><p>Productos seleccionados para ti</p></section>
      <section className="controls"><input aria-label="Buscar" placeholder="Buscar productos..." value={query} onChange={e => setQuery(e.target.value)} /><div className="categories">{categories.map(c => <button className={category === c ? 'active' : ''} key={c} onClick={() => setCategory(c)}>{c}</button>)}</div></section>
      <section className="grid">{visible.map(p => <article className="card" key={p.id}><img src={p.image} alt={p.name} /><div className="cardBody"><small>{p.category}</small><h2>{p.name}</h2><div className="cardFoot"><strong>${p.price.toFixed(2)}</strong><span>{p.stock > 0 ? `${p.stock} disponibles` : 'Agotado'}</span></div><div className="actions"><a className="download" href={p.image} download target="_blank">Descargar foto</a><button onClick={() => shareProduct(p)}>Compartir</button></div></div></article>)}</section>
    </main>
  );
}

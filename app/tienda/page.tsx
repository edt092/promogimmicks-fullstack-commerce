import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import TiendaGrid from '@/components/TiendaGrid';
import GoldenShimmerText from '@/components/GoldenShimmerText';
import categoriesData from '@/data/categories.json';
import { SITE_URL } from '@/lib/site';

import { products as productsData, toCardData, type Product } from '@/lib/catalog';

// Primer lote del grid interactivo, renderizado en el servidor.
const initialProducts = productsData.slice(0, 20).map((p) => ({ ...toCardData(p), descripcion_corta: p.descripcion_corta }));

const productsByCategory = productsData.reduce<Record<string, Product[]>>((acc, p) => {
  if (!acc[p.categoria_slug]) acc[p.categoria_slug] = [];
  acc[p.categoria_slug].push(p);
  return acc;
}, {});

export const metadata = {
  title: 'Tienda - Promocionales J&J | Productos Promocionales',
  description: 'Explora nuestro catálogo completo de productos promocionales. Artículos de escritura, drinkware, tecnología, textil y más.',
  alternates: {
    canonical: `${SITE_URL}/tienda/`,
  },
};

export default function TiendaPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navbar />

      {/* Hero Section Mejorado */}
      <section className="relative pt-24 md:pt-32 pb-16 md:pb-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 overflow-hidden">
        {/* Decoración de fondo */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            {/* Título */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight">
              Catálogo de Productos
              <span className="block text-amber-400 mt-2">Promocionales</span>
            </h1>

            {/* Descripción */}
            <p className="text-lg md:text-xl lg:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Encuentra el regalo corporativo perfecto para tu empresa.
              <span className="block mt-2 text-white/90">Personalización garantizada con tu logo.</span>
            </p>

            {/* 100% Personalizable con efecto dorado */}
            <GoldenShimmerText />
          </div>
        </div>

        {/* Wave decoration */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 0L60 8.33C120 16.7 240 33.3 360 41.7C480 50 600 50 720 45C840 40 960 30 1080 28.3C1200 26.7 1320 33.3 1380 36.7L1440 40V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z" fill="rgb(249, 250, 251)"/>
          </svg>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TiendaGrid initialProducts={initialProducts} totalCount={productsData.length} />
        </div>
      </section>

      {/* Catálogo completo por categoría — server-rendered para SEO */}
      <section className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-blue-900 mb-2">
            Catálogo completo de productos promocionales
          </h2>
          <p className="text-gray-500 mb-10 text-sm">
            {productsData.length} productos personalizables con tu logo — envíos a todo Ecuador
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {categoriesData.map((cat) => {
              const catProducts = productsByCategory[cat.slug] ?? [];
              if (catProducts.length === 0) return null;
              return (
                <div key={cat.slug}>
                  <Link
                    href={`/tienda/categoria/${cat.slug}/`}
                    className="font-semibold text-blue-900 hover:text-amber-600 transition-colors block mb-3 text-base"
                  >
                    {cat.name}{' '}
                    <span className="text-gray-400 font-normal text-sm">({catProducts.length})</span>
                  </Link>
                  <ul className="space-y-1">
                    {catProducts.map((product) => (
                      <li key={product.id}>
                        <Link
                          href={`/tienda/${product.slug}/`}
                          className="text-sm text-gray-600 hover:text-blue-700 hover:underline transition-colors"
                        >
                          {product.nombre}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

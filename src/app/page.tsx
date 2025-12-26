'use client';

import { useState, useMemo, useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HeroBanner } from '@/components/ecommerce/HeroBanner';
import { ProductCard } from '@/components/ecommerce/ProductCard';
import { CategoryFilter } from '@/components/ecommerce/CategoryFilter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useProductsStore } from '@/hooks/useProducts';
import { Category } from '@/types';
import { Search, Filter, BookOpen } from 'lucide-react';

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  
  const { products, loading, error, fetchProducts, getProductsByCategory, searchProducts, getFeaturedProducts } = useProductsStore();

  // Fetch products on mount
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Filter products based on category and search
  const filteredProducts = useMemo(() => {
    let filtered = products;

    // Filter by category
    if (activeCategory !== 'all') {
      filtered = getProductsByCategory(activeCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = searchProducts(searchQuery);
    }

    return filtered;
  }, [products, activeCategory, searchQuery, getProductsByCategory, searchProducts]);

  // Calculate product counts for each category
  const productCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: products.length,
      livre: products.filter(p => p.category === 'livre').length,
      papeterie: products.filter(p => p.category === 'papeterie').length,
      carnet: products.filter(p => p.category === 'carnet').length,
      stylo: products.filter(p => p.category === 'stylo').length,
    };
    return counts;
  }, [products]);

  const featuredProducts = useMemo(() => {
    return getFeaturedProducts();
  }, [products, getFeaturedProducts]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Chargement des produits...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-red-600 mb-4">Erreur</h1>
            <p className="text-gray-600 mb-4">{error}</p>
            <Button onClick={() => fetchProducts()}>
              Réessayer
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <HeroBanner />

        {/* Featured Products */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Nos Coups de Cœur
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Notre sélection d'incontournables pour les amoureux des livres et de la belle écriture
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <div className="text-center mt-12">
              <Button
                onClick={() => setActiveCategory('all')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8"
              >
                Voir Tous les Produits
              </Button>
            </div>
          </div>
        </section>

        {/* All Products Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Parcourir la Boutique
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Découvrez notre collection complète de livres, papeterie et matériel d'écriture
              </p>
            </div>

            {/* Search and Filters */}
            <div className="mb-8">
              <div className="flex flex-col lg:flex-row gap-4 items-center justify-between mb-6">
                {/* Search Bar */}
                <div className="relative w-full lg:w-96">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <Input
                    type="text"
                    placeholder="Rechercher des livres, auteurs, stylos..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 w-full"
                  />
                </div>

                {/* Mobile Filter Toggle */}
                <Button
                  variant="outline"
                  className="lg:hidden"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Filtres
                </Button>
              </div>

              {/* Category Filter */}
              <div className={`${showFilters ? 'block' : 'hidden'} lg:block`}>
                <CategoryFilter
                  activeCategory={activeCategory}
                  onCategoryChange={setActiveCategory}
                  productCounts={productCounts}
                />
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* No Products Found */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-xl text-gray-600 mb-4">
                  Aucun produit trouvé correspondant à vos critères.
                </p>
                <Button
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('all');
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Effacer les Filtres
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* Trust Indicators Section */}
        <section className="py-16 bg-gray-900 text-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="text-2xl" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Expertise Littéraire</h3>
                <p className="text-gray-400">
                  Plus de 40 ans d'expérience dans la sélection des meilleurs ouvrages
                </p>
              </div>
              
              <div>
                <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">💰</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Paiement Sécurisé</h3>
                <p className="text-gray-400">
                  Paiement à la livraison pour votre tranquillité d'esprit
                </p>
              </div>
              
              <div>
                <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🚚</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Livraison Rapide</h3>
                <p className="text-gray-400">
                  Livraison soignée dans toute la France en 2-3 jours ouvrés
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
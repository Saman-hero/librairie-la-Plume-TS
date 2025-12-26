'use client'; // <-- ajoute cette ligne EN HAUT

import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ProductCard } from '@/components/ecommerce/ProductCard';
import { CategoryFilter } from '@/components/ecommerce/CategoryFilter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useProductsStore } from '@/hooks/useProducts';
import { Category } from '@/types';
import { Search, Filter, Grid, List } from 'lucide-react';

export default function ShopPage() {

  const searchParams = useSearchParams();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  const { products, loading, error, fetchProducts, getProductsByCategory, searchProducts } = useProductsStore();

  // Set initial category from URL params
  useEffect(() => {
    const category = searchParams.get('category') as Category;
    if (category) {
      setActiveCategory(category);
    }
  }, [searchParams]);

  // Fetch products on mount
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Filter and sort products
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

    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'featured':
      default:
        filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    return filtered;
  }, [products, activeCategory, searchQuery, sortBy, getProductsByCategory, searchProducts]);

  // Calculate product counts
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
        {/* Page Header */}
        <div className="bg-gray-50 py-8">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Notre Boutique
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explorez notre sélection de livres français, papeterie artisanale et matériel d'écriture de qualité
              </p>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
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

              <div className="flex items-center space-x-4">
                {/* Sort Dropdown */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="featured">Coups de cœur</option>
                  <option value="price-low">Prix: Croissant</option>
                  <option value="price-high">Prix: Décroissant</option>
                  <option value="rating">Mieux notés</option>
                </select>

                {/* View Mode Toggle */}
                <div className="flex border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-gray-600'}`}
                  >
                    <Grid className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'text-gray-600'}`}
                  >
                    <List className="h-4 w-4" />
                  </button>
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

          {/* Results Count */}
          <div className="mb-6">
            <p className="text-gray-600">
              Affichage de {filteredProducts.length} sur {productCounts[activeCategory]} produits
              {activeCategory !== 'all' && <span> dans {activeCategory === 'livre' ? 'les livres' : 
                activeCategory === 'papeterie' ? 'la papeterie' :
                activeCategory === 'carnet' ? 'les carnets' : 'les stylos'}</span>}
            </p>
          </div>

          {/* Products Display */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="h-12 w-12 text-gray-400" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Aucun produit trouvé
              </h2>
              <p className="text-gray-600 mb-6">
                Essayez d'ajuster vos filtres ou termes de recherche
              </p>
              <div className="space-x-4">
                <Button
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('all');
                    setSortBy('featured');
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Effacer les Filtres
                </Button>
                <Link href="/">
                  <Button variant="outline">
                    Retour à l'Accueil
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <div className={
              viewMode === 'grid' 
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                : "space-y-6"
            }>
              {filteredProducts.map((product) => (
                viewMode === 'grid' ? (
                  <ProductCard key={product.id} product={product} />
                ) : (
                  // List view component
                  <Link key={product.id} href={`/product/${product.id}`}>
                    <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer">
                      <div className="flex items-center space-x-6">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-32 h-32 object-cover rounded-lg"
                        />
                        <div className="flex-grow">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                {product.name}
                              </h3>
                              {product.author && (
                                <p className="text-sm text-gray-600 mb-2">
                                  {product.author}
                                </p>
                              )}
                              <p className="text-gray-600 mb-3 line-clamp-2">
                                {product.description}
                              </p>
                              <div className="flex items-center space-x-4">
                                <span className="text-2xl font-bold text-gray-900">
                                  {product.price.toFixed(2)}€
                                </span>
                                {product.pages && (
                                  <span className="text-sm text-gray-500">
                                    {product.pages}p
                                  </span>
                                )}
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="flex items-center space-x-1 mb-2">
                                {Array.from({ length: 5 }, (_, i) => (
                                  <span
                                    key={i}
                                    className={`text-sm ${
                                      i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'
                                    }`}
                                  >
                                    ★
                                  </span>
                                ))}
                                <span className="text-sm text-gray-600 ml-1">
                                  ({product.rating})
                                </span>
                              </div>
                              {product.stock <= 5 && (
                                <p className="text-xs text-orange-600">
                                  Plus que {product.stock} exemplaires!
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                )
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
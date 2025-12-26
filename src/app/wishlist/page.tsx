'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ProductCard } from '@/components/ecommerce/ProductCard';
import { useWishlistStore } from '@/hooks/useWishlist';
import { sampleProducts } from '@/data/products';
import { Heart, ArrowLeft, ShoppingBag } from 'lucide-react';

export default function WishlistPage() {
  const { items, clearWishlist } = useWishlistStore();

  const wishlistProducts = useMemo(() => {
    return sampleProducts.filter(product => 
      items.some(item => item.productId === product.id)
    );
  }, [items]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow py-8">
        <div className="container mx-auto px-4">
          <div className="mb-6">
            <Link href="/" className="inline-flex items-center text-gray-600 hover:text-blue-600">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Continuer vos achats
            </Link>
          </div>

          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Heart className="h-8 w-8 text-red-500" />
              <h1 className="text-3xl font-bold text-gray-900">
                Mes Favoris
              </h1>
            </div>
            <p className="text-gray-600">
              {items.length === 0 
                ? 'Votre liste de favoris est vide. Commencez à ajouter les produits que vous aimez!'
                : `Vous avez ${items.length} ${items.length === 1 ? 'article' : 'articles'} dans vos favoris`
              }
            </p>
          </div>

          {items.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="h-12 w-12 text-gray-400" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Votre liste de favoris est vide
              </h2>
              <p className="text-gray-600 mb-6">
                Commencez à ajouter les produits que vous aimez pour les retrouver facilement.
              </p>
              <div className="space-x-4">
                <Link href="/">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg">
                    Continuer vos achats
                  </button>
                </Link>
                <Link href="/shop?category=livre">
                  <button className="border border-gray-300 hover:border-blue-600 text-gray-700 px-6 py-2 rounded-lg">
                    Parcourir les livres
                  </button>
                </Link>
              </div>
            </div>
          ) : (
            <div>
              {/* Wishlist Actions */}
              <div className="flex justify-between items-center mb-8">
                <p className="text-gray-600">
                  {items.length} {items.length === 1 ? 'article sauvegardé' : 'articles sauvegardés'}
                </p>
                <button
                  onClick={clearWishlist}
                  className="text-red-600 hover:text-red-700 text-sm font-medium"
                >
                  Vider la liste
                </button>
              </div>

              {/* Products Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {wishlistProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Continue Shopping Section */}
              <div className="mt-16 text-center bg-gray-50 rounded-lg p-8">
                <ShoppingBag className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  Prêt à faire du shopping?
                </h2>
                <p className="text-gray-600 mb-6">
                  Découvrez plus d'articles exceptionnels à moins de 50€
                </p>
                <div className="space-x-4">
                  <Link href="/shop">
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg">
                      Parcourir tous les produits
                    </button>
                  </Link>
                  <Link href="/cart">
                    <button className="border border-gray-300 hover:border-blue-600 text-gray-700 px-6 py-2 rounded-lg">
                      Voir le panier
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
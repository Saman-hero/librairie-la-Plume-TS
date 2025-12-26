'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ProductCard } from '@/components/ecommerce/ProductCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useProductsStore } from '@/hooks/useProducts';
import { useCartStore } from '@/hooks/useCart';
import { useWishlistDBStore } from '@/hooks/useWishlistDB';
import { Star, Heart, ShoppingCart, ArrowLeft, Shield, Truck, Clock, User, BookOpen } from 'lucide-react';

interface ProductPageProps {
  params: {
    id: string;
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  
  const { getProductById, products, loading, error, fetchProducts } = useProductsStore();
  const { addItem } = useCartStore();
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlistDBStore();

  const product = getProductById(params.id);

  // Fetch products if not loaded
  useEffect(() => {
    if (products.length === 0) {
      fetchProducts();
    }
  }, [products.length, fetchProducts]);

  const handleAddToCart = () => {
    if (product) {
      addItem(product, quantity);
    }
  };

  const handleToggleWishlist = async () => {
    if (!product) return;
    
    if (isInWishlist(product.id)) {
      await removeFromWishlist(product.id);
    } else {
      await addToWishlist(product.id);
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-5 w-5 ${
          i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
        }`}
      />
    ));
  };

  // Mock additional images for gallery
  const productImages = product ? [
    product.image,
    product.image,
    product.image,
    product.image,
  ] : [];

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Chargement du produit...</p>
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

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Produit Non Trouvé</h1>
            <Button onClick={() => router.push('/shop')}>
              Retour à la Boutique
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Breadcrumb */}
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-blue-600">Accueil</Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-blue-600">Boutique</Link>
            <span>/</span>
            <Link 
              href={`/shop?category=${product.category}`} 
              className="hover:text-blue-600 capitalize"
            >
              {product.category === 'livre' ? 'Livres' : 
               product.category === 'papeterie' ? 'Papeterie' :
               product.category === 'carnet' ? 'Carnets' : 'Stylos'}
            </Link>
            <span>/</span>
            <span className="text-gray-900">{product.name}</span>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative overflow-hidden rounded-lg bg-gray-100">
                <img
                  src={productImages[selectedImage]}
                  alt={product.name}
                  className="w-full h-96 object-cover"
                />
                
                {/* Badges */}
                <div className="absolute top-4 left-4 space-y-2">
                  <Badge variant="secondary" className="bg-black/70 text-white">
                    {product.category}
                  </Badge>
                  {product.featured && (
                    <Badge className="bg-blue-600 text-white">
                      Coup de cœur
                    </Badge>
                  )}
                </div>

                {/* Wishlist Button */}
                <Button
                  size="icon"
                  variant="ghost"
                  className="absolute top-4 right-4 bg-white/80 hover:bg-white rounded-full h-10 w-10"
                  onClick={handleToggleWishlist}
                >
                  <Heart
                    className={`h-5 w-5 ${
                      isInWishlist(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-700'
                    }`}
                  />
                </Button>
              </div>

              {/* Thumbnail Gallery */}
              <div className="grid grid-cols-4 gap-2">
                {productImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative overflow-hidden rounded-lg border-2 transition-colors ${
                      selectedImage === index 
                        ? 'border-blue-600' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-20 object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              {/* Product Title and Rating */}
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {product.name}
                </h1>
                
                {/* Author for books */}
                {product.author && (
                  <p className="text-lg text-gray-600 mb-3 flex items-center">
                    <User className="h-4 w-4 mr-2" />
                    {product.author}
                  </p>
                )}
                
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1">
                    {renderStars(product.rating)}
                  </div>
                  <span className="text-sm text-gray-600">
                    {product.rating} sur 5 étoiles
                  </span>
                  <span className="text-sm text-gray-500">
                    ({Math.floor(Math.random() * 100) + 20} avis)
                  </span>
                </div>
              </div>

              {/* Price */}
              <div className="flex items-center space-x-4">
                <span className="text-4xl font-bold text-gray-900">
                  {product.price.toFixed(2)}€
                </span>
                {product.pages && (
                  <span className="text-sm text-gray-500">
                    {product.pages} pages
                  </span>
                )}
                {product.isbn && (
                  <span className="text-xs text-gray-500">
                    ISBN: {product.isbn}
                  </span>
                )}
              </div>

              <Separator />

              {/* Description */}
              <div>
                <h3 className="text-lg font-semibold mb-2">Description</h3>
                <p className="text-gray-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Additional book info */}
              {product.publisher && (
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-semibold">Éditeur:</span>
                    <p className="text-gray-600">{product.publisher}</p>
                  </div>
                  {product.pages && (
                    <div>
                      <span className="font-semibold">Pages:</span>
                      <p className="text-gray-600">{product.pages}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Stock Status */}
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${
                  product.stock > 10 ? 'bg-green-500' : 'bg-orange-500'
                }`} />
                <span className="text-sm">
                  {product.stock > 10 
                    ? 'En stock - Prêt à expédier'
                    : `Plus que ${product.stock} exemplaires en stock!`
                  }
                </span>
              </div>

              {/* Quantity and Add to Cart */}
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <label className="text-sm font-medium">Quantité:</label>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                    >
                      -
                    </Button>
                    <span className="w-12 text-center font-medium">
                      {quantity}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      disabled={quantity >= product.stock}
                    >
                      +
                    </Button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    onClick={handleAddToCart}
                    className="bg-blue-600 hover:bg-blue-700 text-white flex-1"
                    disabled={product.stock === 0}
                  >
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    {product.stock === 0 ? 'Rupture de Stock' : 'Ajouter au Panier'}
                  </Button>
                  
                  <Button
                    variant="outline"
                    onClick={handleToggleWishlist}
                    className="flex-1"
                  >
                    <Heart className={`h-5 w-5 mr-2 ${
                      isInWishlist(product.id) ? 'fill-red-500 text-red-500' : ''
                    }`} />
                    {isInWishlist(product.id) ? 'Retirer des Favoris' : 'Ajouter aux Favoris'}
                  </Button>
                </div>
              </div>

              <Separator />

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center space-x-3">
                  <Shield className="h-8 w-8 text-blue-600" />
                  <div>
                    <p className="font-semibold">Paiement Sécurisé</p>
                    <p className="text-sm text-gray-600">À la livraison</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Truck className="h-8 w-8 text-blue-600" />
                  <div>
                    <p className="font-semibold">Livraison Offerte</p>
                    <p className="text-sm text-gray-600">Dès 25€ d'achat</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Clock className="h-8 w-8 text-blue-600" />
                  <div>
                    <p className="font-semibold">Livraison Rapide</p>
                    <p className="text-sm text-gray-600">2-3 jours ouvrés</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">
                {product.category === 'livre' ? 'Livres similaires' :
                 product.category === 'papeterie' ? 'Articles de papeterie similaires' :
                 product.category === 'carnet' ? 'Carnets similaires' : 'Stylos similaires'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((relatedProduct) => (
                  <ProductCard key={relatedProduct.id} product={relatedProduct} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
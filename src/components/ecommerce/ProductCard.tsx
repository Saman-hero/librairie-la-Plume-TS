'use client';

import Link from 'next/link';
import { Star, Heart, ShoppingCart, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Product } from '@/types';
import { useCartStore } from '@/hooks/useCart';
import { useWishlistStore } from '@/hooks/useWishlist';

interface ProductCardProps {
  product: Product;
  showAddToCart?: boolean;
}

export function ProductCard({ product, showAddToCart = true }: ProductCardProps) {
  const { addItem } = useCartStore();
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlistStore();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product.id);
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <Link href={`/product/${product.id}`}>
      <Card className="group hover:shadow-lg transition-shadow duration-300 cursor-pointer">
        <CardContent className="p-0">
          {/* Product Image */}
          <div className="relative overflow-hidden rounded-t-lg">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            
            {/* Wishlist Button */}
            <Button
              size="icon"
              variant="ghost"
              className="absolute top-2 right-2 bg-white/80 hover:bg-white text-gray-700 hover:text-red-500 rounded-full h-8 w-8"
              onClick={handleToggleWishlist}
            >
              <Heart
                className={`h-4 w-4 ${
                  isInWishlist(product.id) ? 'fill-red-500 text-red-500' : ''
                }`}
              />
            </Button>

            {/* Category Badge */}
            <Badge
              variant="secondary"
              className="absolute top-2 left-2 bg-black/70 text-white"
            >
              {product.category}
            </Badge>

            {/* Featured Badge */}
            {product.featured && (
              <Badge
                variant="secondary"
                className="absolute bottom-2 left-2 bg-blue-600 text-white"
              >
                Coup de cœur
              </Badge>
            )}
          </div>

          {/* Product Info */}
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
              {product.name}
            </h3>
            
            {/* Author for books */}
            {product.author && (
              <p className="text-sm text-gray-600 mb-2 flex items-center">
                <User className="h-3 w-3 mr-1" />
                {product.author}
              </p>
            )}
            
            <p className="text-sm text-gray-600 mb-3 line-clamp-2">
              {product.description}
            </p>

            {/* Rating */}
            <div className="flex items-center space-x-1 mb-3">
              {renderStars(product.rating)}
              <span className="text-sm text-gray-600 ml-1">({product.rating})</span>
            </div>

            {/* Price and Add to Cart */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-2xl font-bold text-gray-900">
                  {product.price.toFixed(2)}€
                </span>
                {product.pages && (
                  <span className="text-xs text-gray-500">
                    {product.pages}p
                  </span>
                )}
              </div>

              {showAddToCart && (
                <Button
                  size="sm"
                  onClick={handleAddToCart}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                  disabled={product.stock === 0}
                >
                  <ShoppingCart className="h-4 w-4 mr-1" />
                  {product.stock === 0 ? 'Rupture' : 'Ajouter'}
                </Button>
              )}
            </div>

            {/* Stock Info */}
            {product.stock <= 5 && product.stock > 0 && (
              <p className="text-xs text-orange-600 mt-2">
                Plus que {product.stock} exemplaires en stock!
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
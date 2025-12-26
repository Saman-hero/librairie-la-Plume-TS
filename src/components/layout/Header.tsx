'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, ShoppingCart, Heart, Menu, X, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useCartStore } from '@/hooks/useCart';
import { useWishlistStore } from '@/hooks/useWishlist';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { getTotalItems } = useCartStore();
  const { items } = useWishlistStore();

  const cartItemsCount = getTotalItems();
  const wishlistCount = items.length;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-gray-900">
            Librairie<span className="text-blue-600">La Plume</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors">
              Accueil
            </Link>
            <Link href="/shop" className="text-gray-700 hover:text-blue-600 transition-colors">
              Boutique
            </Link>
            <Link href="/shop?category=livre" className="text-gray-700 hover:text-blue-600 transition-colors">
              Livres
            </Link>
            <Link href="/shop?category=papeterie" className="text-gray-700 hover:text-blue-600 transition-colors">
              Papeterie
            </Link>
            <Link href="/shop?category=carnet" className="text-gray-700 hover:text-blue-600 transition-colors">
              Carnets
            </Link>
            <Link href="/shop?category=stylo" className="text-gray-700 hover:text-blue-600 transition-colors">
              Stylos
            </Link>
          </nav>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center space-x-2">
            <Input
              type="text"
              placeholder="Rechercher des livres, stylos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-64"
            />
            <Button type="submit" size="icon" variant="ghost">
              <Search className="h-5 w-5" />
            </Button>
          </form>

          {/* Action Icons */}
          <div className="flex items-center space-x-4">
            <Link href="/wishlist" className="relative">
              <Button size="icon" variant="ghost">
                <Heart className="h-5 w-5" />
              </Button>
              {wishlistCount > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                  {wishlistCount}
                </Badge>
              )}
            </Link>

            <Link href="/cart" className="relative">
              <Button size="icon" variant="ghost">
                <ShoppingCart className="h-5 w-5" />
              </Button>
              {cartItemsCount > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                  {cartItemsCount}
                </Badge>
              )}
            </Link>

            <Button size="icon" variant="ghost">
              <User className="h-5 w-5" />
            </Button>

            {/* Mobile Menu Toggle */}
            <Button
              size="icon"
              variant="ghost"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors">
                Accueil
              </Link>
              <Link href="/shop" className="text-gray-700 hover:text-blue-600 transition-colors">
                Boutique
              </Link>
              <Link href="/shop?category=livre" className="text-gray-700 hover:text-blue-600 transition-colors">
                Livres
              </Link>
              <Link href="/shop?category=papeterie" className="text-gray-700 hover:text-blue-600 transition-colors">
                Papeterie
              </Link>
              <Link href="/shop?category=carnet" className="text-gray-700 hover:text-blue-600 transition-colors">
                Carnets
              </Link>
              <Link href="/shop?category=stylo" className="text-gray-700 hover:text-blue-600 transition-colors">
                Stylos
              </Link>
            </nav>

            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="mt-4">
              <Input
                type="text"
                placeholder="Rechercher des livres, stylos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </form>
          </div>
        )}
      </div>
    </header>
  );
}
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useCartStore } from '@/hooks/useCart';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from 'lucide-react';

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, getTotalPrice } = useCartStore();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const subtotal = getTotalPrice();
  const shipping = subtotal >= 25 ? 0 : 4.90;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    setIsCheckingOut(true);
    // Store cart data in localStorage for checkout page
    localStorage.setItem('checkoutData', JSON.stringify({
      items,
      subtotal,
      shipping,
      total
    }));
    // Navigate to checkout
    window.location.href = '/checkout';
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center space-y-6">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
              <ShoppingBag className="h-12 w-12 text-gray-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                Votre panier est vide
              </h1>
              <p className="text-gray-600 mb-6">
                Il semble que vous n'ayez pas encore ajouté d'articles à votre panier.
              </p>
              <Link href="/">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  Continuer vos achats
                </Button>
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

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

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-gray-900">
                  Votre Panier ({items.length} articles)
                </h1>
                <Button
                  variant="outline"
                  onClick={clearCart}
                  className="text-red-600 hover:text-red-700"
                >
                  Vider le panier
                </Button>
              </div>

              {items.map((item) => (
                <div key={item.product.id} className="bg-white border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center space-x-4">
                    {/* Product Image */}
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />

                    {/* Product Details */}
                    <div className="flex-grow">
                      <Link 
                        href={`/product/${item.product.id}`}
                        className="text-lg font-semibold text-gray-900 hover:text-blue-600"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-sm text-gray-600 capitalize">
                        {item.product.category === 'livre' ? 'Livre' :
                         item.product.category === 'papeterie' ? 'Papeterie' :
                         item.product.category === 'carnet' ? 'Carnet' : 'Stylo'}
                      </p>
                      {item.product.author && (
                        <p className="text-sm text-gray-500">
                          {item.product.author}
                        </p>
                      )}
                      <p className="text-sm text-gray-500">
                        {item.product.price.toFixed(2)}€ l'unité
                      </p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center space-x-2">
                      <Button
                        size="icon"
                        variant="outline"
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="w-8 text-center font-medium">
                        {item.quantity}
                      </span>
                      <Button
                        size="icon"
                        variant="outline"
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        disabled={item.quantity >= item.product.stock}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>

                    {/* Item Total */}
                    <div className="text-right">
                      <p className="text-lg font-semibold text-gray-900">
                        {(item.product.price * item.quantity).toFixed(2)}€
                      </p>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => removeItem(item.product.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 rounded-lg p-6 sticky top-4">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Récapitulatif de la commande
                </h2>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Sous-total</span>
                    <span>{subtotal.toFixed(2)}€</span>
                  </div>
                  
                  <div className="flex justify-between text-gray-600">
                    <span>Livraison</span>
                    <span>
                      {shipping === 0 ? 'GRATUITE' : `${shipping.toFixed(2)}€`}
                    </span>
                  </div>

                  {subtotal < 25 && (
                    <p className="text-sm text-green-600">
                      Ajoutez {(25 - subtotal).toFixed(2)}€ pour la livraison gratuite!
                    </p>
                  )}

                  <Separator />

                  <div className="flex justify-between text-lg font-bold text-gray-900">
                    <span>Total</span>
                    <span>{total.toFixed(2)}€</span>
                  </div>
                </div>

                {/* Promo Code */}
                <div className="mb-6">
                  <Label htmlFor="promo" className="text-sm font-medium">
                    Code promotionnel
                  </Label>
                  <div className="flex space-x-2 mt-1">
                    <Input
                      id="promo"
                      placeholder="Entrer le code"
                      className="flex-grow"
                    />
                    <Button variant="outline">
                      Appliquer
                    </Button>
                  </div>
                </div>

                {/* Checkout Button */}
                <Button
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                >
                  {isCheckingOut ? 'Traitement...' : 'Passer la commande'}
                </Button>

                {/* Security Badge */}
                <div className="mt-4 text-center">
                  <div className="inline-flex items-center space-x-2 text-sm text-gray-600">
                    <span>🔒</span>
                    <span>Checkout sécurisé</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Paiement à la livraison disponible
                  </p>
                </div>

                {/* Accepted Payment */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <p className="text-sm font-medium text-gray-700 mb-2">
                    Mode de paiement
                  </p>
                  <div className="bg-green-100 text-green-800 px-3 py-2 rounded text-sm text-center">
                    Paiement à la livraison (COD)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
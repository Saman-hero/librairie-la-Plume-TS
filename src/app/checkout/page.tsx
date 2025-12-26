'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useCartStore } from '@/hooks/useCart';
import { useOrderStore } from '@/hooks/useOrders';
import { ArrowLeft, Shield, Truck, CheckCircle } from 'lucide-react';

interface CheckoutData {
  items: any[];
  subtotal: number;
  shipping: number;
  total: number;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clearCart } = useCartStore();
  const { addOrder } = useOrderStore();
  
  const [checkoutData, setCheckoutData] = useState<CheckoutData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState('');

  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    address: '',
    city: '',
    notes: ''
  });

  useEffect(() => {
    // Load checkout data from localStorage
    const data = localStorage.getItem('checkoutData');
    if (data) {
      setCheckoutData(JSON.parse(data));
    } else {
      // Redirect to cart if no checkout data
      router.push('/cart');
    }
  }, [router]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!checkoutData) return;

    setIsSubmitting(true);

    try {
      // Create order
      const order = addOrder({
        customerName: formData.customerName,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        items: checkoutData.items,
        total: checkoutData.total,
        status: 'pending'
      });

      setOrderId(order.id);

      // Send to WhatsApp
      const whatsappMessage = `Nouvelle commande! 🛒%0A%0AClient: ${formData.customerName}%0ATéléphone: ${formData.phone}%0AAdresse: ${formData.address}, ${formData.city}%0A%0AArticles:%0A${checkoutData.items.map((item: any) => 
        `• ${item.product.name} x${item.quantity} - ${(item.product.price * item.quantity).toFixed(2)}€`
      ).join('%0A')}%0A%0ATotal: ${checkoutData.total.toFixed(2)}€`;

      const whatsappUrl = `https://wa.me/15551234567?text=${whatsappMessage}`;
      
      // Open WhatsApp in a new tab
      window.open(whatsappUrl, '_blank');

      // Clear cart and localStorage
      clearCart();
      localStorage.removeItem('checkoutData');

      // Show success message
      setOrderComplete(true);
    } catch (error) {
      console.error('Error processing order:', error);
      alert('Une erreur est survenue lors du traitement de votre commande. Veuillez réessayer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (orderComplete) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center space-y-6 max-w-md">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Commande Confirmée!
              </h1>
              <p className="text-gray-600 mb-2">
                Merci pour votre commande. Nous avons bien reçu votre demande et vous contacterons prochainement.
              </p>
              <p className="text-sm text-gray-500 mb-6">
                Numéro de commande: {orderId}
              </p>
              <div className="space-y-3">
                <p className="text-sm text-gray-600">
                  📱 Un message WhatsApp a été envoyé avec les détails de votre commande
                </p>
                <p className="text-sm text-gray-600">
                  💰 Paiement à la livraison
                </p>
                <p className="text-sm text-gray-600">
                  🚚 Votre commande sera livrée dans 2-3 jours ouvrés
                </p>
              </div>
            </div>
            <div className="space-y-3">
              <Link href="/">
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Continuer vos achats
                </Button>
              </Link>
              <Link href="/orders">
                <Button variant="outline" className="w-full">
                  Voir mes commandes
                </Button>
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!checkoutData) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Chargement...</h1>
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
            <Link href="/cart" className="inline-flex items-center text-gray-600 hover:text-blue-600">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour au panier
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h1 className="text-2xl font-bold text-gray-900 mb-6">
                  Finaliser la commande
                </h1>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Customer Information */}
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">
                      Informations client
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="customerName">Nom complet *</Label>
                        <Input
                          id="customerName"
                          name="customerName"
                          type="text"
                          required
                          value={formData.customerName}
                          onChange={handleInputChange}
                          placeholder="Jean Dupont"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Numéro de téléphone *</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+33 6 12 34 56 78"
                        />
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Delivery Address */}
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">
                      Adresse de livraison
                    </h2>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="address">Adresse *</Label>
                        <Input
                          id="address"
                          name="address"
                          type="text"
                          required
                          value={formData.address}
                          onChange={handleInputChange}
                          placeholder="15 Rue de la Liberté, Apt 4B"
                        />
                      </div>
                      <div>
                        <Label htmlFor="city">Ville *</Label>
                        <Input
                          id="city"
                          name="city"
                          type="text"
                          required
                          value={formData.city}
                          onChange={handleInputChange}
                          placeholder="75001 Paris"
                        />
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Order Notes */}
                  <div>
                    <Label htmlFor="notes">Notes de commande (Optionnel)</Label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={3}
                      className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Instructions spéciales pour la livraison..."
                      value={formData.notes}
                      onChange={handleInputChange}
                    />
                  </div>

                  {/* Payment Method */}
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">
                      Mode de paiement
                    </h2>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                          <span className="text-white font-bold">💰</span>
                        </div>
                        <div>
                          <p className="font-semibold text-green-800">Paiement à la livraison</p>
                          <p className="text-sm text-green-600">
                            Payez lorsque vous recevez votre commande. Aucun paiement anticipé requis.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3"
                  >
                    {isSubmitting ? 'Traitement de la commande...' : 'Passer la commande'}
                  </Button>
                </form>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 rounded-lg p-6 sticky top-4">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Récapitulatif de la commande
                </h2>

                {/* Order Items */}
                <div className="space-y-3 mb-6">
                  {checkoutData.items.map((item: any) => (
                    <div key={item.product.id} className="flex items-center space-x-3">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-12 h-12 object-cover rounded"
                      />
                      <div className="flex-grow">
                        <p className="text-sm font-medium text-gray-900">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-gray-600">
                          Qté: {item.quantity} × {item.product.price.toFixed(2)}€
                        </p>
                      </div>
                      <span className="text-sm font-medium">
                        {(item.product.price * item.quantity).toFixed(2)}€
                      </span>
                    </div>
                  ))}
                </div>

                <Separator className="mb-4" />

                {/* Price Breakdown */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Sous-total</span>
                    <span>{checkoutData.subtotal.toFixed(2)}€</span>
                  </div>
                  
                  <div className="flex justify-between text-gray-600">
                    <span>Livraison</span>
                    <span>
                      {checkoutData.shipping === 0 ? 'GRATUITE' : `${checkoutData.shipping.toFixed(2)}€`}
                    </span>
                  </div>

                  <Separator />

                  <div className="flex justify-between text-lg font-bold text-gray-900">
                    <span>Total</span>
                    <span>{checkoutData.total.toFixed(2)}€</span>
                  </div>
                </div>

                {/* Trust Indicators */}
                <div className="space-y-3 pt-4 border-t border-gray-200">
                  <div className="flex items-center space-x-3">
                    <Shield className="h-5 w-5 text-green-600" />
                    <span className="text-sm text-gray-600">Processus de paiement sécurisé</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Truck className="h-5 w-5 text-green-600" />
                    <span className="text-sm text-gray-600">Livraison en 2-3 jours ouvrés</span>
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
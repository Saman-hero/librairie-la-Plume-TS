import { Button } from '@/components/ui/button';
import { ArrowRight, Shield, Truck, Clock, BookOpen } from 'lucide-react';
import Link from 'next/link';

export function HeroBanner() {
  return (
    <div className="relative bg-gradient-to-r from-blue-900 to-blue-800 text-white">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="space-y-2">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Librairie
                <span className="block text-blue-400">La Plume</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-300">
                Découvrez notre sélection de livres français, papeterie artisanale et matériel d'écriture de qualité. 
                Une expérience littéraire authentique depuis 1985.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/shop">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8">
                  Parcourir la Boutique
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/shop?category=livre">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-900">
                  Découvrir les Livres
                </Button>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
              <div className="flex items-center space-x-3">
                <div className="bg-blue-600 p-2 rounded-full">
                  <Truck className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold">Livraison Offerte</p>
                  <p className="text-sm text-gray-400">Dès 25€ d'achat</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="bg-blue-600 p-2 rounded-full">
                  <Shield className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold">Paiement Sécurisé</p>
                  <p className="text-sm text-gray-400">À la livraison</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="bg-blue-600 p-2 rounded-full">
                  <Clock className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold">Livraison Rapide</p>
                  <p className="text-sm text-gray-400">2-3 jours ouvrés</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=400&fit=crop&auto=format"
                alt="Librairie La Plume"
                className="rounded-lg shadow-2xl"
              />
            </div>
            
            {/* Floating Cards */}
            <div className="absolute -top-4 -right-4 bg-blue-600 text-white p-4 rounded-lg shadow-lg z-20">
              <p className="text-2xl font-bold">40+</p>
              <p className="text-sm">Ans d'expérience</p>
            </div>
            
            <div className="absolute -bottom-4 -left-4 bg-white text-gray-900 p-4 rounded-lg shadow-lg z-20">
              <p className="text-2xl font-bold text-blue-600">★★★★★</p>
              <p className="text-sm">Avis clients</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V120Z"
            fill="white"
          />
        </svg>
      </div>
    </div>
  );
}
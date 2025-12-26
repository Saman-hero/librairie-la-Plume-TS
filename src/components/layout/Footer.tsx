import Link from 'next/link';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, BookOpen } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">
              Librairie<span className="text-blue-600">La Plume</span>
            </h3>
            <p className="text-gray-400">
              Votre librairie de quartier depuis 1985. Découvrez notre sélection de livres, papeterie et matériel d'écriture.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/shop" className="text-gray-400 hover:text-white transition-colors">
                  Boutique
                </Link>
              </li>
              <li>
                <Link href="/shop?category=livre" className="text-gray-400 hover:text-white transition-colors">
                  Livres
                </Link>
              </li>
              <li>
                <Link href="/shop?category=papeterie" className="text-gray-400 hover:text-white transition-colors">
                  Papeterie
                </Link>
              </li>
              <li>
                <Link href="/shop?category=carnet" className="text-gray-400 hover:text-white transition-colors">
                  Carnets
                </Link>
              </li>
              <li>
                <Link href="/shop?category=stylo" className="text-gray-400 hover:text-white transition-colors">
                  Stylos
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/livraison" className="text-gray-400 hover:text-white transition-colors">
                  Livraison & Retours
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-400 hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/cartes-cadeaux" className="text-gray-400 hover:text-white transition-colors">
                  Cartes Cadeaux
                </Link>
              </li>
              <li>
                <Link href="/clubs" className="text-gray-400 hover:text-white transition-colors">
                  Club de Lecture
                </Link>
              </li>
              <li>
                <Link href="/evenements" className="text-gray-400 hover:text-white transition-colors">
                  Événements
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-blue-600" />
                <span className="text-gray-400">15 Rue de la Liberté, 75001 Paris</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-blue-600" />
                <span className="text-gray-400">+33 1 42 86 83 45</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-blue-600" />
                <span className="text-gray-400">contact@librairielaplume.fr</span>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="mt-6">
              <h5 className="text-sm font-semibold mb-2">Horaires d'ouverture</h5>
              <div className="text-sm text-gray-400 space-y-1">
                <p>Lun - Ven: 9h00 - 19h00</p>
                <p>Samedi: 10h00 - 18h00</p>
                <p>Dimanche: Fermé</p>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="mt-6">
              <h5 className="text-sm font-semibold mb-2">Paiement sécurisé</h5>
              <div className="flex items-center space-x-2">
                <div className="bg-gray-800 px-3 py-1 rounded text-xs">Paiement à la livraison</div>
                <div className="bg-green-600 px-3 py-1 rounded text-xs">Sécurisé</div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 Librairie La Plume. Tous droits réservés. | Librairie indépendante française
          </p>
        </div>
      </div>
    </footer>
  );
}
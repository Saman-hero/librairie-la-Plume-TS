import { Product } from '@/types';

export const sampleProducts: Product[] = [
  // Livres
  {
    id: 'livre-001',
    name: 'L\'Étranger - Albert Camus',
    category: 'livre',
    price: 8.50,
    description: 'Roman philosophique existentialiste, chef-d\'œuvre de la littérature française du XXe siècle.',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop&auto=format',
    rating: 4.9,
    stock: 25,
    featured: true,
    author: 'Albert Camus',
    publisher: 'Gallimard',
    pages: 159,
    isbn: '9782070360024'
  },
  {
    id: 'livre-002',
    name: 'Le Petit Prince - Antoine de Saint-Exupéry',
    category: 'livre',
    price: 7.90,
    description: 'Un conte poétique et philosophique qui a touché des millions de lecteurs à travers le monde.',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop&auto=format',
    rating: 4.8,
    stock: 30,
    featured: true,
    author: 'Antoine de Saint-Exupéry',
    publisher: 'Gallimard',
    pages: 96,
    isbn: '9782070612758'
  },
  {
    id: 'livre-003',
    name: 'Les Misérables - Victor Hugo',
    category: 'livre',
    price: 12.90,
    description: 'Monument de la littérature française, une fresque sociale et humaine inégalée.',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop&auto=format',
    rating: 4.7,
    stock: 15,
    featured: false,
    author: 'Victor Hugo',
    publisher: 'Folio',
    pages: 1232,
    isbn: '9782070369213'
  },
  {
    id: 'livre-004',
    name: 'Madame Bovary - Gustave Flaubert',
    category: 'livre',
    price: 9.20,
    description: 'Roman réaliste qui dépeint la bourgeoisie provinciale avec une précision chirurgicale.',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop&auto=format',
    rating: 4.6,
    stock: 18,
    featured: false,
    author: 'Gustave Flaubert',
    publisher: 'Gallimard',
    pages: 432,
    isbn: '9782070405748'
  },
  {
    id: 'livre-005',
    name: 'Le Comte de Monte-Cristo - Alexandre Dumas',
    category: 'livre',
    price: 11.50,
    description: 'Un roman d\'aventures captivant sur la vengeance et la rédemption.',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop&auto=format',
    rating: 4.8,
    stock: 20,
    featured: true,
    author: 'Alexandre Dumas',
    publisher: 'Le Livre de Poche',
    pages: 1248,
    isbn: '9782253004210'
  },

  // Papeterie
  {
    id: 'pap-001',
    name: 'Carnet Moleskine Classique Noir',
    category: 'papeterie',
    price: 19.90,
    description: 'Le carnet intemporel pour vos notes, croquis et pensées quotidiennes.',
    image: 'https://images.unsplash.com/photo-1589999812035-c664447648d5?w=400&h=400&fit=crop&auto=format',
    rating: 4.7,
    stock: 35,
    featured: true
  },
  {
    id: 'pap-002',
    name: 'Stylo Plume Parker Jotter',
    category: 'stylo',
    price: 24.90,
    description: 'Élégance intemporelle et écriture fluide pour un style classique.',
    image: 'https://images.unsplash.com/photo-1584697963843-688e5251c8fd?w=400&h=400&fit=crop&auto=format',
    rating: 4.8,
    stock: 22,
    featured: true
  },
  {
    id: 'pap-003',
    name: 'Enveloppes Artisanales Kraft',
    category: 'papeterie',
    price: 12.50,
    description: 'Lot de 50 enveloppes en papier kraft recyclé pour vos lettres personnelles.',
    image: 'https://images.unsplash.com/photo-1603732553995-1fe261931d2a?w=400&h=400&fit=crop&auto=format',
    rating: 4.5,
    stock: 40,
    featured: false
  },
  {
    id: 'pap-004',
    name: 'Stylo Bille Bic Cristal - Boîte de 20',
    category: 'stylo',
    price: 6.90,
    description: 'L\'indémodable stylo bille français, fiable et économique.',
    image: 'https://images.unsplash.com/photo-1584697963843-688e5251c8fd?w=400&h=400&fit=crop&auto=format',
    rating: 4.4,
    stock: 60,
    featured: false
  },
  {
    id: 'pap-005',
    name: 'Papier à Lettres Français',
    category: 'papeterie',
    price: 14.90,
    description: 'Feuilles de papier de haute qualité, lignées, pour correspondance élégante.',
    image: 'https://images.unsplash.com/photo-1603732553995-1fe261931d2a?w=400&h=400&fit=crop&auto=format',
    rating: 4.6,
    stock: 25,
    featured: false
  },

  // Carnets
  {
    id: 'carnet-001',
    name: 'Carnet de Voyage Clairefontaine',
    category: 'carnet',
    price: 8.90,
    description: 'Format compact, papier velin pour écrire partout dans le monde.',
    image: 'https://images.unsplash.com/photo-1589999812035-c664447648d5?w=400&h=400&fit=crop&auto=format',
    rating: 4.7,
    stock: 30,
    featured: true
  },
  {
    id: 'carnet-002',
    name: 'Journal Intime à Verrouillage',
    category: 'carnet',
    price: 16.90,
    description: 'Protégez vos pensées les plus intimes avec ce carnet sécurisé.',
    image: 'https://images.unsplash.com/photo-1589999812035-c664447648d5?w=400&h=400&fit=crop&auto=format',
    rating: 4.5,
    stock: 18,
    featured: false
  },
  {
    id: 'carnet-003',
    name: 'Carnet de Croquis Artistique',
    category: 'carnet',
    price: 12.90,
    description: 'Papier épais et texturé parfait pour le dessin et l\'aquarelle.',
    image: 'https://images.unsplash.com/photo-1589999812035-c664447648d5?w=400&h=400&fit=crop&auto=format',
    rating: 4.8,
    stock: 20,
    featured: false
  },
  {
    id: 'carnet-004',
    name: 'Carnet de Recettes Culinaire',
    category: 'carnet',
    price: 11.90,
    description: 'Notez et organisez vos meilleures recettes familiales.',
    image: 'https://images.unsplash.com/photo-1589999812035-c664447648d5?w=400&h=400&fit=crop&auto=format',
    rating: 4.6,
    stock: 25,
    featured: false
  },
  {
    id: 'carnet-005',
    name: 'Agenda 2024 - Semainier',
    category: 'carnet',
    price: 18.90,
    description: 'Organisez votre année avec cet agenda élégant et pratique.',
    image: 'https://images.unsplash.com/photo-1589999812035-c664447648d5?w=400&h=400&fit=crop&auto=format',
    rating: 4.7,
    stock: 15,
    featured: true
  },

  // Stylos
  {
    id: 'stylo-001',
    name: 'Stylo Plume Waterman Expert',
    category: 'stylo',
    price: 45.90,
    description: 'L\'excellence française de l\'écriture, pour les amateurs de belles lettres.',
    image: 'https://images.unsplash.com/photo-1584697963843-688e5251c8fd?w=400&h=400&fit=crop&auto=format',
    rating: 4.9,
    stock: 12,
    featured: true
  },
  {
    id: 'stylo-002',
    name: 'Stylo Gel Pilot G2',
    category: 'stylo',
    price: 4.50,
    description: 'Finition parfaite et encre fluide pour une écriture quotidienne agréable.',
    image: 'https://images.unsplash.com/photo-1584697963843-688e5251c8fd?w=400&h=400&fit=crop&auto=format',
    rating: 4.6,
    stock: 50,
    featured: false
  },
  {
    id: 'stylo-003',
    name: 'Surligneur Stabilo Boss',
    category: 'stylo',
    price: 3.90,
    description: 'Le surligneur incontournable pour étudiants et professionnels.',
    image: 'https://images.unsplash.com/photo-1584697963843-688e5251c8fd?w=400&h=400&fit=crop&auto=format',
    rating: 4.4,
    stock: 80,
    featured: false
  },
  {
    id: 'stylo-004',
    name: 'Stylo 4 Couleurs Bic',
    category: 'stylo',
    price: 2.90,
    description: 'Pratique et coloré pour organiser vos notes avec style.',
    image: 'https://images.unsplash.com/photo-1584697963843-688e5251c8fd?w=400&h=400&fit=crop&auto=format',
    rating: 4.3,
    stock: 45,
    featured: false
  },
  {
    id: 'stylo-005',
    name: 'Porte-mine 0.7mm Staedtler',
    category: 'stylo',
    price: 7.90,
    description: 'Précision allemande pour dessins techniques et écriture nette.',
    image: 'https://images.unsplash.com/photo-1584697963843-688e5251c8fd?w=400&h=400&fit=crop&auto=format',
    rating: 4.7,
    stock: 30,
    featured: false
  }
];

export const featuredProducts = sampleProducts.filter(product => product.featured);

export const getProductsByCategory = (category: string) => {
  if (category === 'all') return sampleProducts;
  return sampleProducts.filter(product => product.category === category);
};

export const getProductById = (id: string) => {
  return sampleProducts.find(product => product.id === id);
};

export const searchProducts = (query: string) => {
  const lowercaseQuery = query.toLowerCase();
  return sampleProducts.filter(product => 
    product.name.toLowerCase().includes(lowercaseQuery) ||
    product.description.toLowerCase().includes(lowercaseQuery) ||
    product.category.toLowerCase().includes(lowercaseQuery) ||
    (product.author && product.author.toLowerCase().includes(lowercaseQuery))
  );
};
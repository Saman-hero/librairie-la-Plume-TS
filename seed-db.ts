import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const sampleProducts = [
  // Livres
  {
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

async function seedDatabase() {
  console.log('Seeding database with products...');
  
  try {
    // Clear existing products
    await prisma.product.deleteMany();
    
    // Insert sample products
    for (const product of sampleProducts) {
      await prisma.product.create({
        data: product
      });
    }
    
    console.log(`Successfully seeded ${sampleProducts.length} products`);
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await prisma.$disconnect();
  }
}

seedDatabase();
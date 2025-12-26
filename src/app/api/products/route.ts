import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const products = await db.product.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    });
    
    return NextResponse.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const product = await db.product.create({
      data: {
        name: body.name,
        category: body.category,
        price: body.price,
        description: body.description,
        image: body.image,
        rating: body.rating || 0,
        stock: body.stock || 0,
        featured: body.featured || false,
        author: body.author || null,
        publisher: body.publisher || null,
        pages: body.pages || null,
        isbn: body.isbn || null,
      }
    });
    
    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error('Error creating product:', error);
    return NextResponse.json(
      { error: 'Failed to create product' },
      { status: 500 }
    );
  }
}
import {prisma} from '@/lib/db';
import { hashSync } from 'bcrypt-ts-edge';

// --- DATA START ---
const sampleData = {
  users : [
    {
      name: 'John Doe',
      email: 'john.doe@example.com',
      password: hashSync('123456', 10),
      role: 'ADMIN',
      
    },
    {
      name: 'Jane Doe',
      email: 'jane.doe@example.com',
      password: hashSync('123456', 10),
      role: 'ADMIN',
    },
    {
      name: 'Jo Doe',
      email: 'jo.doe@example.com',
      password: hashSync('123456', 10),
      role: 'ADMIN',
    },
    {
      name: 'Vanea Doe',
      email: 'vanea.doe@example.com',
      password: hashSync('123456', 10),
      role: 'ADMIN',
    }
  ],
  products: [
    {
      name: 'Polo Sporting Stretch Shirt',
      slug: 'polo-sporting-stretch-shirt',
      category: "Men's Dress Shirts",
      description: 'Classic Polo style with modern comfort',
      images: ['/laptop1.png', '/laptop1.png'],
      price: 59.99,
      brand: 'Polo',
      rating: 4.5,
      reviews: 10,
      stock: 5,
      isFeatured: true,
      banner: '/laptop1.png',
    },
    {
      name: 'Brooks Brothers Long Sleeved Shirt',
      slug: 'brooks-brothers-long-sleeved-shirt',
      category: "Men's Dress Shirts",
      description: 'Timeless style and premium comfort',
      images: ['/laptop1.png', '/laptop1.png'],
      price: 85.9,
      brand: 'Brooks Brothers',
      rating: 4.2,
      reviews: 8,
      stock: 10,
      isFeatured: true,
      banner: '/laptop1.png',
    },
    {
      name: 'Tommy Hilfiger Classic Fit Dress Shirt',
      slug: 'tommy-hilfiger-classic-fit-dress-shirt',
      category: "Men's Dress Shirts",
      description: 'A perfect blend of sophistication and comfort',
      images: ['/laptop1.png', '/laptop1.png'],
      price: 99.95,
      brand: 'Tommy Hilfiger',
      rating: 4.9,
      reviews: 3,
      stock: 0,
      isFeatured: false,
      banner: null,
    },
    {
      name: 'Calvin Klein Slim Fit Stretch Shirt',
      slug: 'calvin-klein-slim-fit-stretch-shirt',
      category: "Men's Dress Shirts",
      description: 'Streamlined design with flexible stretch fabric',
      images: ['/laptop1.png', '/laptop1.png'],
      price: 39.95,
      brand: 'Calvin Klein',
      rating: 3.6,
      reviews: 5,
      stock: 10,
      isFeatured: false,
      banner: null,
    },
    {
      name: 'Polo Ralph Lauren Oxford Shirt',
      slug: 'polo-ralph-lauren-oxford-shirt',
      category: "Men's Dress Shirts",
      description: 'Iconic Polo design with refined oxford fabric',
      images: ['/laptop1.png', '/laptop1.png'],
      price: 79.99,
      brand: 'Polo',
      rating: 4.7,
      reviews: 18,
      stock: 6,
      isFeatured: false,
      banner: null,
    },
    {
      name: 'Polo Classic Pink Hoodie',
      slug: 'polo-classic-pink-hoodie',
      category: "Men's Sweatshirts",
      description: 'Soft, stylish, and perfect for laid-back days',
      images: ['/laptop1.png', '/laptop1.png'],
      price: 99.99,
      brand: 'Polo',
      rating: 4.6,
      reviews: 12,
      stock: 8,
      isFeatured: true,
      banner: null,
    }
  ],
};
// --- DATA END ---

async function main() {
  console.log('🌱 Starting database seed...');
  console.log('');

  // Delete in correct order (respecting foreign key constraints)
  console.log('🗑️  Cleaning database...');
  
  console.log('   Deleting verification tokens...');
  await prisma.verificationToken.deleteMany();
  
  console.log('   Deleting sessions...');
  await prisma.session.deleteMany();
  
  console.log('   Deleting accounts...');
  await prisma.account.deleteMany();
  
  console.log('   Deleting products...');
  await prisma.product.deleteMany();
  
  console.log('   Deleting users...');
  await prisma.user.deleteMany();
  
  console.log('✓ Database cleaned successfully');
  console.log('');

  // Create products
  console.log('📦 Creating products...');
await prisma.product.createMany({ 
  data: sampleData.products 
});
console.log(`   ✓ Created ${sampleData.products.length} products`);
  console.log('');
  
  // Create users
  console.log('👥 Creating users...');
  await prisma.user.createMany({ data: sampleData.users });
  console.log(`   ✓ Created ${sampleData.users.length} users`);
  console.log('');
  
  console.log('✅ Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
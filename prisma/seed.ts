import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  // Delete in correct order to avoid foreign key errors
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.product.deleteMany();
  await prisma.user.deleteMany();

  // Create test user
await prisma.user.create({
  data: {
    name: "Taha",
    email: "been.barca@gmail.com",
    password: "test123", // or hashed version
  },
});


  // Now seed products
  await prisma.product.create({
    data: {
      title: "Modern Chair",
      description: "Comfortable modern chair",
      price: 99.99,
      image: "/images/placeholder.jpg",
      images: { create: [{ url: "/images/placeholder.jpg" }] },
      
    },
  });

  await prisma.product.create({
    data: {
      title: "Mac Book",
      description: "Warm LED lamp",
      price: 49.55,
      image: "/images/placeholder4.jpg",
      images: { create: [{ url: "/images/placeholder4.jpg" }] },
   
    },
  });

   await prisma.product.create({
    data: {
      title: "Modern Table",
      description: "Comfortable modern chair",
      price: 99.99,
      image: "/images/placeholder3.jpg",
      images: { create: [{ url: "/images/placeholder3.jpg" }] },
     
    },
  });

   await prisma.product.create({
    data: {
      title: "Modern Lamp",
      description: "Comfortable modern chair",
      price: 99.99,
      image: "/images/placeholder2.jpg",
      images: { create: [{ url: "/images/placeholder2.jpg" }] },
      
    },
  });

   await prisma.product.create({
    data: {
      title: "Iphone pro",
      description: "Comfortable modern chair",
      price: 99.99,
      image: "/images/placeholder5.jpg",
      images: { create: [{ url: "/images/placeholder5.jpg" }] },
    
    },
  });

  console.log("Seeding finished!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

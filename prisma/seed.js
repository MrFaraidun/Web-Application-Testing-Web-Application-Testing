import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.project.deleteMany();
  await prisma.user.deleteMany();

  const admin = await prisma.user.create({
    data: {
      email: 'admin@demo.test',
      password: 'admin123', // plaintext for demo
      role: 'admin'
    }
  });

  const user = await prisma.user.create({
    data: {
      email: 'user@demo.test',
      password: 'user123',
      role: 'user'
    }
  });

  await prisma.project.createMany({
    data: [
      {
        name: 'Admin Dashboard',
        description: 'Internal dashboard owned by admin.',
        ownerId: admin.id
      },
      {
        name: 'User Portfolio',
        description: 'Personal project list for regular user.',
        ownerId: user.id
      },
      {
        name: 'Shared Research',
        description: 'Collaboration owned by admin but visible in insecure feed.',
        ownerId: admin.id
      }
    ]
  });

  console.log('Seeded database with demo users and projects');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

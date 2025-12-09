import prisma from "../src/config/prisma";
import bcrypt from "bcrypt";

async function main() {
  // Create Users
  const adminUser = await prisma.user.create({
    data: {
      name: "Admin",
      email: "admin@gitcards.com",
      password: await bcrypt.hash("password", 10),
      role: "ADMIN",
      credits: 1000,
    },
  });

  const regularUser = await prisma.user.create({
    data: {
      name: "Test User",
      email: "user@gitcards.com",
      password: await bcrypt.hash("password", 10),
      role: "USER",
      credits: 0,
    },
  });

  const userWithCredits = await prisma.user.create({
    data: {
      name: "User with Credits",
      email: "richuser@gitcards.com",
      password: await bcrypt.hash("password", 10),
      role: "USER",
      credits: 150,
    },
  });

  const smallPackage = await prisma.creditPackage.create({
    data: {
      name: "Small Credit Pack",
      price: 2.5,
      credits: 50,
    },
  });

  const mediumPackage = await prisma.creditPackage.create({
    data: {
      name: "Medium Credit Pack",
      price: 5.0,
      credits: 100,
    },
  });

  const largePackage = await prisma.creditPackage.create({
    data: {
      name: "Large Credit Pack",
      price: 10.0,
      credits: 250,
    },
  });

  await prisma.payment.create({
    data: {
      amount: mediumPackage.price,
      creditPackageId: mediumPackage.id,
      userId: userWithCredits.id,
      status: "APPROVED",
    },
  });

  const officialTemplate = await prisma.cardTemplate.create({
    data: {
      name: "Official GitCards Template",
      svgContent: `<svg width="300" height="150" xmlns="http://www.w3.org/2000/svg">
                          <rect width="100%" height="100%" fill="#f0f0f0" />
                          <text x="50%" y="40%" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="20" fill="#333">{{card_title}}</text>
                          <text x="50%" y="60%" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="16" fill="#666">Github: {{github}}</text>
                       </svg>`,
      fields: {
        card_title: "string",
        github: "string",
      },
      creditCost: 0,
      visibility: "PUBLIC",
      userId: adminUser.id,
    },
  });

  const premiumTemplate = await prisma.cardTemplate.create({
    data: {
      name: "Premium Animated Template",
      svgContent: `<svg width="300" height="150" xmlns="http://www.w3.org/2000/svg">
                      <rect width="100%" height="100%" fill="#333" />
                      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="20" fill="#fff">{{github_username}}</text>
                   </svg>`,
      fields: { github_username: "string" },
      creditCost: 75,
      visibility: "PRIVATE",
      userId: userWithCredits.id,
    },
  });

  // Create User Cards
  await prisma.userCard.create({
    data: {
      data: {
        card_title: "My Awesome Card",
        github: "test-user",
      },
      templateId: officialTemplate.id,
      userId: regularUser.id,
    },
  });

  await prisma.userCard.create({
    data: {
      data: {
        github_username: "credits-user-profile",
      },
      templateId: premiumTemplate.id,
      userId: userWithCredits.id,
    },
  });

  console.log("Seed data created successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
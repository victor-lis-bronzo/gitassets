import prisma from "../src/config/prisma";
import bcrypt from "bcrypt";

async function main() {
  const adminUser = await prisma.user.create({
    data: {
      name: "Admin",
      email: "admin@gitcards.com",
      password: await bcrypt.hash("password", 10),
      role: "ADMIN",
    },
  });

  const regularUser = await prisma.user.create({
    data: {
      name: "Test User",
      email: "user@gitcards.com",
      password: await bcrypt.hash("password", 10),
      role: "USER",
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
      price: 0,
      visibility: "PUBLIC",
      userId: adminUser.id,
    },
  });

  const personalTemplate = await prisma.cardTemplate.create({
    data: {
      name: "My Personal Template",
      svgContent: `<svg width="300" height="150" xmlns="http://www.w3.org/2000/svg">
                      <rect width="100%" height="100%" fill="#333" />
                      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="20" fill="#fff">{{github_username}}</text>
                   </svg>`,
      fields: { github_username: "string" },
      price: 10,
      visibility: "PRIVATE",
      userId: regularUser.id,
    },
  });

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
        github_username: "admin-github-profile",
      },
      templateId: personalTemplate.id,
      userId: adminUser.id,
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

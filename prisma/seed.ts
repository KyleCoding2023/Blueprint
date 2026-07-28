import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.user.upsert({
    where: { id: "demo-user" },
    update: {},
    create: {
      id: "demo-user",
      name: "Alex Morgan",
      portfolios: {
        create: {
          id: "demo-portfolio",
          name: "Technology Growth",
          buyingPower: 12480,
          settings: {
            create: {
              riskTolerance: "Growth",
              horizon: "3–5 years",
              maxPosition: 25,
              maxSector: 45,
              cashReserve: 10,
              speculativeLimit: 15,
              benchmark: "S&P 500",
            },
          },
        },
      },
    },
  });
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });

// eslint-disable-next-line @typescript-eslint/no-require-imports
const { PrismaClient } = require("@prisma/client");
type PrismaClientType = InstanceType<typeof PrismaClient>;

const db: PrismaClientType = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create admin user (will be updated to ADMIN role on first Google login via ADMIN_EMAIL env)
  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@cvhazirla.app";

  const existingAdmin = await db.user.findUnique({ where: { email: adminEmail } });
  if (!existingAdmin) {
    await db.user.create({
      data: {
        email: adminEmail,
        name: "Admin",
        role: "ADMIN",
        emailVerified: new Date(),
      },
    });
    console.log(`✅ Admin user created: ${adminEmail}`);
  } else {
    await db.user.update({
      where: { email: adminEmail },
      data: { role: "ADMIN" },
    });
    console.log(`✅ Admin role ensured for: ${adminEmail}`);
  }

  console.log("✅ Seeding complete!");
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });

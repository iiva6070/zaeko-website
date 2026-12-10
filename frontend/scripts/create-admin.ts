
import "dotenv/config";

import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { hashPassword } from "better-auth/crypto";
import { input, password } from "@inquirer/prompts";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL nije definisan.");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("\n=== ZAEKO - Kreiranje administratora ===\n");

  const name = (
    await input({
      message: "Ime i prezime administratora:",
      validate: (value) =>
        value.trim().length >= 2 || "Unesite ime administratora.",
    })
  ).trim();

  const email = (
    await input({
      message: "E-mail adresa:",
      validate: (value) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ||
        "Unesite ispravnu e-mail adresu.",
    })
  ).trim().toLowerCase();

  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    throw new Error("Korisnik sa ovom e-mail adresom već postoji.");
  }

  const adminPassword = await password({
    message: "Lozinka administratora:",
    mask: "*",
    validate: (value) =>
      (value.length >= 12 && value.length <= 128) ||
      "Lozinka mora imati između 12 i 128 karaktera.",
  });

  const confirmPassword = await password({
    message: "Potvrdite lozinku:",
    mask: "*",
  });

  if (adminPassword !== confirmPassword) {
    throw new Error("Lozinke se ne podudaraju.");
  }

  const hashedPassword = await hashPassword(adminPassword);

  const admin = await prisma.$transaction(async (tx) => {
    const user = await tx.user.create({
      data: {
        name,
        email,
        role: "ADMIN",
        emailVerified: false,
      },
    });

    await tx.account.create({
      data: {
        userId: user.id,
        accountId: user.id,
        providerId: "credential",
        password: hashedPassword,
      },
    });

    return user;
  });

  console.log("\nAdministrator je uspješno kreiran!");
  console.log("Ime:", admin.name);
  console.log("E-mail:", admin.email);
  console.log("Uloga:", admin.role);
}

main()
  .catch((error) => {
    console.error("Greška:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function listColours() {
  return prisma.colour.findMany({
    select: { id: true, name: true },
  });
}

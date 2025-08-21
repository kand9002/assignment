import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();


export async function createProduct({ name, productTypeId, colourIds }) {
  const existingColours = await prisma.colour.findMany({
    where: { id: { in: colourIds } },
    select: { id: true },
  });

  if (existingColours.length !== colourIds.length) {
    throw new Error("One or more colours do not exist");
  }

  const existingProductType = await prisma.productType.findUnique({
    where: { id: productTypeId },
    select: { id: true },
  });

  if (!existingProductType) {
    throw new Error("Product type does not exist");
  }

  const product = await prisma.product.create({
    data: {
      name,
      productTypeId,
      colours: {
        create: colourIds.map((id) => ({ colourId: id })),
      },
    },
    include: {
      productType: true,
      colours: { include: { colour: true } },
    },
  });

  return product;
}

export async function getProductsList(page, limit) {
  return prisma.product.findMany({
    include: {
      productType: true,
      colours: {
        include: {
          colour: true,
        },
      },
    },
    orderBy: {
      id: "desc",
    },
    take: limit,
    skip: (page - 1) * limit,
  });
}

export async function getProductById(id) {
  return prisma.product.findUnique({
    where: { id: parseInt(id) },
    include: {
      productType: true,
      colours: { include: { colour: true } },
    },
  });
}

export async function getProductTypeList() {
  return prisma.productType.findMany({
    select: { id: true, name: true },
  });
}

